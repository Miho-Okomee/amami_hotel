/* 奄美大島 宿泊施設一覧 — 画面の組み立て（一覧・地図・詳細） */
(function () {
  'use strict';

  var D = window.STAY_DATA;
  var AREAS = D.areas;
  var FAC = D.facilities;
  var PHOTOS = window.STAY_PHOTOS || {};
  var AMEN = window.STAY_AMENITIES || {};
  var AREA = {};
  AREAS.forEach(function (a) { AREA[a.key] = a; });
  var BY_ID = new Map(FAC.map(function (f) { return [f.id, f]; }));
  var INDEX = new Map(FAC.map(function (f, i) { return [f.id, i]; }));

  // エリアの短い名前（エリアのボタン・選ぶ画面に出す）
  var SHORT = { naze: '名瀬', kasari: '笠利', tatsugo: '龍郷', uken: '宇検', setouchi: '瀬戸内', sumiyou: '住用', yamato: '大和', rito: '加計呂麻ほか' };
  var TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '瀬戸内町（離島）' };
  var COVER = {
    naze: ['Naze', '名瀬'], sumiyou: ['Sumiyo', '住用'], kasari: ['Kasari', '笠利'], tatsugo: ['Tatsugo', '龍郷'],
    yamato: ['Yamato', '大和'], uken: ['Uken', '宇検'], setouchi: ['Setouchi', '瀬戸内']
  };
  var ISLAND_COVER = { '加計呂麻島': ['Kakeroma', '加計呂麻島'], '請島': ['Ukejima', '請島'], '与路島': ['Yoro', '与路島'] };
  var LINK_LABEL = { official: '公式サイト', dmo: 'あまみの（DMO）紹介ページ', yamato: 'まるごと大和村 紹介ページ', booking: 'booking.com' };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
  var SITE = '奄美大島 宿泊施設一覧';

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) { return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  function shortUrl(u) {
    var s = u.replace(/^https?:\/\//i, '').replace(/\/$/, '');
    return s.length > 42 ? s.slice(0, 40) + '…' : s;
  }
  function gmaps(f) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f.name + ' ' + f.fullAddr); }
  function telHref(t) { return 'tel:' + String(t).replace(/[^0-9+]/g, ''); }
  function place(f) { return f.island ? '瀬戸内町（' + f.island + '）' : AREA[f.area].label; }
  function addrText(f) { return f.fullAddr + (f.addrNote ? '（' + f.addrNote + '）' : ''); }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  var FAV = window.AmamiFav || null;
  function whereText(f) { return f.island ? f.island : SHORT[f.area] + 'エリア'; }

  var HAY = new Map(FAC.map(function (f) {
    return [f.id, norm([f.name, f.fullAddr, f.addrNote, f.tel, f.island, AREA[f.area].label, TAB[f.area], SHORT[f.area], whereText(f)].join(' '))];
  }));

  /* ---------- state ---------- */
  var state = { area: 'all', q: '', sort: 'price', here: null };
  var wantSort = 'price'; // 選んだ並び方（近い順は現在地が分かるまで state.sort は price のまま）
  // 一覧は20件ずつ出す（スマホで長くスクロールしなくてすむように）。条件を変えたら20件に戻す
  var PAGE = 20;
  var shown = PAGE, lastList = [];
  function resetShown() { shown = PAGE; }
  var view = null;
  var listScrollY = 0;

  function matchesQuery(f, terms) {
    var h = HAY.get(f.id);
    for (var i = 0; i < terms.length; i++) if (h.indexOf(terms[i]) === -1) return false;
    return true;
  }
  function queryTerms() {
    return state.q.normalize('NFKC').split(/\s+/).map(norm).filter(Boolean);
  }
  function byIndex(a, b) { return INDEX.get(a.id) - INDEX.get(b.id); }
  function byDistance() { return state.sort === 'distance' && state.here; }
  function sorted(list) {
    if (byDistance()) {
      var d = new Map(list.map(function (f) { return [f.id, km(state.here, f)]; }));
      return list.slice().sort(function (a, b) { return d.get(a.id) - d.get(b.id) || byIndex(a, b); });
    }
    return list.slice().sort(function (a, b) {
      if (a.priceValue == null && b.priceValue == null) return byIndex(a, b);
      if (a.priceValue == null) return 1;
      if (b.priceValue == null) return -1;
      return a.priceValue - b.priceValue || byIndex(a, b);
    });
  }
  function fmtKmShort(d) { return d < 0.1 ? 'すぐ近く' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km'; }
  function hereDist(f) { return state.here ? '現在地から' + fmtKmShort(km(state.here, f)) : ''; }

  /* ---------- photos ---------- */
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/[a-z]+-\d+\.jpg$/.test(p.src)) ? p : null; }
  function cardPhoto(f) {
    var p = photoOf(f);
    return p ? '<img class="ph-img cv-photo" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cv-credit">写真：' + esc(p.via || '公式サイト') + 'より</span>' : '';
  }
  function renderDetailPhoto(f) {
    var fig = $('detail-photo'), p = photoOf(f);
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + esc(f.name) + 'の写真" decoding="async">' +
      '<figcaption>写真：' + (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit || f.name + ' 公式サイト') + '</a>' : esc(p.credit || '')) + 'より</figcaption>';
    fig.hidden = false;
  }
  // 読み込めなかった写真は外して、エリアの色枠に戻す
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('ph-img')) return;
    var fig = t.closest('#detail-photo');
    if (fig) { fig.hidden = true; return; }
    var credit = t.nextElementSibling;
    if (credit && credit.classList.contains('cv-credit')) credit.remove();
    t.remove();
  }, true);

  /* ---------- card ---------- */
  // 設備：分かっているものだけ「あり」を出す
  function amenOf(f) { return AMEN[f.id] || {}; }
  function amenTags(f) {
    var m = amenOf(f), out = [];
    // sc-long はスマホの横並びカードでは出さない部分（「駐車場あり」→「駐車場」）
    if (m.parking === true) out.push('<li>' + icon('car') + '<span>駐車場<span class="sc-long">あり</span></span></li>');
    if (m.net === 'wifi') out.push('<li>' + icon('wifi') + 'Wi-Fi</li>');
    else if (m.net === 'net') out.push('<li>' + icon('wifi') + '<span>ネット<span class="sc-long">環境あり</span></span></li>');
    if (m.breakfast === true) out.push('<li>' + icon('cup') + '<span>朝食<span class="sc-long">あり</span></span></li>');
    return out.length ? '<ul class="sc-amen" aria-label="設備">' + out.join('') + '</ul>' : '';
  }
  function priceLine(f) {
    return f.priceValue != null
      ? '<p class="sc-price"><b>' + esc(f.price) + '</b><span>／1泊・1名</span></p>'
      : '<p class="sc-price is-none">料金は施設へお問い合わせください</p>';
  }
  // dist：距離の文言（例「現在地から約1.2km」）。なければ出さない
  function card(f, dist) {
    var cv = (f.island && ISLAND_COVER[f.island]) || COVER[f.area] || ['Amami', '奄美'];
    var href = '#/stay/' + esc(f.id);
    return '<article class="card scard">' +
      '<h3 class="card-name"><a href="' + href + '">' + esc(f.name) + '</a></h3>' +
      '<div class="sc-ph">' +
      '<a class="cv" href="' + href + '" data-area="' + esc(f.area) + '" tabindex="-1" aria-hidden="true">' +
        '<span class="cv-en">' + esc(cv[0]) + '</span><span class="cv-ja">' + esc(cv[1]) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(f) +
      '</a>' + (FAV ? FAV.btn('stay', f.id, f.name) : '') + '</div>' +
      '<div class="card-body">' +
        '<p class="sc-where">' + icon('pin', 'icon sc-pin') + '<span>' + esc(whereText(f)) + '</span>' +
          (dist ? '<span class="sc-sep" aria-hidden="true">｜</span><span class="sc-dist">' + esc(dist) + '</span>' : '') + '</p>' +
        amenTags(f) +
        priceLine(f) +
        '<div class="sc-btns">' +
          '<a class="btn sm sc-detail" href="' + href + '">詳細を見る</a>' +
          '<a class="btn ghost sm sc-map" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener" aria-label="' + esc(f.name) + 'の地図をGoogleマップで開く">' + icon('map') + '<span>地図<span class="sc-long">を開く</span></span></a>' +
          (f.tel ? '<a class="btn sm sc-tel" href="' + esc(telHref(f.tel)) + '" aria-label="' + esc(f.name) + 'に電話する（' + esc(f.tel) + '）">' + icon('tel') + '<span>電話<span class="sc-long">する</span></span><span class="sc-telno">' + esc(f.tel) + '</span></a>' : '') +
        '</div>' +
      '</div></article>';
  }

  /* ---------- list view ---------- */
  function block(title, n, intro, cards) {
    return '<section class="area-block">' +
      '<div class="area-head"><h2>' + esc(title) + '</h2><span class="n">' + n + '件</span></div>' +
      intro + '<div class="grid">' + cards + '</div></section>';
  }

  // 件数の帯：［エリア］［並び替え］の2つのボタン（今の条件はボタンの文字で見せる）と、検索中のキーワード（×で外せる）
  var SORT_SHORT = { price: '安い順', distance: '近い順' };
  var BTN_SHORT = { rito: '加計呂麻' }; // スマホのボタンに収まらない名前だけ、ボタンではさらに短く
  function renderCond(n) {
    $('cb-n').textContent = n;
    var a = AREA[state.area];
    $('area-btn-t').textContent = a ? (BTN_SHORT[state.area] || SHORT[state.area]) : 'エリア';
    $('area-btn').classList.toggle('is-set', !!a);
    $('area-btn').setAttribute('aria-label', 'エリア：' + (a ? SHORT[state.area] : 'すべて') + '（押すとエリアを選べます）');
    $('sort-btn-t').textContent = SORT_SHORT[wantSort];
    $('sort-btn').setAttribute('aria-label', '並び替え：' + SORT_SHORT[wantSort] + '（押すと並び方を選べます）');
    var q = state.q.trim();
    $('cb-list').innerHTML = q ? '<li><button type="button" class="cb-pill" data-clear="q" aria-label="キーワード「' + esc(q) + '」を外す">' +
      '「' + esc(q) + '」<span class="cb-x" aria-hidden="true">×</span></button></li>' : '';
  }

  function renderList() {
    var terms = queryTerms();
    var hit = FAC.filter(function (f) { return matchesQuery(f, terms); });

    var list = state.area === 'all' ? hit : hit.filter(function (f) { return f.area === state.area; });
    list = sorted(list);
    lastList = list;
    shown = Math.max(PAGE, Math.min(shown, list.length));
    $('count').textContent = list.length;
    renderCond(list.length);

    var html = '';
    if (!list.length) {
      html = '<p class="empty">条件に合う施設が見つかりませんでした。エリアやキーワードを変えてお試しください。</p>';
    } else {
      var cards = list.slice(0, shown).map(function (f) { return card(f, hereDist(f)); }).join('');
      var a = AREA[state.area];
      html = (a
        ? block(a.label, list.length, '', cards)
        : block((byDistance() ? '現在地から近い順' : '料金が安い順') + '（全エリア）', list.length, '', cards)) +
        '<div class="more-wrap" id="more-wrap"></div>';
    }
    $('results').innerHTML = html;
    renderMore();
  }
  // 一覧の下の「もっと見る（あと◯件）」と、何件まで出しているか
  function renderMore() {
    var box = $('more-wrap');
    if (!box) return;
    var total = lastList.length, n = Math.min(shown, total), rest = total - n;
    box.innerHTML = (rest > 0
      ? '<button type="button" class="more-btn" id="more-btn">' + icon('down') + 'もっと見る（あと' + rest + '件）</button>'
      : '') +
      '<p class="more-note">' + (rest > 0 ? total + '件中 ' + n + '件を表示しています' : total + '件すべてを表示しています') + '</p>';
  }
  function showMore() {
    var from = Math.min(shown, lastList.length);
    shown = Math.min(lastList.length, from + PAGE);
    var grid = $('results').querySelector('.grid');
    if (!grid) return;
    grid.insertAdjacentHTML('beforeend', lastList.slice(from, shown).map(function (f) { return card(f, hereDist(f)); }).join(''));
    renderMore();
    // 足した最初の宿へ（画面は動かさない。キーボードで続けて見られるように）
    var first = grid.children[from], link = first && first.querySelector('a');
    if (link) link.focus({ preventScroll: true });
  }

  /* ---------- maps ---------- */
  var hasLeaflet = typeof window.L !== 'undefined';
  var detailMap = null, detailMain = null, detailNear = null;

  function mainPin() {
    return L.divIcon({ className: 'pin-icon', html: '<span class="pin main"></span>', iconSize: [32, 32], iconAnchor: [16, 38], popupAnchor: [0, -34] });
  }
  function tiles() { return L.tileLayer(TILE_URL, { maxZoom: 18, attribution: TILE_ATTR }); }
  function mapFallback(el) {
    el.innerHTML = '<p class="map-fallback">地図を読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。</p>';
  }
  function wheelOnFocus(map) {
    map.on('click focus', function () { map.scrollWheelZoom.enable(); });
    map.on('mouseout blur', function () { map.scrollWheelZoom.disable(); });
  }

  function showDetailMap(f, near) {
    var el = $('detail-map');
    if (!hasLeaflet) { mapFallback(el); return; }
    if (!detailMap) {
      detailMap = L.map(el, { scrollWheelZoom: false });
      tiles().addTo(detailMap);
      wheelOnFocus(detailMap);
      detailNear = L.layerGroup().addTo(detailMap);
    }
    detailMap.invalidateSize();
    detailNear.clearLayers();
    var dot = L.divIcon({ className: 'pin-icon', html: '<span class="dot-pin"></span>', iconSize: [12, 12], iconAnchor: [6, 6] });
    near.forEach(function (n) {
      L.marker([n.f.lat, n.f.lng], { icon: dot, title: n.f.name, alt: n.f.name })
        .bindTooltip(esc(n.f.name), { direction: 'top', offset: [0, -6] })
        .on('click', function () { location.hash = '#/stay/' + n.f.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    detailMain = L.marker([f.lat, f.lng], { icon: mainPin(), title: f.name, alt: f.name, zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(f.name) + '</div><a class="pop-link" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く ›</a>')
      .addTo(detailMap);
    detailMap.setView([f.lat, f.lng], f.geoLevel === 'block' ? 16 : 14);
  }

  /* ---------- detail view ---------- */
  function infoRow(label, html) { return '<div class="info-row"><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }

  function amenRow(f) {
    var m = amenOf(f), parts = [];
    function yn(v) { return v === true ? 'あり' : v === false ? 'なし' : null; }
    if (yn(m.parking)) parts.push('駐車場：' + yn(m.parking) + (m.parking && m.parkingNote ? '（' + esc(m.parkingNote) + '）' : ''));
    if (m.net === 'wifi') parts.push('Wi-Fi：あり');
    else if (m.net === 'net') parts.push('インターネット環境：あり');
    else if (m.net === false) parts.push('Wi-Fi・インターネット：なし');
    if (yn(m.breakfast)) parts.push('朝食：' + yn(m.breakfast));
    return parts.length ? infoRow('設備', parts.join('<br>') + '<small>変わることがあるため、予約の前に施設へご確認ください</small>') : '';
  }

  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || 'WEBサイト') : null;
    var priceKnown = f.priceValue != null;

    $('detail-head').innerHTML =
      '<div class="detail-tags"><span class="tag-cat lg"><span class="bubble">' + icon('bed') + '</span>泊まる</span><span class="tag-sub">宿泊施設</span></div>' +
      '<p style="margin-top:16px"><a class="area-pill" href="#/area/' + esc(f.area) + '">' + icon('pin') + esc(place(f)) + '</a></p>' +
      '<h1 class="detail-name">' + esc(f.name) + '</h1>' +
      (FAV ? FAV.big('stay', f.id) : '') +
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>' + esc(addrText(f)) + '</span></li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(shortUrl(url)) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
        (f.tel ? '<li>' + icon('tel') + '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a></li>' : '') +
      '</ul>' +
      (priceKnown
        ? '<p class="detail-catch">1泊1名 <strong>' + esc(f.price) + '</strong></p>'
        : '<p class="detail-catch">料金は<strong>施設のHP</strong>でご確認ください</p>') +
      '<p class="detail-lead">' + esc(a.label) + 'の宿泊施設です。料金は1泊1名あたりの目安（税込）で、時期や部屋タイプによって変わります。予約・最新情報は施設へ直接ご確認ください。</p>' +
      '<div class="actions">' +
        '<a class="btn" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + icon('map') + 'Googleマップで見る</a>' +
        (url ? '<a class="btn ghost" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + esc(linkLabel) + 'を開く</a>' : '') +
      '</div>';

    $('info-grid').innerHTML =
      infoRow('所在地', esc(addrText(f))) +
      infoRow('電話番号', f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a>' : '掲載なし') +
      infoRow('最低料金', esc(f.price) + '<small>1泊1名あたり・税込の目安</small>') +
      amenRow(f) +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : '掲載なし') +
      infoRow('エリア', '<a href="#/area/' + esc(f.area) + '">' + esc(a.label) + '</a>' + (f.island ? '<small>' + esc(f.island) + '</small>' : '')) +
      infoRow('地図', '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く</a><small>' +
        (f.geoLevel === 'block' ? 'ピン位置：住所の番地付近（目安）' : 'ピン位置：集落の中心あたり（目安）') + '</small>');

    var near = FAC.filter(function (g) { return g.id !== f.id; })
      .map(function (g) { return { f: g, d: km(f, g) }; })
      .sort(function (x, y) { return x.d - y.d || INDEX.get(x.f.id) - INDEX.get(y.f.id); })
      .slice(0, 8);
    $('nearby').innerHTML = near.map(function (n) {
      return card(n.f, 'ここから' + fmtKmShort(n.d));
    }).join('');

    $('detail-map-note').textContent = f.geoLevel === 'block'
      ? 'ピンは住所の番地付近です（目安）。小さな点は近くの宿泊施設です。'
      : 'ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで見る」でご確認ください。';

    return near;
  }

  /* ---------- breadcrumbs ---------- */
  function crumbs(parts) {
    var sep = icon('right');
    $('crumbs').innerHTML = parts.map(function (p, i) {
      var last = i === parts.length - 1;
      return (i ? sep : '') + (last || !p[1] ? '<span' + (last ? ' aria-current="page"' : '') + '>' + esc(p[0]) + '</span>' : '<a href="' + esc(p[1]) + '">' + esc(p[0]) + '</a>');
    }).join('');
  }

  /* ---------- お気に入り ---------- */
  if (FAV) FAV.register('stay', function (id) {
    var f = BY_ID.get(id), p = f && photoOf(f);
    return f && { name: f.name, sub: whereText(f) + (f.priceValue != null ? '・' + f.price + '／1泊' : ''), img: p ? p.src : '', href: 'index.html#/stay/' + f.id };
  });

  /* ---------- エリアの場所（ボタンを押したときだけ開く地図） ---------- */
  // pos は地図に名前を出す位置（名前どうしが重ならないよう、エリアの中で少しずらしてある）。time は奄美空港からの車の目安（道のりをもとに10分単位で丸めた値）
  // brief・near はエリアを選ぶ画面に出す短い説明と、空港・名瀬・古仁屋からの目安
  var AIRPORT = [28.4306, 129.7125];
  var AREA_GUIDE = [
    { key: 'kasari', pos: [28.4780, 129.6620], where: '奄美空港があるエリア。島の北のはしです', time: '空港から車で約10分', brief: '空港があるエリア。島の北のはし', near: '空港から車で約10分' },
    { key: 'tatsugo', pos: [28.4135, 129.5868], where: '空港と名瀬のあいだ。海ぞいにビーチが続きます', time: '空港から車で約25分', brief: '空港と名瀬のあいだ。ビーチが続く', near: '空港から車で約25分' },
    { key: 'naze', pos: [28.3779, 129.4937], where: '島でいちばん大きな街。港があり、お店や飲食店が集まっています', time: '空港から車で約50分', brief: '島でいちばん大きな街。お店が多い', near: '空港から車で約50分' },
    { key: 'yamato', pos: [28.3557, 129.3953], where: '名瀬から西へ、海ぞいの小さな集落がならぶ村', time: '空港から車で約1時間20分（名瀬から約30分）', brief: '名瀬から西の、海ぞいの村', near: '名瀬から車で約30分' },
    { key: 'sumiyou', pos: [28.2621, 129.4093], where: '島のまんなか。名瀬から南へ山をこえた先です', time: '空港から車で約1時間20分（名瀬から約30分）', brief: '島のまんなか', near: '名瀬から車で約30分' },
    { key: 'uken', pos: [28.2851, 129.2992], where: '島の南西、深い入り江（焼内湾）ぞいの村', time: '空港から車で約1時間50分（名瀬から約1時間）', brief: '島の南西、入り江ぞいの村', near: '名瀬から車で約1時間' },
    { key: 'setouchi', pos: [28.1900, 129.3550], where: '島の南のはし。古仁屋の町が中心で、加計呂麻島への船が出ます', time: '空港から車で約2時間（名瀬から約1時間10分）', brief: '島の南のはし。古仁屋の町', near: '名瀬から車で約1時間10分' },
    { key: 'rito', pos: [28.0700, 129.2900], where: '古仁屋から船で渡る島（加計呂麻島・請島・与路島）', time: '古仁屋から船で約20〜25分（加計呂麻島）', brief: '古仁屋から船で渡る島', near: '古仁屋から船で約20分' }
  ];
  var areaMap = null, areaOpener = null;
  function areaCount(k) { return FAC.filter(function (f) { return f.area === k; }).length; }
  function renderAreaList() {
    $('ad-list').innerHTML = AREA_GUIDE.map(function (g) {
      return '<li><button type="button" class="ad-item" data-go="' + g.key + '"' + (state.area === g.key ? ' aria-current="true"' : '') + '>' +
        '<span class="ad-name">' + esc(SHORT[g.key]) + '<small>' + esc(AREA[g.key].label) + '</small></span>' +
        '<span class="ad-where">' + esc(g.where) + '</span>' +
        '<span class="ad-time">' + icon('car') + esc(g.time) + '</span>' +
        '<span class="ad-go">この' + (g.key === 'rito' ? '島々' : 'エリア') + 'の宿を見る（' + areaCount(g.key) + '件）' + icon('right') + '</span>' +
      '</button></li>';
    }).join('');
  }
  function buildAreaMap() {
    var el = $('ad-map');
    if (!hasLeaflet) { mapFallback(el); return; }
    if (areaMap) { areaMap.invalidateSize(); return; }
    areaMap = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.25 });
    tiles().addTo(areaMap);
    wheelOnFocus(areaMap);
    L.marker(AIRPORT, {
      icon: L.divIcon({ className: 'pin-icon', html: '<span class="ad-airport"><span class="ad-ap-dot"></span>' + icon('plane') + '奄美空港</span>', iconSize: null }),
      interactive: false, keyboard: false, zIndexOffset: 500
    }).addTo(areaMap);
    AREA_GUIDE.forEach(function (g) {
      L.marker(g.pos, {
        icon: L.divIcon({ className: 'pin-icon', html: '<span class="ad-label" data-area="' + g.key + '">' + esc(SHORT[g.key]) + '</span>', iconSize: null }),
        title: SHORT[g.key] + 'の宿を見る', alt: SHORT[g.key] + 'の宿を見る', riseOnHover: true
      }).on('click', function () { pickArea(g.key); }).addTo(areaMap);
    });
    areaMap.fitBounds(L.latLngBounds(AREA_GUIDE.map(function (g) { return g.pos; }).concat([AIRPORT])), { paddingTopLeft: [62, 26], paddingBottomRight: [62, 40] });
  }
  function openAreaGuide(opener) {
    var dlg = $('area-dialog');
    areaOpener = opener || document.activeElement;
    renderAreaList();
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    document.documentElement.classList.add('ad-open');
    $('ad-close').focus({ preventScroll: true });
    setTimeout(buildAreaMap, 30);
  }
  function closeAreaGuide() {
    var dlg = $('area-dialog');
    if (typeof dlg.close === 'function' && dlg.open) dlg.close(); else dlg.removeAttribute('open');
  }
  function pickArea(k) {
    areaOpener = null;
    closeAreaGuide();
    var target = '#/area/' + k;
    if (location.hash !== target) location.hash = target;
    setTimeout(function () {
      var top = $('cond-bar').getBoundingClientRect().top + window.scrollY - document.querySelector('.site-header').offsetHeight - 8;
      window.scrollTo(0, Math.max(0, top));
      $('area-btn').focus({ preventScroll: true });
    }, 60);
  }

  /* ---------- 下から出る選ぶ画面（エリア・並び替え） ---------- */
  var sheetOpener = null;
  function openSheet(dlg, opener) {
    sheetOpener = opener;
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    document.documentElement.classList.add('sheet-open');
    (dlg.querySelector('.sh-opt[aria-current="true"]') || dlg.querySelector('.sh-close')).focus();
  }
  function sheetClosed() {
    document.documentElement.classList.remove('sheet-open');
    if (sheetOpener && sheetOpener.focus && document.body.contains(sheetOpener)) sheetOpener.focus({ preventScroll: true });
    sheetOpener = null;
  }
  function closeSheet(dlg) {
    if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); }
    else { dlg.removeAttribute('open'); sheetClosed(); }
  }
  // エリア：すべて＋北から南の順。件数は今のキーワードで絞った数
  function renderAreaSheet() {
    var terms = queryTerms();
    var hit = FAC.filter(function (f) { return matchesQuery(f, terms); });
    var rows = [['all', 'すべてのエリア', '', hit.length]].concat(AREA_GUIDE.map(function (g) {
      return [g.key, SHORT[g.key], g.brief + '／' + g.near, hit.filter(function (f) { return f.area === g.key; }).length];
    }));
    $('as-list').innerHTML = rows.map(function (r) {
      return '<li><button type="button" class="sh-opt" data-area="' + r[0] + '"' + (state.area === r[0] ? ' aria-current="true"' : '') + '>' +
        '<span class="sh-txt">' + esc(r[1]) + (r[2] ? '<small>' + esc(r[2]) + '</small>' : '') + '</span>' +
        '<span class="sh-n">' + r[3] + '件</span>' + icon('check', 'icon sh-ck') + '</button></li>';
    }).join('');
  }
  function renderSortSheet() {
    [].forEach.call($('ss-list').querySelectorAll('[data-sort]'), function (b) {
      if (b.getAttribute('data-sort') === wantSort) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  // 並び方を変えたら、一覧の先頭が見える位置へ（上に残る帯の下にそろえる）
  function toListTop() {
    var bar = $('cond-bar');
    var y = $('results').getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(bar).top) || 0) - bar.offsetHeight - 12;
    if (window.scrollY > y) window.scrollTo(0, Math.max(0, y));
  }

  /* ---------- router ---------- */
  function show(which) {
    $('view-list').hidden = which !== 'list';
    $('view-detail').hidden = which !== 'detail';
  }

  function goList(area) {
    var from = view;
    var areaChanged = state.area !== area;
    if (areaChanged || from !== 'detail') resetShown();
    state.area = area;
    view = 'list';
    show('list');
    var a = AREA[area];
    crumbs(a ? [['宿泊施設一覧', '#/'], [a.label]] : [['宿泊施設一覧']]);
    document.title = a ? a.label + 'の宿泊施設｜' + SITE : SITE;
    renderList();
    if (from === 'detail' && !areaChanged) {
      window.scrollTo(0, listScrollY);
    } else if (from === 'detail') {
      window.scrollTo(0, 0);
    } else if (areaChanged && from === 'list') {
      var top = $('filters').getBoundingClientRect().top + window.scrollY - document.querySelector('.site-header').offsetHeight;
      if (window.scrollY > top) window.scrollTo(0, Math.max(0, top));
    }
  }

  function goDetail(f) {
    if (view === 'list') listScrollY = window.scrollY;
    view = 'detail';
    show('detail');
    var a = AREA[f.area];
    crumbs([['宿泊施設一覧', '#/'], [a.label, '#/area/' + f.area], [f.name]]);
    document.title = f.name + '｜' + SITE;
    var near = renderDetail(f);
    renderDetailPhoto(f);
    window.scrollTo(0, 0);
    showDetailMap(f, near);
  }

  function route() {
    if (window.AmamiListMap) window.AmamiListMap.close();
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/stay\/([a-z]+-\d+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    m = h.match(/^\/area\/([a-z]+)\/?$/);
    goList(m && AREA[m[1]] ? m[1] : 'all');
  }

  /* ---------- events ---------- */
  var timer = null;
  $('q').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    timer = setTimeout(function () { state.q = v; resetShown(); renderList(); }, 120);
  });
  function sortStatus(msg) { var el = $('sort-status'); el.textContent = msg; el.hidden = !msg; }
  function backToPrice(msg) { wantSort = 'price'; state.sort = 'price'; sortStatus(msg); resetShown(); renderList(); }
  function useHere() {
    if (!('geolocation' in navigator)) return backToPrice('この端末・ブラウザでは現在地を使えないため、料金が安い順で表示しています。');
    sortStatus('現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）');
    navigator.geolocation.getCurrentPosition(function (p) {
      if (wantSort !== 'distance') return;
      state.here = { lat: p.coords.latitude, lng: p.coords.longitude };
      state.sort = 'distance';
      sortStatus('');
      resetShown();
      renderList();
      toListTop();
    }, function (err) {
      if (wantSort !== 'distance') return;
      backToPrice(err.code === 1
        ? '位置情報の利用が許可されなかったため、料金が安い順で表示しています。距離順を使うには、ブラウザの設定でこのページの位置情報を許可してください。'
        : '現在地を確認できなかったため、料金が安い順で表示しています。少し待ってから、もう一度お試しください。');
    }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
  }
  // 位置情報をすでに許可してもらっている端末では、カードに現在地からの距離を出す（新たな許可は求めない）
  if (navigator.permissions && navigator.permissions.query && 'geolocation' in navigator) {
    navigator.permissions.query({ name: 'geolocation' }).then(function (r) {
      if (r.state !== 'granted') return;
      navigator.geolocation.getCurrentPosition(function (p) {
        if (state.here) return;
        state.here = { lat: p.coords.latitude, lng: p.coords.longitude };
        if (view === 'list') renderList();
      }, function () {}, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
    }).catch(function () {});
  }
  $('cb-list').addEventListener('click', function (e) {
    if (!e.target.closest('[data-clear="q"]')) return;
    clearTimeout(timer); $('q').value = ''; state.q = ''; resetShown(); renderList();
    $('q').focus({ preventScroll: true });
  });

  $('area-btn').addEventListener('click', function () { renderAreaSheet(); openSheet($('area-sheet'), this); });
  $('sort-btn').addEventListener('click', function () { renderSortSheet(); openSheet($('sort-sheet'), this); });
  [].forEach.call(document.querySelectorAll('.sheet'), function (dlg) {
    dlg.addEventListener('close', sheetClosed);
    // 外側（暗いところ）や×を押したら閉じる
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) closeSheet(dlg); });
  });
  $('as-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-area]');
    if (!b) return;
    var k = b.getAttribute('data-area');
    closeSheet($('area-sheet'));
    var target = k === 'all' ? '#/' : '#/area/' + k;
    if (location.hash !== target && !(target === '#/' && !location.hash)) location.hash = target;
  });
  $('as-map').addEventListener('click', function () {
    sheetOpener = null;
    closeSheet($('area-sheet'));
    openAreaGuide($('area-btn'));
  });
  $('ss-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-sort]');
    if (!b) return;
    var v = b.getAttribute('data-sort');
    closeSheet($('sort-sheet'));
    if (v === wantSort && (v === 'price' || state.sort === 'distance')) return;
    if (v === 'distance') { wantSort = 'distance'; renderCond(+$('cb-n').textContent); return useHere(); }
    wantSort = 'price'; state.sort = 'price';
    sortStatus('');
    resetShown();
    renderList();
    toListTop();
  });
  // 検索の下の「地図で確認」：奄美大島全体のエリアの場所を地図で見る
  $('area-guide-btn').addEventListener('click', function () { openAreaGuide(this); });
  // ［地図］：今の一覧（エリア・キーワードで絞った宿）を地図の上に並べる
  $('map-btn').addEventListener('click', function () {
    if (!window.AmamiListMap) return;
    var where = state.area === 'all' ? 'すべてのエリア' : (SHORT[state.area] || '');
    var items = lastList.map(function (f) {
      var p = photoOf(f);
      return {
        name: f.name, href: '#/stay/' + f.id, lat: f.lat, lng: f.lng,
        place: whereText(f), sub: hereDist(f) || null,
        price: f.priceValue != null ? f.price : null, priceNote: f.priceValue != null ? '／1泊・1名' : null,
        photo: p ? p.src : null, tel: f.tel
      };
    });
    window.AmamiListMap.open({
      title: where + 'の宿 ' + items.length + '件',
      note: '数字は同じ場所にある宿の数です。ピンを押すと、その場所の宿が下に出ます。ピンは住所から割り出した目安の位置です。',
      items: items, here: state.here ? [state.here.lat, state.here.lng] : null, opener: this, emptyIcon: 'bed'
    });
  });
  $('ad-close').addEventListener('click', closeAreaGuide);
  $('area-dialog').addEventListener('close', function () {
    document.documentElement.classList.remove('ad-open');
    if (areaOpener && areaOpener.focus && document.body.contains(areaOpener)) areaOpener.focus({ preventScroll: true });
    areaOpener = null;
  });
  // 地図の外側（暗いところ）を押したら閉じる
  $('area-dialog').addEventListener('click', function (e) { if (e.target === this) closeAreaGuide(); });
  $('ad-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (b) pickArea(b.getAttribute('data-go'));
  });

  $('results').addEventListener('click', function (e) { if (e.target.closest('#more-btn')) showMore(); });

  var toTop = $('to-top');
  toTop.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', function () { toTop.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  window.addEventListener('hashchange', route);

  route();
})();
