/* 奄美大島 お店の詳細ページ（一覧はトップのさがす画面の［食べる］タブ） */
(function () {
  'use strict';
  var I18N = window.I18N || { lang: 'ja', T: function (s) { return s; }, has: function () { return false; }, orig: function () { return ''; }, date: function (s) { return s; }, price: function (s) { return s; }, ja: '' };
  var T = I18N.T;

  var D = window.EAT_DATA;
  var AREAS = D.areas;
  var FAC = D.facilities;
  var PHOTOS = window.EAT_PHOTOS || {};
  var AREA = {};
  AREAS.forEach(function (a) { AREA[a.key] = a; });
  var GENRE = {};
  D.genres.forEach(function (g, i) { GENRE[g.key] = { label: g.label, order: i }; });
  var BY_ID = new Map(FAC.map(function (f) { return [f.id, f]; }));

  var TAB = { naze: T('奄美市（名瀬）'), sumiyou: T('奄美市（住用）'), kasari: T('奄美市（笠利）'), tatsugo: T('龍郷町'), yamato: T('大和村'), uken: T('宇検村'), setouchi: T('瀬戸内町（本島）'), rito: T('加計呂麻島') };
  var LINK_LABEL = { official: T('公式サイト'), instagram: 'Instagram', facebook: 'Facebook', x: T('X（旧Twitter）'), sw: T('奄美せとうち観光協会 紹介ページ'), ym: T('まるごと大和村 紹介ページ'),
    kk: T('かごしまの旅 紹介ページ'), michi: T('九州の道の駅 紹介ページ'),
    tabelog: T('食べログ 掲載ページ'), hotpepper: T('ホットペッパーグルメ 掲載ページ'), retty: T('Retty 掲載ページ'), gnavi: T('ぐるなび 掲載ページ'),
    wagyu: T('鹿児島県 和牛日本一鹿児島応援店 紹介ページ'), nazemachi: T('奄美なぜまち商店街 店舗ページ'), blog: T('公式ブログ'),
    city: T('奄美市 紹介ページ'), tatsugo: T('龍郷町 紹介ページ'), uken: T('宇検村 紹介ページ'), hotel: T('ホテルの紹介ページ'), facility: T('入っている施設の案内ページ') };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">' + T('地理院タイル') + '</a>';
  var CARD = window.AmamiCard, NAV = window.AmamiNav;
  var ITEMS = CARD.build.eat(); // 「近くのお店」のカード用（さがす画面と同じ形）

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
  function genreLabel(f) { return GENRE[f.genre] ? T(GENRE[f.genre].label) : ''; }

  /* ---------- photos ---------- */
  // 写真がなく、WEB欄（または sns 欄）がお店のInstagram・Facebookのページのお店は、公式の埋め込みでお店のページを出す（cards.js）
  function snsOf(f) {
    if (f.noEmbed) return null; // 運営会社が転載を断っているお店などは埋め込まない（Mihoさん確認済み）
    return CARD.snsOf(f.sns) || CARD.snsOf(f.url);
  }
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/eat-[a-z]+-\d+\.jpg$/.test(p.src)) ? p : null; }
  function renderDetailPhoto(f) {
    var fig = $('detail-photo'), p = photoOf(f), sns = !p && snsOf(f);
    if (sns) { CARD.showSns(fig, f.name, sns, 'eat'); return; }
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img' + (p.fit === 'contain' ? ' ph-fit' : '') + '" src="' + esc(p.src) + '" alt="' + T('{name}の写真', { name: esc(T(f.name)) }) + '" decoding="async">' +
      '<figcaption>' + T('写真：{c}より', { c: (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit ? T(p.credit) : T('{name} 公式サイト', { name: T(f.name) })) + '</a>' : esc(T(p.credit || ''))) +
      (p.license ? T('（{x}）', { x: safeUrl(p.licenseUrl) ? '<a href="' + esc(p.licenseUrl) + '" target="_blank" rel="noopener">' + esc(T(p.license)) + '</a>' : esc(T(p.license)) }) : '') }) + (p.note ? '<br>' + esc(T(p.note)) : '') + '</figcaption>';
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
    el.innerHTML = '<p class="map-fallback">' + T('地図を読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。') + '</p>';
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
      L.marker([n.f.lat, n.f.lng], { icon: dot, title: T(n.f.name), alt: T(n.f.name) })
        .bindTooltip(esc(T(n.f.name)), { direction: 'top', offset: [0, -6] })
        .on('click', function () { location.hash = '#/eat/' + n.f.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    detailMain = L.marker([f.lat, f.lng], { icon: mainPin(), title: T(f.name), alt: T(f.name), zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(T(f.name)) + '</div><a class="pop-link" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + T('Googleマップで開く') + ' ›</a>')
      .addTo(detailMap);
    detailMap.setView([f.lat, f.lng], f.geoLevel === 'block' ? 16 : f.geoLevel === 'town' ? 12 : 14);
  }

  /* ---------- detail view ---------- */
  function infoRow(label, html) { return '<div class="info-row"><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }
  function pinNote(f) {
    if (f.geoLevel === 'block') return T('ピン位置：住所の番地付近（目安）');
    if (f.geoLevel === 'town') return T('ピン位置：町の中心あたり（お店の場所は未確認）');
    return T('ピン位置：集落の中心あたり（目安）');
  }
  function itemOf(f) { return ITEMS.filter(function (it) { return it.id === f.id; })[0]; }
  // さがす画面の［食べる］（このお店のエリア）
  function areaHref(f) { return './#/eat/area/' + f.area; }

  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || T('WEBサイト')) : null;
    var g = genreLabel(f);

    $('detail-head').innerHTML =
      '<p class="d-kind">' + icon('food') + T('食べる') + (g ? T('・') + esc(g) : '') + '<span class="d-sep" aria-hidden="true">｜</span><a href="' + areaHref(f) + '">' + esc(TAB[f.area]) + '</a></p>' +
      '<h1 class="detail-name">' + esc(T(f.name)) + '</h1>' +
      (I18N.orig(f.name) ? '<p class="detail-ja" lang="ja">' + esc(I18N.orig(f.name)) + '</p>' : '') +
      '<p class="d-hours">' + icon('clock') + '<span>' + (f.hours ? esc(T(f.hours)) + (f.asOf ? '<small>' + T('（{d}時点）', { d: esc(I18N.date(f.asOf)) }) + '</small>' : '') : T('営業時間はお店にご確認ください')) +
        (f.holiday ? '<br>' + T('{label}：{value}', { label: '<b>' + T('定休日') + '</b>', value: esc(T(f.holiday)) }) : '') + '</span></p>' +
      '<div class="d-acts">' +
        (f.tel ? '<a class="rc-btn rc-tel" href="' + esc(telHref(f.tel)) + '">' + icon('tel') + T('電話する') + '<span class="d-telno">' + esc(T(f.tel)) + '</span></a>' : '') +
        (FAV ? FAV.big('eat', f.id) : '') +
        (window.AmamiShare ? AmamiShare.btn(T(f.name)) : '') +
      '</div>' +
      '<ul class="detail-facts">' +
        '<li class="d-addr">' + icon('pin') + '<span class="d-addr-t"' + I18N.ja + '>' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a></li>'
          : '<li>' + icon('web') + '<span>' + T('WEBサイト：掲載なし') + '</span></li>') +
        CARD.snsFact(CARD.snsExtra(f)) +
      '</ul>' +
      '<p class="detail-lead">' + T('{area}の{genre}のお店です。営業時間・定休日は変わることがあります。お出かけ前に、お店へ直接ご確認ください。', { area: esc(T(a.label)), genre: esc(g) }) + '</p>';

    $('info-grid').innerHTML =
      infoRow(T('住所'), '<div class="addr-route"><span' + I18N.ja + '>' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</div>') +
      infoRow(I18N.TC('row', '電話'), f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(T(f.tel)) + '</a>' : T('掲載なし')) +
      infoRow(T('営業時間'), f.hours ? esc(T(f.hours)) + (f.asOf ? '<small>' + T('{d}時点の情報です', { d: esc(I18N.date(f.asOf)) }) +
        (f.hoursSrc && safeUrl(f.hoursSrc.url) ? T('（出典：{s}）', { s: '<a href="' + esc(f.hoursSrc.url) + '" target="_blank" rel="noopener">' + esc(T(f.hoursSrc.name)) + '</a>' }) : '') + '</small>' : '') : T('掲載なし')) +
      infoRow(T('定休日'), f.holiday ? esc(T(f.holiday)) : T('掲載なし')) +
      infoRow(T('ジャンル'), esc(g)) +
      (f.price ? infoRow(T('料金'), esc(I18N.price(T(f.price))) + '<small>' + T('観光サイト掲載時点の料金です') + '</small>') : '') +
      infoRow(T('WEB'), url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : T('掲載なし')) +
      CARD.snsInfo(CARD.snsExtra(f), infoRow) +
      infoRow(T('エリア'), '<a href="' + areaHref(f) + '">' + esc(T(a.label)) + '</a><small>' + T('このエリアのお店をさがす画面で見る') + '</small>') +
      infoRow(T('地図'), '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + T('Googleマップで開く') + '</a><small>' + esc(pinNote(f)) + '</small>');

    var near = CARD.nearest(ITEMS, f, 6);
    $('nearby').innerHTML = CARD.nearCards(ITEMS, f, 6);

    $('detail-map-note').textContent = f.geoLevel === 'block'
      ? T('ピンは住所の番地付近です（目安）。小さな点は近くの飲食店です。')
      : f.geoLevel === 'town'
        ? T('ピンは町の中心あたりで、お店の正確な場所は分かっていません。「Googleマップで開く」でご確認ください。')
        : T('ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで開く」でご確認ください。');

    return near.map(function (x) { return { f: BY_ID.get(x.it.id) }; });
  }

  /* ---------- 一覧にもどる ---------- */
  // さがす画面から開いたときは、前の条件の一覧へ。そうでなければ［食べる］の一覧へ
  function setBack() {
    var b = $('back-link'), fromSearch = NAV && NAV.fromSearch();
    b.setAttribute('href', fromSearch ? NAV.searchHref('#/eat') : './#/eat');
    if (fromSearch) b.setAttribute('data-search', 'back'); else b.removeAttribute('data-search');
  }

  /* ---------- router ---------- */
  function goDetail(f) {
    $('view-detail').hidden = false;
    setBack();
    document.title = T('{name}｜奄美大島のお店', { name: T(f.name) });
    var near = renderDetail(f);
    renderDetailPhoto(f);
    window.scrollTo(0, 0);
    showDetailMap(f, near);
  }
  // 詳細のアドレスでなければ、さがす画面の［食べる］へ（前のアドレス eat.html・eat.html#/area/〇〇 も）
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/eat\/([a-z]+-\d+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    m = h.match(/^\/area\/([a-z]+)\/?$/);
    location.replace('./#/eat' + (m && AREA[m[1]] ? '/area/' + m[1] : ''));
  }
  window.addEventListener('hashchange', route);
  route();
})();
