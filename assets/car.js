/* 奄美大島 レンタカーのお店の詳細ページ（一覧はトップのさがす画面の［レンタカー］タブ） */
(function () {
  'use strict';
  var I18N = window.I18N || { lang: 'ja', T: function (s) { return s; }, has: function () { return false; }, orig: function () { return ''; }, date: function (s) { return s; }, price: function (s) { return s; }, ja: '' };
  var T = I18N.T;

  var D = window.CAR_DATA;
  var SHOPS = D.shops;
  var PHOTOS = window.CAR_PHOTOS || {};
  var BY_ID = new Map(SHOPS.map(function (f) { return [f.id, f]; }));
  var CARD = window.AmamiCard, NAV = window.AmamiNav;
  var TAB = CARD.CAR_TAB;
  var ITEMS = CARD.build.car(); // 「近くのレンタカーのお店」のカード用（さがす画面と同じ形）
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">' + T('地理院タイル') + '</a>';
  var FAV = window.AmamiFav || null;

  // 言葉（ほかの言語にするときはここを訳す。window.AMAMI_TEXT.car で上書きできる）
  var TEXT = Object.assign({
    site: T('奄美大島のレンタカー'), kindHead: T('レンタカー'), tel: T('電話する'), route: T('ルート'),
    hoursNone: T('営業時間はお店へ'), none: T('掲載なし'),
    pickupYes: T('あり'), pickupNo: T('なし（お店で受け取り）'), pickupUnknown: T('お店に確認'),
    rows: { addr: T('所在地'), tel: T('電話番号'), hours: T('営業時間'), holiday: T('定休日'), pickup: T('空港送迎'), note: T('知っておきたいこと'), kind: T('貸し出し'), company: T('会社'), web: T('WEB'), src: T('情報の出どころ'), area: T('エリア'), map: T('地図') },
    web: T('公式サイト'), areaLink: T('このエリアのレンタカーをさがす画面で見る'), gmaps: T('Googleマップで開く'),
    lead: function (f, area) {
      return f.pickup === true
        ? T('{area}のレンタカーのお店です。奄美空港への送迎があります。料金・空き状況・受け取りの場所は、予約の前にお店へ直接ご確認ください。', { area: area })
        : T('{area}のレンタカーのお店です。料金・空き状況・受け取りの場所は、予約の前にお店へ直接ご確認ください。', { area: area });
    },
    asOf: function (d) { return T('{d}に確認した情報です', { d: d }); },
    pinBlock: T('ピン位置：住所の番地付近（目安）'), pinOther: T('ピン位置：集落の中心あたり（目安）'),
    noteBlock: T('ピンは住所の番地付近です（目安）。小さな点はほかのレンタカーのお店です。'),
    noteOther: T('ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで開く」でご確認ください。'),
    mapFail: T('地図を読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。')
  }, (window.AMAMI_TEXT || {}).car || {});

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
  function addrText(f) { return f.fullAddr + (f.addrNote ? '（' + f.addrNote + '）' : ''); }
  function itemOf(f) { return ITEMS.filter(function (it) { return it.id === f.id; })[0]; }
  function areaHref(f) { return './#/car/area/' + f.area; }
  function infoRow(label, html) { return '<div class="info-row"><dt>' + esc(label) + '</dt><dd>' + html + '</dd></div>'; }
  function pickupText(f) {
    var t = f.pickup === true ? TEXT.pickupYes : f.pickup === false ? TEXT.pickupNo : TEXT.pickupUnknown;
    return esc(t) + (f.pickupNote ? '<small>' + esc(T(f.pickupNote)) + '</small>' : '');
  }

  /* ---------- photos ---------- */
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/car-[a-z0-9-]+\.(jpg|png)$/.test(p.src)) ? p : null; }
  function renderDetailPhoto(f) {
    // 写真が無いときは、お店のInstagram・Facebookを埋め込む（食べる・泊まると同じ）
    var fig = $('detail-photo'), p = photoOf(f), sns = !p && (CARD.snsOf(f.sns) || CARD.snsOf(f.url));
    if (sns) { CARD.showSns(fig, f.name, sns, 'car'); return; }
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + esc(T('{name}の写真', { name: T(f.name) })) + '" decoding="async">' +
      '<figcaption>' + T('写真：{c}より', { c: page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(T(p.credit || f.name)) + '</a>' : esc(T(p.credit || '')) }) + '</figcaption>';
    fig.hidden = false;
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('ph-img') && t.closest('#detail-photo')) t.closest('#detail-photo').hidden = true;
  }, true);

  /* ---------- map ---------- */
  var hasLeaflet = typeof window.L !== 'undefined';
  var detailMap = null, detailMain = null, detailNear = null;
  function showDetailMap(f, near) {
    var el = $('detail-map');
    if (!hasLeaflet) { el.innerHTML = '<p class="map-fallback">' + esc(TEXT.mapFail) + '</p>'; return; }
    if (!detailMap) {
      detailMap = L.map(el, { scrollWheelZoom: false });
      L.tileLayer(TILE_URL, { maxZoom: 18, attribution: TILE_ATTR }).addTo(detailMap);
      detailMap.on('click focus', function () { detailMap.scrollWheelZoom.enable(); });
      detailMap.on('mouseout blur', function () { detailMap.scrollWheelZoom.disable(); });
      detailNear = L.layerGroup().addTo(detailMap);
    }
    detailMap.invalidateSize();
    detailNear.clearLayers();
    var dot = L.divIcon({ className: 'pin-icon', html: '<span class="dot-pin"></span>', iconSize: [12, 12], iconAnchor: [6, 6] });
    near.forEach(function (n) {
      L.marker([n.lat, n.lng], { icon: dot, title: n.name, alt: n.name })
        .bindTooltip(esc(n.name), { direction: 'top', offset: [0, -6] })
        .on('click', function () { location.hash = '#/car/' + n.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    var pin = L.divIcon({ className: 'pin-icon', html: '<span class="pin main"></span>', iconSize: [32, 32], iconAnchor: [16, 38], popupAnchor: [0, -34] });
    detailMain = L.marker([f.lat, f.lng], { icon: pin, title: T(f.name), alt: T(f.name), zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(T(f.name)) + '</div><a class="pop-link" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + esc(TEXT.gmaps) + ' ›</a>')
      .addTo(detailMap);
    detailMap.setView([f.lat, f.lng], f.geoLevel === 'block' ? 16 : 14);
  }

  /* ---------- detail ---------- */
  function renderDetail(f) {
    var url = safeUrl(f.url), src = safeUrl(f.srcPage);
    $('detail-head').innerHTML =
      '<p class="d-kind">' + icon('car') + esc(CARD.carKind(f)) + '<span class="d-sep" aria-hidden="true">｜</span><a href="' + areaHref(f) + '">' + esc(TAB[f.area]) + '</a></p>' +
      '<h1 class="detail-name">' + esc(T(f.name)) + '</h1>' +
      (I18N.orig(f.name) ? '<p class="detail-ja" lang="ja">' + esc(I18N.orig(f.name)) + '</p>' : '') +
      (f.company && f.company !== f.name ? '<p class="detail-kana">' + esc(T(f.company)) + '</p>' : '') +
      '<p class="d-hours">' + icon('clock') + '<span>' + esc(f.hours ? T(f.hours) : TEXT.hoursNone) + (f.holiday ? T('（{x}）', { x: esc(T('{label}：{value}', { label: TEXT.rows.holiday, value: T(f.holiday) })) }) : '') + '</span></p>' +
      (f.pickup === true ? '<p class="d-hours">' + icon('plane') + '<span>' + esc(T('{label}：{value}', { label: TEXT.rows.pickup, value: TEXT.pickupYes })) + (f.pickupNote ? T('（{x}）', { x: esc(T(f.pickupNote)) }) : '') + '</span></p>' : '') +
      '<div class="d-acts">' +
        (f.tel ? '<a class="rc-btn rc-tel" href="' + esc(CARD.telHref(f.tel)) + '">' + icon('tel') + esc(TEXT.tel) + '<span class="d-telno">' + esc(T(f.tel)) + '</span></a>' : '') +
        (FAV ? FAV.big('car', f.id) : '') +
        (window.AmamiShare ? AmamiShare.btn(T(f.name)) : '') +
      '</div>' +
      '<ul class="detail-facts">' +
        '<li class="d-addr">' + icon('pin') + '<span class="d-addr-t"' + I18N.ja + '>' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</li>' +
        (url ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(TEXT.web) + '</a></li>' : '') +
        CARD.snsFact(CARD.snsExtra(f)) +
      '</ul>' +
      '<p class="detail-lead">' + esc(TEXT.lead(f, TAB[f.area])) + '</p>';

    $('info-grid').innerHTML =
      infoRow(TEXT.rows.addr, '<div class="addr-route"><span' + I18N.ja + '>' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</div>') +
      infoRow(TEXT.rows.tel, f.tel ? '<a href="' + esc(CARD.telHref(f.tel)) + '">' + esc(T(f.tel)) + '</a>' : esc(TEXT.none)) +
      infoRow(TEXT.rows.hours, esc(f.hours ? T(f.hours) : TEXT.hoursNone)) +
      infoRow(TEXT.rows.holiday, esc(f.holiday ? T(f.holiday) : TEXT.none)) +
      infoRow(TEXT.rows.pickup, pickupText(f)) +
      (f.note ? infoRow(TEXT.rows.note, esc(T(f.note))) : '') +
      infoRow(TEXT.rows.kind, esc(CARD.carKind(f))) +
      (f.company && f.company !== f.name ? infoRow(TEXT.rows.company, esc(T(f.company))) : '') +
      infoRow(TEXT.rows.web, url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(TEXT.web) + '</a><small>' + esc(shortUrl(url)) + '</small>' : esc(TEXT.none)) +
      CARD.snsInfo(CARD.snsExtra(f), infoRow) +
      infoRow(TEXT.rows.src, (src ? '<a href="' + esc(src) + '" target="_blank" rel="noopener">' + esc(f.srcName ? T(f.srcName) : shortUrl(src)) + '</a>' : esc(f.srcName ? T(f.srcName) : TEXT.none)) + (f.asOf ? '<small>' + esc(TEXT.asOf(I18N.date(f.asOf))) + '</small>' : '')) +
      infoRow(TEXT.rows.area, '<a href="' + areaHref(f) + '">' + esc(TAB[f.area]) + '</a><small>' + esc(TEXT.areaLink) + '</small>') +
      infoRow(TEXT.rows.map, '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + esc(TEXT.gmaps) + '</a><small>' + esc(f.geoLevel === 'block' ? TEXT.pinBlock : TEXT.pinOther) + '</small>');

    $('nearby').innerHTML = CARD.nearCards(ITEMS, f, 6);
    $('detail-map-note').textContent = f.geoLevel === 'block' ? TEXT.noteBlock : TEXT.noteOther;
    return CARD.nearest(ITEMS, f, 6).map(function (x) { return x.it; });
  }

  /* ---------- 一覧にもどる ---------- */
  function setBack() {
    var b = $('back-link'), fromSearch = NAV && NAV.fromSearch();
    b.setAttribute('href', fromSearch ? NAV.searchHref('#/car') : './#/car');
    if (fromSearch) b.setAttribute('data-search', 'back'); else b.removeAttribute('data-search');
  }

  /* ---------- router ---------- */
  function goDetail(f) {
    $('view-detail').hidden = false;
    setBack();
    document.title = T('{name}｜{site}', { name: T(f.name), site: TEXT.site });
    var near = renderDetail(f);
    renderDetailPhoto(f);
    window.scrollTo(0, 0);
    showDetailMap(f, near);
  }
  // 詳細のアドレスでなければ、さがす画面の［レンタカー］へ
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/car\/([a-z0-9-]+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    location.replace('./#/car');
  }
  window.addEventListener('hashchange', route);
  route();
})();
