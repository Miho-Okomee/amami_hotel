/* 奄美大島 飲食店一覧 — 画面の組み立て（一覧・詳細・地図） */
(function () {
  'use strict';

  var D = window.EAT_DATA;
  var AREAS = D.areas;
  var FAC = D.facilities;
  var PHOTOS = window.EAT_PHOTOS || {};
  var AREA = {};
  AREAS.forEach(function (a) { AREA[a.key] = a; });
  var GENRE = {};
  D.genres.forEach(function (g, i) { GENRE[g.key] = { label: g.label, order: i }; });
  var BY_ID = new Map(FAC.map(function (f) { return [f.id, f]; }));
  var INDEX = new Map(FAC.map(function (f, i) { return [f.id, i]; }));

  var TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '加計呂麻島' };
  var COVER = {
    naze: ['Naze', '名瀬'], sumiyou: ['Sumiyo', '住用'], kasari: ['Kasari', '笠利'], tatsugo: ['Tatsugo', '龍郷'],
    yamato: ['Yamato', '大和'], uken: ['Uken', '宇検'], setouchi: ['Setouchi', '瀬戸内'], rito: ['Kakeroma', '加計呂麻島']
  };
  var LINK_LABEL = { official: '公式サイト', instagram: 'Instagram', facebook: 'Facebook', dmo: 'あまみの（DMO）紹介ページ', sw: '奄美せとうち観光協会 紹介ページ', ym: 'まるごと大和村 紹介ページ',
    mag: 'あまみの WEBマガジンの記事', kk: 'かごしまの旅 紹介ページ', michi: '九州の道の駅 紹介ページ' };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
  var SITE = '奄美大島 飲食店一覧';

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
    var s = u.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
    try { s = decodeURIComponent(s); } catch (e) { /* keep as is */ }
    return s.length > 42 ? s.slice(0, 40) + '…' : s;
  }
  function gmaps(f) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f.name + ' ' + f.fullAddr); }
  function telHref(t) { return 'tel:' + String(t).replace(/[（(].*$/, '').replace(/\/.*$/, '').replace(/[^0-9+]/g, ''); }
  function place(f) { return AREA[f.area].label; }
  function addrText(f) { return f.fullAddr + (f.addrNote ? '（' + f.addrNote + '）' : ''); }
  var FAV = window.AmamiFav || null;
  function genreLabel(f) { return GENRE[f.genre] ? GENRE[f.genre].label : ''; }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  var HAY = new Map(FAC.map(function (f) {
    return [f.id, norm([f.name, f.fullAddr, f.addrNote, f.tel, genreLabel(f), f.island, AREA[f.area].label, TAB[f.area], f.price, f.kw].join(' '))];
  }));

  /* ---------- state ---------- */
  var state = { area: 'all', genre: 'all', q: '', sort: 'area', here: null };
  var wantSort = 'area'; // 選んだ並び方（近い順は現在地が分かるまで state.sort は area のまま）
  // 一覧は20件ずつ出す（スマホで長くスクロールしなくてすむように）。条件を変えたら20件に戻す
  var PAGE = 20;
  var shown = PAGE, lastList = [];
  function resetShown() { shown = PAGE; }
  var view = null;
  var listScrollY = 0;

  // エリアの短い名前と、北（空港のある笠利）から南への順。brief・near はエリアを選ぶ画面に出す短い説明
  var SHORT = { naze: '名瀬', kasari: '笠利', tatsugo: '龍郷', uken: '宇検', setouchi: '瀬戸内', sumiyou: '住用', yamato: '大和', rito: '加計呂麻' };
  var AREA_GUIDE = [
    { key: 'kasari', brief: '空港があるエリア。島の北のはし', near: '空港から車で約10分' },
    { key: 'tatsugo', brief: '空港と名瀬のあいだ。ビーチが続く', near: '空港から車で約25分' },
    { key: 'naze', brief: '島でいちばん大きな街。お店が多い', near: '空港から車で約50分' },
    { key: 'yamato', brief: '名瀬から西の、海ぞいの村', near: '名瀬から車で約30分' },
    { key: 'sumiyou', brief: '島のまんなか', near: '名瀬から車で約30分' },
    { key: 'uken', brief: '島の南西、入り江ぞいの村', near: '名瀬から車で約1時間' },
    { key: 'setouchi', brief: '島の南のはし。古仁屋の町', near: '名瀬から車で約1時間10分' },
    { key: 'rito', brief: '古仁屋から船で渡る島', near: '古仁屋から船で約20分' }
  ];
  var AREA_ORDER = {};
  AREA_GUIDE.forEach(function (g, i) { AREA_ORDER[g.key] = i; });
  var GENRE_SHORT = { kyodo: '郷土料理', shokudo: '食事処', restaurant: 'レストラン', izakaya: '居酒屋', cafe: 'カフェ', bakery: 'パン', fast: '軽食' };
  var SORT_SHORT = { area: 'エリア順', distance: '近い順' };
  function whereText(f) { return f.area === 'rito' ? '加計呂麻島' : SHORT[f.area] + 'エリア'; }

  function matchesQuery(f, terms) {
    var h = HAY.get(f.id);
    for (var i = 0; i < terms.length; i++) if (h.indexOf(terms[i]) === -1) return false;
    return true;
  }
  function queryTerms() {
    return state.q.normalize('NFKC').split(/\s+/).map(norm).filter(Boolean);
  }
  function byIndex(a, b) { return INDEX.get(a.id) - INDEX.get(b.id); }
  function byGenre(a, b) { return (GENRE[a.genre].order - GENRE[b.genre].order) || byIndex(a, b); }
  function byDistance() { return state.sort === 'distance' && state.here; }
  function sorted(list) {
    if (byDistance()) {
      var d = new Map(list.map(function (f) { return [f.id, km(state.here, f)]; }));
      return list.slice().sort(function (a, b) { return d.get(a.id) - d.get(b.id) || byIndex(a, b); });
    }
    return list.slice().sort(function (a, b) { return (AREA_ORDER[a.area] - AREA_ORDER[b.area]) || byGenre(a, b); });
  }
  function fmtKm(d) { return d < 0.1 ? 'すぐ近く（目安）' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km（目安）'; }
  function fmtKmShort(d) { return d < 0.1 ? 'すぐ近く' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km'; }
  function hereDist(f) { return state.here ? '現在地から' + fmtKmShort(km(state.here, f)) : ''; }

  /* ---------- photos ---------- */
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/eat-[a-z]+-\d+\.jpg$/.test(p.src)) ? p : null; }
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
  function clip(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  // 一覧のカード（宿と同じ作り。スマホでは写真が左・情報が右、下に［地図］［電話］）。dist：現在地からの距離の文言
  function card(f, dist) {
    var cv = COVER[f.area] || ['Amami', '奄美'];
    var href = '#/eat/' + esc(f.id);
    return '<article class="card scard ecard">' +
      '<h3 class="card-name"><a href="' + href + '">' + esc(f.name) + '</a></h3>' +
      '<div class="sc-ph">' +
      '<a class="cv" href="' + href + '" data-area="' + esc(f.area) + '" tabindex="-1" aria-hidden="true">' +
        '<span class="cv-en">' + esc(cv[0]) + '</span><span class="cv-ja">' + esc(cv[1]) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(f) +
      '</a>' + (FAV ? FAV.btn('eat', f.id, f.name) : '') + '</div>' +
      '<div class="card-body">' +
        '<p class="sc-where">' + icon('pin', 'icon sc-pin') + '<span>' + esc(whereText(f)) + '</span>' +
          (dist ? '<span class="sc-sep" aria-hidden="true">｜</span><span class="sc-dist">' + esc(dist) + '</span>' : '') + '</p>' +
        '<ul class="sc-amen"><li>' + icon('food') + '<span>' + esc(genreLabel(f)) + '</span></li></ul>' +
        '<p class="sc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(f.hours, 40)) : '営業時間はお店へ') +
          (f.holiday ? '<span class="sc-hol">（定休：' + esc(clip(f.holiday, 14)) + '）</span>' : '') + '</span></p>' +
        '<div class="sc-btns">' +
          '<a class="btn sm sc-detail" href="' + href + '">詳細を見る</a>' +
          '<a class="btn ghost sm sc-map" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener" aria-label="' + esc(f.name) + 'の地図をGoogleマップで開く">' + icon('map') + '<span>地図<span class="sc-long">を開く</span></span></a>' +
          (f.tel ? '<a class="btn sm sc-tel" href="' + esc(telHref(f.tel)) + '" aria-label="' + esc(f.name) + 'に電話する（' + esc(f.tel) + '）">' + icon('tel') + '<span>電話<span class="sc-long">する</span></span><span class="sc-telno">' + esc(clip(f.tel, 16)) + '</span></a>' : '') +
        '</div>' +
      '</div></article>';
  }
  // 詳細ページの「近くの飲食店」に出す小さなカード
  function miniCard(f, extra) {
    var cv = COVER[f.area] || ['Amami', '奄美'];
    return '<a class="card" href="#/eat/' + esc(f.id) + '">' +
      '<div class="cv" data-area="' + esc(f.area) + '" aria-hidden="true">' +
        '<span class="cv-en">' + esc(cv[0]) + '</span><span class="cv-ja">' + esc(cv[1]) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(f) +
      '</div>' +
      '<div class="card-body">' +
        '<p class="tags"><span class="tag-cat">' + icon('food') + esc(genreLabel(f)) + '</span><span class="tag-area">' + esc(TAB[f.area]) + '</span></p>' +
        '<h3 class="card-name">' + esc(f.name) + '</h3>' +
        '<p class="card-addr">' + icon('clock') + '<span>' + (f.hours ? esc(clip(f.hours, 44)) : '営業時間はお店にご確認ください') + '</span></p>' +
        (extra || '') +
      '</div></a>';
  }
  function favCard(f, extra) { var h = miniCard(f, extra); return FAV ? FAV.wrap(h, 'eat', f.id, f.name) : h; }
  if (FAV) FAV.register('eat', function (id) {
    var f = BY_ID.get(id), p = f && photoOf(f);
    return f && { name: f.name, sub: [genreLabel(f), TAB[f.area]].filter(Boolean).join('・'), img: p ? p.src : '', href: 'eat.html#/eat/' + f.id };
  });

  /* ---------- list view ---------- */
  function block(title, n, intro, cards) {
    return '<section class="area-block">' +
      '<div class="area-head"><h2>' + esc(title) + '</h2><span class="n">' + n + '件</span></div>' +
      intro + '<div class="grid">' + cards + '</div></section>';
  }
  // 件数の帯：［エリア］［ジャンル］［並び替え］［地図］のボタン（今の条件はボタンの文字で見せる）と、検索中のキーワード（×で外せる）
  function renderCond(n) {
    $('cb-n').textContent = n;
    var a = AREA[state.area], g = GENRE[state.genre];
    $('area-btn-t').textContent = a ? SHORT[state.area] : 'エリア';
    $('area-btn').classList.toggle('is-set', !!a);
    $('area-btn').setAttribute('aria-label', 'エリア：' + (a ? SHORT[state.area] : 'すべて') + '（押すとエリアを選べます）');
    $('genre-btn-t').textContent = g ? GENRE_SHORT[state.genre] || g.label : 'ジャンル';
    $('genre-btn').classList.toggle('is-set', !!g);
    $('genre-btn').setAttribute('aria-label', 'ジャンル：' + (g ? g.label : 'すべて') + '（押すとジャンルを選べます）');
    $('sort-btn-t').textContent = SORT_SHORT[wantSort];
    $('sort-btn').setAttribute('aria-label', '並び替え：' + SORT_SHORT[wantSort] + '（押すと並び方を選べます）');
    var q = state.q.trim();
    $('cb-list').innerHTML = q ? '<li><button type="button" class="cb-pill" data-clear="q" aria-label="キーワード「' + esc(q) + '」を外す">' +
      '「' + esc(q) + '」<span class="cb-x" aria-hidden="true">×</span></button></li>' : '';
  }
  function filtered(area, genre) {
    var terms = queryTerms();
    return FAC.filter(function (f) {
      return matchesQuery(f, terms) && (area === 'all' || f.area === area) && (genre === 'all' || f.genre === genre);
    });
  }
  function renderList() {
    var list = sorted(filtered(state.area, state.genre));
    lastList = list;
    shown = Math.max(PAGE, Math.min(shown, list.length));
    $('count').textContent = list.length;
    renderCond(list.length);

    var html = '';
    if (!list.length) {
      html = '<p class="empty">条件に合うお店が見つかりませんでした。エリア・ジャンル・キーワードを変えてお試しください。</p>';
    } else {
      var a = AREA[state.area], g = GENRE[state.genre];
      var title = (a ? a.label : (byDistance() ? '現在地から近い順' : 'エリア順') + '（全エリア）') + (g ? '・' + g.label : '');
      var cards = list.slice(0, shown).map(function (f) { return card(f, hereDist(f)); }).join('');
      html = block(title, list.length, '', cards) + '<div class="more-wrap" id="more-wrap"></div>';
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
    // 足した最初のお店へ（画面は動かさない。キーボードで続けて見られるように）
    var first = grid.children[from], link = first && first.querySelector('a');
    if (link) link.focus({ preventScroll: true });
  }

  /* ---------- 下から出る選ぶ画面（エリア・ジャンル・並び替え） ---------- */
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
  function optRow(attr, key, label, sub, n, on) {
    return '<li><button type="button" class="sh-opt" ' + attr + '="' + key + '"' + (on ? ' aria-current="true"' : '') + '>' +
      '<span class="sh-txt">' + esc(label) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
      '<span class="sh-n">' + n + '件</span>' + icon('check', 'icon sh-ck') + '</button></li>';
  }
  // エリア：すべて＋北から南の順。件数は今のキーワード・ジャンルで絞った数
  function renderAreaSheet() {
    var hit = filtered('all', state.genre);
    $('as-list').innerHTML = optRow('data-area', 'all', 'すべてのエリア', '', hit.length, state.area === 'all') +
      AREA_GUIDE.map(function (g) {
        return optRow('data-area', g.key, g.key === 'rito' ? '加計呂麻島' : SHORT[g.key], g.brief + '／' + g.near,
          hit.filter(function (f) { return f.area === g.key; }).length, state.area === g.key);
      }).join('');
  }
  // ジャンル：件数は今のキーワード・エリアで絞った数
  function renderGenreSheet() {
    var hit = filtered(state.area, 'all');
    $('gs-list').innerHTML = optRow('data-genre', 'all', 'すべてのジャンル', '', hit.length, state.genre === 'all') +
      D.genres.map(function (g) {
        return optRow('data-genre', g.key, g.label, '', hit.filter(function (f) { return f.genre === g.key; }).length, state.genre === g.key);
      }).join('');
  }
  function renderSortSheet() {
    [].forEach.call($('ss-list').querySelectorAll('[data-sort]'), function (b) {
      if (b.getAttribute('data-sort') === wantSort) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  // 並び方・ジャンルを変えたら、一覧の先頭が見える位置へ（上に残る帯の下にそろえる）
  function toListTop() {
    var bar = $('cond-bar');
    var y = $('results').getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(bar).top) || 0) - bar.offsetHeight - 12;
    if (window.scrollY > y) window.scrollTo(0, Math.max(0, y));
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
        .on('click', function () { location.hash = '#/eat/' + n.f.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    detailMain = L.marker([f.lat, f.lng], { icon: mainPin(), title: f.name, alt: f.name, zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(f.name) + '</div><a class="pop-link" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く ›</a>')
      .addTo(detailMap);
    detailMap.setView([f.lat, f.lng], f.geoLevel === 'block' ? 16 : f.geoLevel === 'town' ? 12 : 14);
  }

  /* ---------- detail view ---------- */
  function infoRow(label, html) { return '<div class="info-row"><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }
  function pinNote(f) {
    if (f.geoLevel === 'block') return 'ピン位置：住所の番地付近（目安）';
    if (f.geoLevel === 'town') return 'ピン位置：町の中心あたり（お店の場所は未確認）';
    return 'ピン位置：集落の中心あたり（目安）';
  }

  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || 'WEBサイト') : null;
    var g = genreLabel(f);

    $('detail-head').innerHTML =
      '<div class="detail-tags"><span class="tag-cat lg"><span class="bubble">' + icon('food') + '</span>食べる</span><span class="tag-sub">' + esc(g) + '</span></div>' +
      '<p style="margin-top:16px"><a class="area-pill" href="#/area/' + esc(f.area) + '">' + icon('pin') + esc(place(f)) + '</a></p>' +
      '<h1 class="detail-name">' + esc(f.name) + '</h1>' +
      (FAV ? FAV.big('eat', f.id) : '') +
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>' + esc(addrText(f)) + '</span></li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(shortUrl(url)) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
        (f.tel ? '<li>' + icon('tel') + '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a></li>' : '') +
      '</ul>' +
      (f.hours
        ? '<p class="detail-catch"><span class="catch-label">営業時間' + (f.asOf ? '（' + esc(f.asOf) + '時点）' : '') + '</span><strong>' + esc(f.hours) + '</strong></p>'
        : '<p class="detail-catch">営業時間は<strong>お店</strong>でご確認ください</p>') +
      (f.holiday ? '<p class="detail-holiday">定休日：' + esc(f.holiday) + '</p>' : '') +
      '<p class="detail-lead">' + esc(a.label) + 'の' + esc(g) + 'のお店です。営業時間・定休日は変わることがあります。お出かけ前に、お店へ直接ご確認ください。</p>' +
      '<div class="actions">' +
        '<a class="btn" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + icon('map') + 'Googleマップで見る</a>' +
        (url ? '<a class="btn ghost" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + esc(linkLabel) + 'を開く</a>' : '') +
      '</div>';

    $('info-grid').innerHTML =
      infoRow('所在地', esc(addrText(f))) +
      infoRow('電話番号', f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a>' : '掲載なし') +
      infoRow('営業時間', f.hours ? esc(f.hours) + (f.asOf ? '<small>' + esc(f.asOf) + '時点の情報です</small>' : '') : '掲載なし') +
      infoRow('定休日', f.holiday ? esc(f.holiday) : '掲載なし') +
      infoRow('ジャンル', esc(g)) +
      (f.price ? infoRow('料金の目安', esc(f.price) + '<small>観光サイト掲載時点の料金です</small>') : '') +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : '掲載なし') +
      infoRow('エリア', '<a href="#/area/' + esc(f.area) + '">' + esc(a.label) + '</a>') +
      infoRow('地図', '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く</a><small>' + esc(pinNote(f)) + '</small>');

    var near = FAC.filter(function (x) { return x.id !== f.id; })
      .map(function (x) { return { f: x, d: km(f, x) }; })
      .sort(function (x, y) { return x.d - y.d || INDEX.get(x.f.id) - INDEX.get(y.f.id); })
      .slice(0, 8);
    $('nearby').innerHTML = near.map(function (n) {
      return favCard(n.f, '<p class="dist">ここから' + fmtKm(n.d) + '</p>');
    }).join('');

    $('detail-map-note').textContent = f.geoLevel === 'block'
      ? 'ピンは住所の番地付近です（目安）。小さな点は近くの飲食店です。'
      : f.geoLevel === 'town'
        ? 'ピンは町の中心あたりで、お店の正確な場所は分かっていません。「Googleマップで見る」でご確認ください。'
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

  /* ---------- router ---------- */
  function show(which) {
    $('view-list').hidden = which !== 'list';
    $('view-detail').hidden = which !== 'detail';
  }
  function scrollToFilters() {
    var top = $('filters').getBoundingClientRect().top + window.scrollY - document.querySelector('.site-header').offsetHeight;
    if (window.scrollY > top) window.scrollTo(0, Math.max(0, top));
  }

  function goList(area) {
    var from = view;
    var areaChanged = state.area !== area;
    if (areaChanged || from !== 'detail') resetShown();
    state.area = area;
    view = 'list';
    show('list');
    var a = AREA[area];
    crumbs(a ? [['飲食店一覧', '#/'], [a.label]] : [['飲食店一覧']]);
    document.title = a ? a.label + 'の飲食店｜' + SITE : SITE;
    renderList();
    if (from === 'detail' && !areaChanged) {
      window.scrollTo(0, listScrollY);
    } else if (from === 'detail') {
      window.scrollTo(0, 0);
    } else if (areaChanged && from === 'list') {
      scrollToFilters();
    }
  }

  function goDetail(f) {
    if (view === 'list') listScrollY = window.scrollY;
    view = 'detail';
    show('detail');
    var a = AREA[f.area];
    crumbs([['飲食店一覧', '#/'], [a.label, '#/area/' + f.area], [f.name]]);
    document.title = f.name + '｜' + SITE;
    var near = renderDetail(f);
    renderDetailPhoto(f);
    window.scrollTo(0, 0);
    showDetailMap(f, near);
  }

  function route() {
    if (window.AmamiListMap) window.AmamiListMap.close();
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/eat\/([a-z]+-\d+)\/?$/);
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
  function backToArea(msg) { wantSort = 'area'; state.sort = 'area'; sortStatus(msg); resetShown(); renderList(); }
  function useHere() {
    if (!('geolocation' in navigator)) return backToArea('この端末・ブラウザでは現在地を使えないため、エリア順で表示しています。');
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
      backToArea(err.code === 1
        ? '位置情報の利用が許可されなかったため、エリア順で表示しています。距離順を使うには、ブラウザの設定でこのページの位置情報を許可してください。'
        : '現在地を確認できなかったため、エリア順で表示しています。少し待ってから、もう一度お試しください。');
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
  $('results').addEventListener('click', function (e) { if (e.target.closest('#more-btn')) showMore(); });

  $('area-btn').addEventListener('click', function () { renderAreaSheet(); openSheet($('area-sheet'), this); });
  $('genre-btn').addEventListener('click', function () { renderGenreSheet(); openSheet($('genre-sheet'), this); });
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
  $('gs-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-genre]');
    if (!b) return;
    var g = b.getAttribute('data-genre');
    closeSheet($('genre-sheet'));
    if (state.genre === g) return;
    state.genre = g;
    resetShown();
    renderList();
    toListTop();
  });
  $('ss-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-sort]');
    if (!b) return;
    var v = b.getAttribute('data-sort');
    closeSheet($('sort-sheet'));
    if (v === wantSort && (v === 'area' || state.sort === 'distance')) return;
    if (v === 'distance') { wantSort = 'distance'; renderCond(+$('cb-n').textContent); return useHere(); }
    wantSort = 'area'; state.sort = 'area';
    sortStatus('');
    resetShown();
    renderList();
    toListTop();
  });
  // ［地図］：今の一覧（エリア・ジャンル・キーワードで絞ったお店）を地図の上に並べる
  $('map-btn').addEventListener('click', function () {
    if (!window.AmamiListMap) return;
    var a = AREA[state.area], g = GENRE[state.genre];
    var items = lastList.map(function (f) {
      var p = photoOf(f), d = hereDist(f);
      return {
        name: f.name, href: '#/eat/' + f.id, lat: f.lat, lng: f.lng, place: whereText(f),
        sub: [genreLabel(f), f.hours ? clip(f.hours, 30) : '', d].filter(Boolean).join('・'),
        photo: p ? p.src : null, tel: f.tel
      };
    });
    window.AmamiListMap.open({
      title: (a ? SHORT[state.area] : 'すべてのエリア') + 'の' + (g ? g.label : '飲食店') + ' ' + items.length + '件',
      note: '数字は同じ場所にあるお店の数です。ピンを押すと、その場所のお店が下に出ます。ピンは住所から割り出した目安の位置です。',
      items: items, here: state.here ? [state.here.lat, state.here.lng] : null, opener: this, emptyIcon: 'food'
    });
  });

  var toTop = $('to-top');
  toTop.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', function () { toTop.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  window.addEventListener('hashchange', route);

  route();
})();
