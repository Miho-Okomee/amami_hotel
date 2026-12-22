/* 奄美大島 お店の詳細ページ（一覧はトップのさがす画面の［食べる］タブ） */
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

  var TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '加計呂麻島' };
  var LINK_LABEL = { official: '公式サイト', instagram: 'Instagram', facebook: 'Facebook', x: 'X（旧Twitter）', sw: '奄美せとうち観光協会 紹介ページ', ym: 'まるごと大和村 紹介ページ',
    kk: 'かごしまの旅 紹介ページ', michi: '九州の道の駅 紹介ページ',
    tabelog: '食べログ 掲載ページ', hotpepper: 'ホットペッパーグルメ 掲載ページ', retty: 'Retty 掲載ページ', gnavi: 'ぐるなび 掲載ページ',
    wagyu: '鹿児島県 和牛日本一鹿児島応援店 紹介ページ', nazemachi: '奄美なぜまち商店街 店舗ページ', blog: '公式ブログ',
    city: '奄美市 紹介ページ', tatsugo: '龍郷町 紹介ページ', uken: '宇検村 紹介ページ', hotel: 'ホテルの紹介ページ', facility: '入っている施設の案内ページ' };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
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
  function genreLabel(f) { return GENRE[f.genre] ? GENRE[f.genre].label : ''; }

  /* ---------- photos ---------- */
  // 写真がなく、WEB欄がお店のInstagram・Facebookのページのお店は、Instagram・Facebook公式の「埋め込み」でお店のページを出す。
  // 写真はInstagram・Facebookに置いたままで、このサイトには写さない。読み込むのはこの詳細ページを開いたときだけ
  var SNS_TEXT = {
    igCap: '写真がまだ無いため、お店のInstagramを表示しています（Instagramの埋め込み機能）',
    fbCap: '写真がまだ無いため、お店のFacebookページを表示しています（Facebookの埋め込み機能）',
    igLink: function (h) { return 'お店のInstagram（@' + h + '）を見る'; },
    fbLink: 'お店のFacebookを見る',
    fbTitle: function (n) { return n + 'のFacebookページ'; }
  };
  function snsOf(f) {
    var u = f.url || '', m;
    if (f.noEmbed) return null; // 運営会社が転載を断っているお店などは埋め込まない（Mihoさん確認済み）
    if ((m = /^https:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?$/.exec(u))) return { kind: 'ig', handle: m[1], url: 'https://www.instagram.com/' + m[1] + '/' };
    if ((m = /^https:\/\/(?:www\.)?facebook\.com\/([A-Za-z0-9.\-]{1,80})\/?$/.exec(u))) return { kind: 'fb', url: 'https://www.facebook.com/' + m[1] + '/' };
    return null;
  }
  function snsLink(url, label) {
    return '<a class="sns-link" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + '<span>' + esc(label) + '</span></a>';
  }
  var igScript = null;
  function processIg() {
    if (window.instgrm && window.instgrm.Embeds) { window.instgrm.Embeds.process(); return; }
    if (igScript) return;
    igScript = document.createElement('script'); igScript.async = true; igScript.src = 'https://www.instagram.com/embed.js';
    igScript.onload = function () { if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process(); };
    document.body.appendChild(igScript);
  }
  function showSns(fig, f, sns) {
    fig.hidden = false;
    if (sns.kind === 'ig') {
      fig.innerHTML = '<div class="sns-embed"><blockquote class="instagram-media" data-instgrm-permalink="' + esc(sns.url) + '?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14">' +
        snsLink(sns.url, SNS_TEXT.igLink(sns.handle)) + '</blockquote></div>' +
        '<figcaption>' + esc(SNS_TEXT.igCap) + '</figcaption>';
      processIg();
      return;
    }
    var w = Math.max(180, Math.min(500, Math.round(fig.getBoundingClientRect().width) || 340));
    var src = 'https://www.facebook.com/plugins/page.php?href=' + encodeURIComponent(sns.url) +
      '&tabs=timeline&width=' + w + '&height=500&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false';
    fig.innerHTML = '<div class="sns-embed"><iframe class="sns-fb" src="' + esc(src) + '" width="' + w + '" height="500" scrolling="no" frameborder="0" allow="encrypted-media" loading="lazy" title="' + esc(SNS_TEXT.fbTitle(f.name)) + '"></iframe></div>' +
      '<div class="sns-foot">' + snsLink(sns.url, SNS_TEXT.fbLink) + '</div>' +
      '<figcaption>' + esc(SNS_TEXT.fbCap) + '</figcaption>';
  }
  function photoOf(f) { var p = PHOTOS[f.id]; return p && (safeUrl(p.src) || /^assets\/photos\/eat-[a-z]+-\d+\.jpg$/.test(p.src)) ? p : null; }
  function renderDetailPhoto(f) {
    var fig = $('detail-photo'), p = photoOf(f), sns = !p && snsOf(f);
    if (sns) { showSns(fig, f, sns); return; }
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img' + (p.fit === 'contain' ? ' ph-fit' : '') + '" src="' + esc(p.src) + '" alt="' + esc(f.name) + 'の写真" decoding="async">' +
      '<figcaption>写真：' + (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit || f.name + ' 公式サイト') + '</a>' : esc(p.credit || '')) +
      (p.license ? '（' + (safeUrl(p.licenseUrl) ? '<a href="' + esc(p.licenseUrl) + '" target="_blank" rel="noopener">' + esc(p.license) + '</a>' : esc(p.license)) + '）' : '') + 'より' + (p.note ? '<br>' + esc(p.note) : '') + '</figcaption>';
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
  function itemOf(f) { return ITEMS.filter(function (it) { return it.id === f.id; })[0]; }
  // さがす画面の［食べる］（このお店のエリア）
  function areaHref(f) { return './#/eat/area/' + f.area; }

  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || 'WEBサイト') : null;
    var g = genreLabel(f);

    $('detail-head').innerHTML =
      '<p class="d-kind">' + icon('food') + '食べる' + (g ? '・' + esc(g) : '') + '<span class="d-sep" aria-hidden="true">｜</span><a href="' + areaHref(f) + '">' + esc(TAB[f.area]) + '</a></p>' +
      '<h1 class="detail-name">' + esc(f.name) + '</h1>' +
      '<p class="d-hours">' + icon('clock') + '<span>' + (f.hours ? esc(f.hours) + (f.asOf ? '<small>（' + esc(f.asOf) + '時点）</small>' : '') : '営業時間はお店にご確認ください') +
        (f.holiday ? '<br><b>定休日</b>：' + esc(f.holiday) : '') + '</span></p>' +
      '<div class="d-acts">' +
        (f.tel ? '<a class="rc-btn rc-tel" href="' + esc(telHref(f.tel)) + '">' + icon('tel') + '電話する<span class="d-telno">' + esc(f.tel) + '</span></a>' : '') +
        (FAV ? FAV.big('eat', f.id) : '') +
      '</div>' +
      '<ul class="detail-facts">' +
        '<li class="d-addr">' + icon('pin') + '<span class="d-addr-t">' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
      '</ul>' +
      '<p class="detail-lead">' + esc(a.label) + 'の' + esc(g) + 'のお店です。営業時間・定休日は変わることがあります。お出かけ前に、お店へ直接ご確認ください。</p>';

    $('info-grid').innerHTML =
      infoRow('所在地', '<div class="addr-route"><span>' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</div>') +
      infoRow('電話番号', f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a>' : '掲載なし') +
      infoRow('営業時間', f.hours ? esc(f.hours) + (f.asOf ? '<small>' + esc(f.asOf) + '時点の情報です' +
        (f.hoursSrc && safeUrl(f.hoursSrc.url) ? '（出典：<a href="' + esc(f.hoursSrc.url) + '" target="_blank" rel="noopener">' + esc(f.hoursSrc.name) + '</a>）' : '') + '</small>' : '') : '掲載なし') +
      infoRow('定休日', f.holiday ? esc(f.holiday) : '掲載なし') +
      infoRow('ジャンル', esc(g)) +
      (f.price ? infoRow('料金の目安', esc(f.price) + '<small>観光サイト掲載時点の料金です</small>') : '') +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : '掲載なし') +
      infoRow('エリア', '<a href="' + areaHref(f) + '">' + esc(a.label) + '</a><small>このエリアのお店をさがす画面で見る</small>') +
      infoRow('地図', '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く</a><small>' + esc(pinNote(f)) + '</small>');

    var near = CARD.nearest(ITEMS, f, 6);
    $('nearby').innerHTML = CARD.nearCards(ITEMS, f, 6);

    $('detail-map-note').textContent = f.geoLevel === 'block'
      ? 'ピンは住所の番地付近です（目安）。小さな点は近くの飲食店です。'
      : f.geoLevel === 'town'
        ? 'ピンは町の中心あたりで、お店の正確な場所は分かっていません。「Googleマップで開く」でご確認ください。'
        : 'ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで開く」でご確認ください。';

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
    document.title = f.name + '｜奄美大島のお店';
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
