/* 奄美大島 酒蔵の詳細ページ（一覧はトップのさがす画面の［酒蔵］タブ） */
(function () {
  'use strict';

  var D = window.SAKE_DATA;
  var FAC = D.facilities;
  var PHOTOS = window.SAKE_PHOTOS || {};
  var AREAS = D.areas.filter(function (a) { return FAC.some(function (f) { return f.area === a.key; }); });
  var AREA = {};
  AREAS.forEach(function (a) { AREA[a.key] = a; });
  var BY_ID = new Map(FAC.map(function (f) { return [f.id, f]; }));

  var TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町' };
  var LINK_LABEL = { official: '公式サイト', shop: '公式オンラインショップ', instagram: 'Instagram', facebook: 'Facebook' };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
  var CARD = window.AmamiCard, NAV = window.AmamiNav;
  var ITEMS = CARD.build.sake(); // 「近くの酒蔵」のカード用（さがす画面と同じ形）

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
  function telHref(t) { return CARD.telHref(t); }
  function addrText(f) { return f.fullAddr + (f.addrNote ? '（' + f.addrNote + '）' : ''); }
  var FAV = window.AmamiFav || null;
  function flagship(f) { return f.brands && f.brands.length ? f.brands[0] : ''; }

  /* ---------- photos ---------- */
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/sake-[a-z]+-\d+\.(jpg|png)$/.test(p.src)) ? p : null; }
  function fitCls(p) { return p.fit === 'contain' ? ' ph-fit' : ''; }
  // 瓶が枠に付いたり切れたりしないよう、枠の内側に余白をとって収める（CSSが古いまま読まれても効くよう直接指定）
  function bgStyle(p, pad) {
    if (p.fit !== 'contain') return '';
    var bg = /^#[0-9a-f]{6}$/i.test(p.bg || '') ? p.bg : '#fff';
    return ' style="object-fit:contain;box-sizing:border-box;padding:' + pad + ';background:' + bg + '"';
  }
  function renderDetailPhoto(f) {
    var fig = $('detail-photo'), p = photoOf(f);
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img' + fitCls(p) + '"' + bgStyle(p, '5% 5%') + ' src="' + esc(p.src) + '" alt="' + esc((p.brand || flagship(f)) + '（' + f.name + '）の写真') + '" decoding="async">' +
      '<figcaption>写真：' + (p.brand ? esc(p.brand) + '／' : '') + (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit || f.name + ' 公式サイト') + '</a>' : esc(p.credit || '')) + 'より</figcaption>';
    fig.hidden = false;
  }
  // 詳細の写真が読み込めなかったら、写真の枠ごと隠す
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('ph-img') && t.closest('#detail-photo')) t.closest('#detail-photo').hidden = true;
  }, true);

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
  function tourShort(f) { return f.tour ? '見学：' + f.tour.short : '見学：掲載なし'; }
  function kindLabel(f) { return f.kind === '黒糖焼酎' ? '奄美黒糖焼酎' : f.kind; }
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
  function itemOf(f) { return ITEMS.filter(function (it) { return it.id === f.id; })[0]; }
  // さがす画面の［酒蔵］（この蔵のエリア）
  function areaHref(f) { return './#/sake/area/' + f.area; }

  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || 'WEBサイト') : null;
    var others = (f.brands || []).slice(1);

    $('detail-head').innerHTML =
      '<p class="d-kind">' + icon('sake') + '酒蔵・' + esc(kindLabel(f)) + '<span class="d-sep" aria-hidden="true">｜</span><a href="' + areaHref(f) + '">' + esc(TAB[f.area]) + '</a></p>' +
      '<h1 class="detail-name">' + esc(f.name) + '</h1>' +
      (f.kana ? '<p class="detail-kana">' + esc(f.kana) + '</p>' : '') +
      (flagship(f) ? '<p class="d-brand">代表銘柄：<b>' + esc(flagship(f)) + '</b>' + (others.length ? '<small>ほかに ' + esc(others.join('、')) + '</small>' : '') + '</p>' : '') +
      '<p class="d-hours">' + icon('clock') + '<span>' + esc(tourShort(f)) + '</span></p>' +
      '<div class="d-acts">' +
        (f.tel ? '<a class="rc-btn rc-tel" href="' + esc(telHref(f.tel)) + '">' + icon('tel') + '電話する<span class="d-telno">' + esc(f.tel) + '</span></a>' : '') +
        (FAV ? FAV.big('sake', f.id) : '') +
      '</div>' +
      '<ul class="detail-facts">' +
        '<li class="d-addr">' + icon('pin') + '<span class="d-addr-t">' + esc(addrText(f)) + '</span>' + '<a class="rc-btn rc-route d-route" href="' + esc(CARD.routeUrl(itemOf(f))) + '" target="_blank" rel="noopener">' + icon('nav') + 'ルート</a>' + '</li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
      '</ul>' +
      '<p class="detail-lead">' + esc(a.label) + (f.kind === '黒糖焼酎' ? 'で奄美黒糖焼酎を造っている蔵元です。' : 'で、黒糖焼酎をもとに' + esc(f.kind) + 'を造っている蔵元です。') + '見学や直売所の受付時間は変わることがあります。お出かけ前に、蔵元へ直接ご確認ください。</p>';

    $('info-grid').innerHTML =
      infoRow('所在地', '<div class="addr-route"><span>' + esc(addrText(f)) + '</span>' + '<a class="rc-btn rc-route d-route" href="' + esc(CARD.routeUrl(itemOf(f))) + '" target="_blank" rel="noopener">' + icon('nav') + 'ルート</a>' + '</div>') +
      infoRow('電話番号', f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a>' : '掲載なし') +
      infoRow('代表銘柄', flagship(f) ? esc(flagship(f)) : '掲載なし') +
      infoRow('主な銘柄', others.length ? esc(others.join('、')) : '—') +
      infoRow('見学', tourText(f)) +
      infoRow('直売所', f.shop ? esc(f.shop.text) : '掲載なし') +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : '掲載なし') +
      infoRow('エリア', '<a href="' + areaHref(f) + '">' + esc(a.label) + '</a><small>このエリアの酒蔵をさがす画面で見る</small>') +
      infoRow('地図', '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く</a><small>' + esc(pinNote(f)) + '</small>');

    var near = CARD.nearest(ITEMS, f, 6);
    $('nearby').innerHTML = CARD.nearCards(ITEMS, f, 6);

    $('detail-map-note').textContent = f.geoLevel === 'block'
      ? 'ピンは住所の番地付近です（目安）。小さな点はほかの酒蔵です。'
      : f.geoLevel === 'town'
        ? 'ピンは町の中心あたりで、蔵の正確な場所は分かっていません。「Googleマップで開く」でご確認ください。'
        : 'ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで開く」でご確認ください。';

    return near.map(function (x) { return { f: BY_ID.get(x.it.id) }; });
  }

  /* ---------- 一覧にもどる ---------- */
  // さがす画面から開いたときは、前の条件の一覧へ。そうでなければ［酒蔵］の一覧へ
  function setBack() {
    var b = $('back-link'), fromSearch = NAV && NAV.fromSearch();
    b.setAttribute('href', fromSearch ? NAV.searchHref('#/sake') : './#/sake');
    if (fromSearch) b.setAttribute('data-search', 'back'); else b.removeAttribute('data-search');
  }

  /* ---------- router ---------- */
  function goDetail(f) {
    $('view-detail').hidden = false;
    setBack();
    document.title = f.name + '｜奄美大島の酒蔵';
    var near = renderDetail(f);
    renderDetailPhoto(f);
    window.scrollTo(0, 0);
    showDetailMap(f, near);
  }
  // 詳細のアドレスでなければ、さがす画面の［酒蔵］へ（前のアドレス sake.html・sake.html#/area/〇〇 も）
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/sake\/([a-z]+-\d+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    m = h.match(/^\/area\/([a-z]+)\/?$/);
    location.replace('./#/sake' + (m && AREA[m[1]] ? '/area/' + m[1] : ''));
  }
  window.addEventListener('hashchange', route);
  route();
})();
