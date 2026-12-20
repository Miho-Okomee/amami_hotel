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
  var LINK_LABEL = { official: '公式サイト', instagram: 'Instagram', facebook: 'Facebook', dmo: 'あまみの（DMO）紹介ページ', sw: '奄美せとうち観光協会 紹介ページ', ym: 'まるごと大和村 紹介ページ' };
  var SURVEY_DATE = D.surveyDate;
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
  function genreLabel(f) { return GENRE[f.genre] ? GENRE[f.genre].label : ''; }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function srcOf(key) { return D.sources[key]; }

  var HAY = new Map(FAC.map(function (f) {
    return [f.id, norm([f.name, f.fullAddr, f.addrNote, f.tel, genreLabel(f), f.island, AREA[f.area].label, TAB[f.area], f.price, f.kw].join(' '))];
  }));

  /* ---------- state ---------- */
  var state = { area: 'all', genre: 'all', q: '', sort: 'area', here: null };
  var view = null;
  var listScrollY = 0;
  var lastListHash = '#/';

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
    return list.slice().sort(byGenre);
  }
  function fmtKm(d) { return d < 0.1 ? 'すぐ近く（目安）' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km（目安）'; }
  function distLine(f) { return byDistance() ? '<p class="dist">現在地から' + fmtKm(km(state.here, f)) + '</p>' : ''; }

  /* ---------- photos ---------- */
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/eat-[a-z]+-\d+\.jpg$/.test(p.src)) ? p : null; }
  function cardPhoto(f) {
    var p = photoOf(f);
    return p ? '<img class="ph-img cv-photo" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cv-credit">写真：公式サイトより</span>' : '';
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
  function card(f, extra) {
    var cv = COVER[f.area] || ['Amami', '奄美'];
    return '<a class="card" href="#/eat/' + esc(f.id) + '">' +
      '<div class="cv" data-area="' + esc(f.area) + '" aria-hidden="true">' +
        '<span class="cv-en">' + esc(cv[0]) + '</span><span class="cv-ja">' + esc(cv[1]) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(f) +
        '<span class="cv-no">No.' + f.num + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="tags"><span class="tag-cat">' + icon('food') + esc(genreLabel(f)) + '</span><span class="tag-area">' + esc(TAB[f.area]) + '</span></p>' +
        '<h3 class="card-name">' + esc(f.name) + '</h3>' +
        '<p class="card-addr">' + icon('pin') + '<span>' + esc(f.addr) + (f.addrNote ? '（' + esc(f.addrNote) + '）' : '') + '</span></p>' +
        '<p class="card-addr">' + icon('clock') + '<span>' + (f.hours ? esc(clip(f.hours, 44)) : '営業時間はお店にご確認ください') + '</span></p>' +
        (extra || '') +
        '<div class="card-meta"><span class="card-holiday">' + (f.holiday ? '定休：' + esc(clip(f.holiday, 16)) : '定休日 掲載なし') + '</span>' +
          '<span>' + (f.tel ? esc(clip(f.tel, 20)) : '電話番号 掲載なし') + '</span></div>' +
      '</div></a>';
  }

  /* ---------- list view ---------- */
  function renderChips(countByArea, total) {
    var html = '<button type="button" class="chip" data-area="all" aria-pressed="' + (state.area === 'all') + '">全エリア ' + total + '</button>';
    AREAS.forEach(function (a) {
      html += '<button type="button" class="chip" data-area="' + a.key + '" aria-pressed="' + (state.area === a.key) + '">' +
        esc(TAB[a.key]) + ' ' + (countByArea[a.key] || 0) + '</button>';
    });
    $('chips').innerHTML = html;
  }
  function renderGenreChips(countByGenre, total) {
    var html = '<button type="button" class="chip genre" data-genre="all" aria-pressed="' + (state.genre === 'all') + '">全ジャンル ' + total + '</button>';
    D.genres.forEach(function (g) {
      html += '<button type="button" class="chip genre" data-genre="' + g.key + '" aria-pressed="' + (state.genre === g.key) + '">' +
        esc(g.label) + ' ' + (countByGenre[g.key] || 0) + '</button>';
    });
    $('gchips').innerHTML = html;
  }

  function block(title, n, intro, cards) {
    return '<section class="area-block">' +
      '<div class="area-head"><h2>' + esc(title) + '</h2><span class="n">' + n + '件</span></div>' +
      intro + '<div class="grid">' + cards + '</div></section>';
  }
  function sortNote() {
    return byDistance()
      ? '現在地からの直線距離（目安）が近い順です。お店の位置は住所から割り出したもので、集落単位のお店もあります。位置情報は並べ替えにだけ使い、どこにも送信しません。'
      : (AREA[state.area] ? '' : 'エリアごとに、') + '郷土料理・食事処・レストラン・居酒屋・カフェ…の順に並べています。';
  }
  function srcLine(list) {
    var keys = [];
    list.forEach(function (f) { f.src.forEach(function (k) { if (keys.indexOf(k) === -1) keys.push(k); }); });
    keys.sort(function (a, b) { return Object.keys(D.sources).indexOf(a) - Object.keys(D.sources).indexOf(b); });
    return '<p class="area-src">出典：' + keys.map(function (k) {
      var s = srcOf(k);
      return '<a href="' + esc(safeUrl(s.url) || '#') + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>';
    }).join('／') + '</p>';
  }
  function areaIntro(a, list) {
    return '<p class="area-desc">' + esc(a.desc) + '</p>' + srcLine(list);
  }

  function renderList() {
    var terms = queryTerms();
    var hit = FAC.filter(function (f) { return matchesQuery(f, terms); });
    var inGenre = hit.filter(function (f) { return state.genre === 'all' || f.genre === state.genre; });
    var inArea = hit.filter(function (f) { return state.area === 'all' || f.area === state.area; });
    var countByArea = {}, countByGenre = {};
    inGenre.forEach(function (f) { countByArea[f.area] = (countByArea[f.area] || 0) + 1; });
    inArea.forEach(function (f) { countByGenre[f.genre] = (countByGenre[f.genre] || 0) + 1; });
    renderChips(countByArea, inGenre.length);
    renderGenreChips(countByGenre, inArea.length);

    var list = inGenre.filter(function (f) { return state.area === 'all' || f.area === state.area; });
    list = sorted(list);
    $('count').textContent = list.length;

    var html = '';
    var note = '<p class="area-src sort-note">' + esc(sortNote()) + '</p>';
    if (!list.length) {
      html = '<p class="empty">条件に合うお店が見つかりませんでした。エリア・ジャンル・キーワードを変えてお試しください。</p>';
    } else if (AREA[state.area]) {
      var a = AREA[state.area];
      html = block(a.label, list.length, areaIntro(a, list) + note, list.map(function (f) { return card(f, distLine(f)); }).join(''));
    } else if (byDistance()) {
      html = block('現在地から近い順（全エリア）', list.length, note, list.map(function (f) { return card(f, distLine(f)); }).join(''));
    } else {
      html = '<p class="area-src sort-note lead-note">' + esc(sortNote()) + '</p>';
      AREAS.forEach(function (a) {
        var rows = list.filter(function (f) { return f.area === a.key; });
        if (!rows.length) return;
        html += block(a.label, rows.length, areaIntro(a, rows), rows.map(function (f) { return card(f); }).join(''));
      });
    }
    $('results').innerHTML = html;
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
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>' + esc(addrText(f)) + '</span></li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(shortUrl(url)) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
        (f.tel ? '<li>' + icon('tel') + '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a></li>' : '') +
      '</ul>' +
      (f.hours
        ? '<p class="detail-catch"><span class="catch-label">営業時間</span><strong>' + esc(f.hours) + '</strong></p>'
        : '<p class="detail-catch">営業時間は<strong>お店</strong>でご確認ください</p>') +
      (f.holiday ? '<p class="detail-holiday">定休日：' + esc(f.holiday) + '</p>' : '') +
      '<p class="detail-lead">' + esc(a.label) + 'の' + esc(g) + 'のお店です。営業時間・定休日は変わることがあります。お出かけ前に、お店へ直接ご確認ください。</p>' +
      '<div class="actions">' +
        '<a class="btn" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + icon('map') + 'Googleマップで見る</a>' +
        (url ? '<a class="btn ghost" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + esc(linkLabel) + 'を開く</a>' : '') +
      '</div>';

    var srcHtml = f.src.map(function (k, i) {
      var s = srcOf(k);
      var href = (i === 0 && safeUrl(f.srcPage)) || safeUrl(s.url) || '#';
      return '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>';
    }).join('<br>');
    $('info-grid').innerHTML =
      infoRow('所在地', esc(addrText(f))) +
      infoRow('電話番号', f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a>' : '掲載なし') +
      infoRow('営業時間', f.hours ? esc(f.hours) : '掲載なし') +
      infoRow('定休日', f.holiday ? esc(f.holiday) : '掲載なし') +
      infoRow('ジャンル', esc(g)) +
      (f.price ? infoRow('料金の目安', esc(f.price) + '<small>出典に掲載の料金です</small>') : '') +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : '掲載なし') +
      infoRow('エリア', '<a href="#/area/' + esc(f.area) + '">' + esc(a.label) + '</a>') +
      infoRow('地図', '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く</a><small>' + esc(pinNote(f)) + '</small>') +
      infoRow('情報元', srcHtml) +
      infoRow('調査日', esc(SURVEY_DATE));

    var near = FAC.filter(function (x) { return x.id !== f.id; })
      .map(function (x) { return { f: x, d: km(f, x) }; })
      .sort(function (x, y) { return x.d - y.d || INDEX.get(x.f.id) - INDEX.get(y.f.id); })
      .slice(0, 8);
    $('nearby').innerHTML = near.map(function (n) {
      return card(n.f, '<p class="dist">ここから' + fmtKm(n.d) + '</p>');
    }).join('');

    var i = INDEX.get(f.id), prev = FAC[i - 1], next = FAC[i + 1];
    $('pager').innerHTML =
      (prev ? '<a class="prev" href="#/eat/' + esc(prev.id) + '">' + icon('left') + '<span><span class="eyebrow">prev</span><br>' + esc(prev.name) + '</span></a>' : '<span></span>') +
      '<a class="back" href="' + esc(lastListHash) + '">一覧へ戻る</a>' +
      (next ? '<a class="next" href="#/eat/' + esc(next.id) + '"><span><span class="eyebrow">next</span><br>' + esc(next.name) + '</span>' + icon('right') + '</a>' : '<span></span>');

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
    state.area = area;
    view = 'list';
    show('list');
    lastListHash = area === 'all' ? '#/' : '#/area/' + area;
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
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/eat\/([a-z]+-\d+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    m = h.match(/^\/area\/([a-z]+)\/?$/);
    goList(m && AREA[m[1]] ? m[1] : 'all');
  }

  /* ---------- events ---------- */
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    var area = b.getAttribute('data-area');
    var target = area === 'all' ? '#/' : '#/area/' + area;
    if (location.hash === target || (!location.hash && target === '#/')) return;
    location.hash = target;
  });
  $('gchips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    var g = b.getAttribute('data-genre');
    if (state.genre === g) return;
    state.genre = g;
    renderList();
    scrollToFilters();
  });
  var timer = null;
  $('q').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    timer = setTimeout(function () { state.q = v; renderList(); }, 120);
  });
  function sortStatus(msg) { var el = $('sort-status'); el.textContent = msg; el.hidden = !msg; }
  function backToArea(msg) { state.sort = 'area'; $('sort').value = 'area'; sortStatus(msg); renderList(); }
  function useHere() {
    if (!('geolocation' in navigator)) return backToArea('この端末・ブラウザでは現在地を使えないため、エリア順で表示しています。');
    sortStatus('現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）');
    navigator.geolocation.getCurrentPosition(function (p) {
      if ($('sort').value !== 'distance') return;
      state.here = { lat: p.coords.latitude, lng: p.coords.longitude };
      state.sort = 'distance';
      sortStatus('');
      renderList();
    }, function (err) {
      if ($('sort').value !== 'distance') return;
      backToArea(err.code === 1
        ? '位置情報の利用が許可されなかったため、エリア順で表示しています。距離順を使うには、ブラウザの設定でこのページの位置情報を許可してください。'
        : '現在地を確認できなかったため、エリア順で表示しています。少し待ってから、もう一度お試しください。');
    }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
  }
  $('sort').value = 'area';
  $('sort').addEventListener('change', function (e) {
    if (e.target.value === 'distance') return useHere();
    state.sort = 'area';
    sortStatus('');
    renderList();
  });

  var toTop = $('to-top');
  toTop.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', function () { toTop.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  window.addEventListener('hashchange', route);

  route();
})();
