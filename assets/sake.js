/* 奄美大島 酒蔵一覧 — 画面の組み立て（一覧・詳細・地図） */
(function () {
  'use strict';

  var D = window.SAKE_DATA;
  var FAC = D.facilities;
  var PHOTOS = window.SAKE_PHOTOS || {};
  var AREAS = D.areas.filter(function (a) { return FAC.some(function (f) { return f.area === a.key; }); });
  var AREA = {};
  AREAS.forEach(function (a) { AREA[a.key] = a; });
  var BY_ID = new Map(FAC.map(function (f) { return [f.id, f]; }));
  var INDEX = new Map(FAC.map(function (f, i) { return [f.id, i]; }));

  var TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町' };
  var COVER = {
    naze: ['Naze', '名瀬'], sumiyou: ['Sumiyo', '住用'], kasari: ['Kasari', '笠利'], tatsugo: ['Tatsugo', '龍郷'],
    yamato: ['Yamato', '大和'], uken: ['Uken', '宇検'], setouchi: ['Setouchi', '瀬戸内']
  };
  var LINK_LABEL = { official: '公式サイト', shop: '公式オンラインショップ', instagram: 'Instagram', facebook: 'Facebook' };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
  var SITE = '奄美大島 酒蔵一覧';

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
  function addrText(f) { return f.fullAddr + (f.addrNote ? '（' + f.addrNote + '）' : ''); }
  var FAV = window.AmamiFav || null;
  function flagship(f) { return f.brands && f.brands.length ? f.brands[0] : ''; }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  var HAY = new Map(FAC.map(function (f) {
    return [f.id, norm([f.name, f.kana, (f.brands || []).join(' '), f.fullAddr, f.addrNote, f.tel, AREA[f.area].label, TAB[f.area], f.kind, '酒蔵 蔵元', f.kw].join(' '))];
  }));

  /* ---------- state ---------- */
  var state = { area: 'all', q: '', sort: 'area', here: null };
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
    return list.slice().sort(byIndex);
  }
  function fmtKm(d) { return d < 0.1 ? 'すぐ近く（目安）' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km（目安）'; }
  function distLine(f) { return byDistance() ? '<p class="dist">現在地から' + fmtKm(km(state.here, f)) + '</p>' : ''; }

  /* ---------- photos ---------- */
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/sake-[a-z]+-\d+\.(jpg|png)$/.test(p.src)) ? p : null; }
  function fitCls(p) { return p.fit === 'contain' ? ' ph-fit' : ''; }
  // 瓶が枠に付いたり切れたりしないよう、枠の内側に余白をとって収める（CSSが古いまま読まれても効くよう直接指定）
  function bgStyle(p, pad) {
    if (p.fit !== 'contain') return '';
    var bg = /^#[0-9a-f]{6}$/i.test(p.bg || '') ? p.bg : '#fff';
    return ' style="object-fit:contain;box-sizing:border-box;padding:' + pad + ';background:' + bg + '"';
  }
  function cardPhoto(f) {
    var p = photoOf(f);
    return p ? '<img class="ph-img cv-photo' + fitCls(p) + '"' + bgStyle(p, '7% 6%') + ' src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cv-credit">写真：' + esc(p.via || '公式サイト') + 'より</span>' : '';
  }
  function renderDetailPhoto(f) {
    var fig = $('detail-photo'), p = photoOf(f);
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img' + fitCls(p) + '"' + bgStyle(p, '5% 5%') + ' src="' + esc(p.src) + '" alt="' + esc((p.brand || flagship(f)) + '（' + f.name + '）の写真') + '" decoding="async">' +
      '<figcaption>写真：' + (p.brand ? esc(p.brand) + '／' : '') + (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit || f.name + ' 公式サイト') + '</a>' : esc(p.credit || '')) + 'より</figcaption>';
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
  function tourShort(f) {
    if (!f.tour) return '見学：掲載なし';
    return '見学：' + f.tour.short;
  }
  function shopShort(f) { return !f.shop ? '直売所 掲載なし' : f.shop.has ? '直売所あり' : '蔵での販売なし'; }
  function kindLabel(f) { return f.kind === '黒糖焼酎' ? '奄美黒糖焼酎' : f.kind; }
  function card(f, extra) {
    var cv = COVER[f.area] || ['Amami', '奄美'];
    return '<a class="card" href="#/sake/' + esc(f.id) + '">' +
      '<div class="cv" data-area="' + esc(f.area) + '" aria-hidden="true">' +
        '<span class="cv-en">' + esc(cv[0]) + '</span><span class="cv-ja">' + esc(cv[1]) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(f) +
        '<span class="cv-no">No.' + f.num + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="tags"><span class="tag-cat">' + icon('sake') + esc(f.kind) + '</span><span class="tag-area">' + esc(TAB[f.area]) + '</span></p>' +
        '<h3 class="card-name">' + esc(f.name) + '</h3>' +
        (flagship(f) ? '<p class="card-brand">代表銘柄：<b>' + esc(flagship(f)) + '</b>' + (f.brands.length > 1 ? 'ほか' : '') + '</p>' : '') +
        '<p class="card-addr">' + icon('pin') + '<span>' + esc(f.addr) + (f.addrNote ? '（' + esc(f.addrNote) + '）' : '') + '</span></p>' +
        '<p class="card-addr">' + icon('clock') + '<span>' + esc(clip(tourShort(f), 40)) + '</span></p>' +
        (extra || '') +
        '<div class="card-meta"><span class="card-holiday">' + shopShort(f) + '</span>' +
          '<span>' + (f.tel ? esc(clip(f.tel, 20)) : '電話番号 掲載なし') + '</span></div>' +
      '</div></a>';
  }
  function favCard(f, extra) { var h = card(f, extra); return FAV ? FAV.wrap(h, 'sake', f.id, f.name) : h; }
  if (FAV) FAV.register('sake', function (id) {
    var f = BY_ID.get(id), p = f && photoOf(f);
    return f && { name: f.name, sub: (flagship(f) ? '代表銘柄：' + flagship(f) + '・' : '') + TAB[f.area], img: p ? p.src : '', fit: !!(p && p.fit === 'contain'), href: 'sake.html#/sake/' + f.id };
  });

  /* ---------- list view ---------- */
  function renderChips(countByArea, total) {
    var html = '<button type="button" class="chip" data-area="all" aria-pressed="' + (state.area === 'all') + '">全エリア ' + total + '</button>';
    AREAS.forEach(function (a) {
      html += '<button type="button" class="chip" data-area="' + a.key + '" aria-pressed="' + (state.area === a.key) + '">' +
        esc(TAB[a.key]) + ' ' + (countByArea[a.key] || 0) + '</button>';
    });
    $('chips').innerHTML = html;
  }

  function block(title, n, cards) {
    return '<section class="area-block">' +
      '<div class="area-head"><h2>' + esc(title) + '</h2><span class="n">' + n + '件</span></div>' +
      '<div class="grid">' + cards + '</div></section>';
  }
  function renderList() {
    var terms = queryTerms();
    var hit = FAC.filter(function (f) { return matchesQuery(f, terms); });
    var countByArea = {};
    hit.forEach(function (f) { countByArea[f.area] = (countByArea[f.area] || 0) + 1; });
    renderChips(countByArea, hit.length);

    var list = sorted(hit.filter(function (f) { return state.area === 'all' || f.area === state.area; }));
    $('count').textContent = list.length;

    var html = '';
    if (!list.length) {
      html = '<p class="empty">条件に合う酒蔵が見つかりませんでした。エリア・キーワードを変えてお試しください。</p>';
    } else if (AREA[state.area]) {
      html = block(AREA[state.area].label, list.length, list.map(function (f) { return favCard(f, distLine(f)); }).join(''));
    } else if (byDistance()) {
      html = block('現在地から近い順（全エリア）', list.length, list.map(function (f) { return favCard(f, distLine(f)); }).join(''));
    } else {
      AREAS.forEach(function (a) {
        var rows = list.filter(function (f) { return f.area === a.key; });
        if (!rows.length) return;
        html += block(a.label, rows.length, rows.map(function (f) { return favCard(f); }).join(''));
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
        .on('click', function () { location.hash = '#/sake/' + n.f.id; })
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
    if (f.geoLevel === 'town') return 'ピン位置：町の中心あたり（蔵の場所は未確認）';
    return 'ピン位置：集落の中心あたり（目安）';
  }
  function tourText(f) {
    if (!f.tour) return '掲載なし';
    return esc(f.tour.text) + (f.tour.asOf ? '<small>' + esc(f.tour.asOf) + '時点の情報です</small>' : '');
  }

  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || 'WEBサイト') : null;
    var others = (f.brands || []).slice(1);

    $('detail-head').innerHTML =
      '<div class="detail-tags"><span class="tag-cat lg"><span class="bubble">' + icon('sake') + '</span>酒蔵</span><span class="tag-sub">' + esc(kindLabel(f)) + '</span></div>' +
      '<p style="margin-top:16px"><a class="area-pill" href="#/area/' + esc(f.area) + '">' + icon('pin') + esc(a.label) + '</a></p>' +
      '<h1 class="detail-name">' + esc(f.name) + '</h1>' +
      (f.kana ? '<p class="detail-kana">' + esc(f.kana) + '</p>' : '') +
      (FAV ? FAV.big('sake', f.id) : '') +
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>' + esc(addrText(f)) + '</span></li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(shortUrl(url)) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
        (f.tel ? '<li>' + icon('tel') + '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a></li>' : '') +
      '</ul>' +
      (flagship(f)
        ? '<p class="detail-catch"><span class="catch-label">代表銘柄</span><strong>' + esc(flagship(f)) + '</strong></p>' +
          (others.length ? '<p class="detail-brands">ほかの銘柄：' + esc(others.join('、')) + '</p>' : '')
        : '') +
      '<p class="detail-holiday">' + esc(tourShort(f)) + '</p>' +
      '<p class="detail-lead">' + esc(a.label) + (f.kind === '黒糖焼酎' ? 'で奄美黒糖焼酎を造っている蔵元です。' : 'で、黒糖焼酎をもとに' + esc(f.kind) + 'を造っている蔵元です。') + '見学や直売所の受付時間は変わることがあります。お出かけ前に、蔵元へ直接ご確認ください。</p>' +
      '<div class="actions">' +
        '<a class="btn" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + icon('map') + 'Googleマップで見る</a>' +
        (url ? '<a class="btn ghost" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + esc(linkLabel) + 'を開く</a>' : '') +
      '</div>';

    $('info-grid').innerHTML =
      infoRow('所在地', esc(addrText(f))) +
      infoRow('電話番号', f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a>' : '掲載なし') +
      infoRow('代表銘柄', flagship(f) ? esc(flagship(f)) : '掲載なし') +
      infoRow('主な銘柄', others.length ? esc(others.join('、')) : '—') +
      infoRow('見学', tourText(f)) +
      infoRow('直売所', f.shop ? esc(f.shop.text) : '掲載なし') +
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
      ? 'ピンは住所の番地付近です（目安）。小さな点はほかの酒蔵です。'
      : f.geoLevel === 'town'
        ? 'ピンは町の中心あたりで、蔵の正確な場所は分かっていません。「Googleマップで見る」でご確認ください。'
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
    var a = AREA[area];
    crumbs(a ? [['酒蔵一覧', '#/'], [a.label]] : [['酒蔵一覧']]);
    document.title = a ? a.label + 'の酒蔵｜' + SITE : SITE;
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
    crumbs([['酒蔵一覧', '#/'], [a.label, '#/area/' + f.area], [f.name]]);
    document.title = f.name + '｜' + SITE;
    var near = renderDetail(f);
    renderDetailPhoto(f);
    window.scrollTo(0, 0);
    showDetailMap(f, near);
  }

  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/sake\/([a-z]+-\d+)\/?$/);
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
