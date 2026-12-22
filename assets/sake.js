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
        '<li class="d-addr">' + icon('pin') + '<span class="d-addr-t">' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
      '</ul>' +
      '<p class="detail-lead">' + esc(a.label) + (f.kind === '黒糖焼酎' ? 'で奄美黒糖焼酎を造っている蔵元です。' : 'で、黒糖焼酎をもとに' + esc(f.kind) + 'を造っている蔵元です。') + '見学や直売所の受付時間は変わることがあります。お出かけ前に、蔵元へ直接ご確認ください。</p>';

    $('info-grid').innerHTML =
      infoRow('所在地', '<div class="addr-route"><span>' + esc(addrText(f)) + '</span>' + CARD.addrBtns(itemOf(f)) + '</div>') +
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

  /* ---------- 酒蔵の紹介・代表銘柄（詳細を開いたときだけ読み込む） ---------- */
  // 画面の言葉はここに集める。ほかの言語にするときは window.AMAMI_TEXT.sake で差し替える
  var TEXT = {
    about: '酒蔵のこと', founded: '創業', foundedVal: '{year}年（{era}）', craft: '酒造りのこだわり',
    products: '代表銘柄', more: 'くわしく見る', en: '英語表記',
    abv: 'アルコール度数', abvVal: '{n}度', distill: '蒸留方法', ingredients: '原材料', sizes: '容量', since: '発売', sinceVal: '{year}年',
    distillOf: { vacuum: '減圧蒸留', atmospheric: '常圧蒸留' },
    ingredientOf: { kokuto: '黒糖', ricekoji: '米こうじ' },
    packOf: { carton: '紙パック' },
    listSep: '、', sizeSep: '／',
    official: '公式サイトの商品ページ', sources: '出典：', checked: '（{date}に公式サイトで確認）',
    photo: '写真：', photoFrom: 'より', bottleAlt: '{name}のボトル', backTo: '{name}にもどる',
    brewery: 'この銘柄の酒蔵', age: 'お酒は20歳になってから。飲酒運転は法律で禁止されています。'
  };
  var LANG = 'ja';
  (function () { var o = (window.AMAMI_TEXT || {}).sake; if (o) Object.keys(o).forEach(function (k) { TEXT[k] = o[k]; }); })();
  function tx(k, v) { return String(TEXT[k] == null ? k : TEXT[k]).replace(/\{(\w+)\}/g, function (m, n) { return v && v[n] != null ? v[n] : ''; }); }
  function loc(o) { return o == null ? '' : typeof o === 'string' ? o : (o[LANG] || o.ja || ''); }
  function fmtDate(iso) {
    var d = new Date(iso + 'T00:00:00');
    try { return new Intl.DateTimeFormat(LANG, { year: 'numeric', month: 'long', day: 'numeric' }).format(d); } catch (e) { return iso; }
  }
  var VER = ((document.querySelector('script[src*="assets/sake.js"]') || {}).src || '').replace(/^.*[?&]v=([\w-]+).*$/, '$1') || '';
  var guideCache = {};
  function loadGuide(f) {
    if (!f.guide) return Promise.resolve(null);
    if (!guideCache[f.id]) {
      guideCache[f.id] = fetch('assets/sake-guide/' + f.id + '.json' + (VER ? '?v=' + VER : ''))
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; });
    }
    return guideCache[f.id];
  }
  // chk：確認した日の書き方を変えるとき（ほかの島の蔵は「（○年○月○日時点）」）
  function srcLine(list, checked, chk) {
    var links = (list || []).map(function (s) { var u = safeUrl(s.url); return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(loc(s.title)) + '</a>' : ''; }).filter(Boolean);
    if (!links.length) return '';
    return '<p class="sg-src">' + esc(tx('sources')) + links.join(esc(tx('listSep'))) + (checked ? esc(chk ? chk(fmtDate(checked)) : tx('checked', { date: fmtDate(checked) })) : '') + '</p>';
  }
  function prodHref(f, p) { return '#/sake/' + f.id + '/' + p.id; }
  function specChips(p) {
    var a = [];
    if (p.abv != null) a.push(tx('abvVal', { n: p.abv }));
    if (p.distill && TEXT.distillOf[p.distill]) a.push(TEXT.distillOf[p.distill]);
    return a.length ? '<span class="sg-chips">' + a.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span>' : '';
  }
  function subName(p) {
    var parts = [];
    if (p.kana && p.kana !== loc(p.name)) parts.push(p.kana);
    if (p.en) parts.push(p.en);
    return parts.join('｜');
  }
  function bottleImg(p, eager) {
    var ph = p.photo, src = ph && (safeUrl(ph.src) || /^assets\/photos\/sake-p-[a-z0-9-]+\.webp$/.test(ph.src) ? ph.src : null);
    if (!src) return '';
    return '<img src="' + esc(src) + '" width="' + (+ph.w || '') + '" height="' + (+ph.h || '') + '" alt="' + esc(tx('bottleAlt', { name: loc(p.name) })) + '"' +
      (eager ? '' : ' loading="lazy"') + ' decoding="async">';
  }
  // 銘柄のカード（ボトルの写真・名前・度数と蒸留・ひとこと）。本島の蔵とほかの島の蔵で同じ形
  function pcard(href, p) {
    var sub = subName(p);
    return '<a class="sg-pcard" href="' + href + '">' +
      '<span class="sg-pimg">' + (bottleImg(p, false) || icon('sake', 'icon sg-noimg')) + '</span>' +
      '<span class="sg-pbody">' +
        '<b class="sg-pname">' + esc(loc(p.name)) + '</b>' +
        (sub ? '<small class="sg-psub">' + esc(sub) + '</small>' : '') +
        specChips(p) +
        (loc(p.desc) ? '<span class="sg-pdesc">' + esc(loc(p.desc)) + '</span>' : '') +
        '<span class="sg-pmore">' + esc(tx('more')) + icon('right') + '</span>' +
      '</span></a>';
  }
  function renderGuide(f, g) {
    var about = $('sg-about'), prods = $('sg-products');
    about.hidden = prods.hidden = true; about.innerHTML = prods.innerHTML = '';
    if (!g) return;
    var h = '';
    if (loc(g.intro)) h += '<p class="sg-intro">' + esc(loc(g.intro)) + '</p>';
    if (g.founded && g.founded.year) h += '<dl class="sg-facts"><div><dt>' + esc(tx('founded')) + '</dt><dd>' + esc(g.founded.era ? tx('foundedVal', g.founded) : tx('sinceVal', g.founded)) + '</dd></div></dl>';
    var craft = (g.craft && (g.craft[LANG] || g.craft.ja)) || [];
    if (craft.length) h += '<h3 class="sg-h3">' + esc(tx('craft')) + '</h3><ul class="sg-craft">' + craft.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>';
    if (h) {
      about.innerHTML = '<h2 class="d-h2" id="sg-about-t">' + esc(tx('about')) + '</h2>' + h + srcLine(g.sources, g.checked);
      about.hidden = false;
    }
    var ps = g.products || [];
    if (ps.length) {
      prods.innerHTML = '<h2 class="d-h2" id="sg-products-t">' + esc(tx('products')) + '</h2><div class="sg-plist">' + ps.map(function (p) {
        return pcard(prodHref(f, p), p);
      }).join('') + '</div>';
      prods.hidden = false;
    }
  }
  function specRow(k, v) { return v ? '<div><dt>' + esc(tx(k)) + '</dt><dd>' + esc(v) + '</dd></div>' : ''; }
  function renderProduct(f, g, p) {
    productPage(p, g.checked,
      icon('sake') + esc(kindLabel(f)) + '<span class="d-sep" aria-hidden="true">｜</span><a href="#/sake/' + f.id + '">' + esc(f.name) + '</a>',
      '<div class="r-list near-list">' + CARD.card(itemOf(f), null) + '</div>');
  }
  // kindHtml：名前の上の行（蔵へのリンク）／brewHtml：「この銘柄の酒蔵」の中身
  function productPage(p, checked, kindHtml, brewHtml, chk) {
    var ph = p.photo, page = ph && safeUrl(ph.page), url = safeUrl(p.url);
    var sizes = (p.sizes || []).map(function (z) { return z.ml + 'ml' + (z.pack && TEXT.packOf[z.pack] ? '（' + TEXT.packOf[z.pack] + '）' : ''); }).join(tx('sizeSep'));
    var ingr = (p.ingredients || []).map(function (k) { return TEXT.ingredientOf[k] || k; }).join(tx('listSep'));
    var img = bottleImg(p, true);
    $('sp-page').innerHTML =
      '<div class="sp-top' + (img ? '' : ' sp-noimg') + '">' +
        (img ? '<figure class="sp-photo">' + img + (ph.credit ? '<figcaption>' + esc(tx('photo')) + (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(loc(ph.credit)) + '</a>' : esc(loc(ph.credit))) + esc(tx('photoFrom')) + '</figcaption>' : '') + '</figure>' : '') +
        '<div class="sp-head">' +
          '<p class="d-kind">' + kindHtml + '</p>' +
          '<h1 class="detail-name">' + esc(loc(p.name)) + '</h1>' +
          (p.kana && p.kana !== loc(p.name) ? '<p class="detail-kana">' + esc(p.kana) + '</p>' : '') +
          (p.en ? '<p class="sp-en"><small>' + esc(tx('en')) + '</small><span lang="en">' + esc(p.en) + '</span></p>' : '') +
          specChips(p) +
          (loc(p.desc) ? '<p class="sp-desc">' + esc(loc(p.desc)) + '</p>' : '') +
          '<dl class="sp-spec">' +
            specRow('abv', p.abv != null ? tx('abvVal', { n: p.abv }) : '') +
            specRow('distill', p.distill ? TEXT.distillOf[p.distill] : '') +
            specRow('ingredients', ingr) +
            specRow('sizes', sizes) +
            specRow('since', p.since ? tx('sinceVal', { year: p.since }) : '') +
          '</dl>' +
          (url ? '<a class="rc-btn sp-official" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + esc(tx('official')) + '</a>' : '') +
          srcLine(p.sources, checked, chk) +
          '<p class="sp-age">' + esc(tx('age')) + '</p>' +
        '</div>' +
      '</div>' +
      '<section class="info" aria-labelledby="sp-brew-t"><h2 class="d-h2" id="sp-brew-t">' + esc(tx('brewery')) + '</h2>' +
        brewHtml + '</section>';
  }

  /* ---------- 一覧にもどる ---------- */
  // さがす画面から開いたときは、前の条件の一覧へ。そうでなければ［酒蔵］の一覧へ
  function setBack() {
    var b = $('back-link'), fromSearch = NAV && NAV.fromSearch();
    b.setAttribute('href', fromSearch ? NAV.searchHref('#/sake') : './#/sake');
    if (fromSearch) b.setAttribute('data-search', 'back'); else b.removeAttribute('data-search');
  }

  /* ---------- ほかの島（喜界島・徳之島・沖永良部島・与論島）の蔵と代表銘柄 ---------- */
  // 言葉（ほかの言語にするときは window.AMAMI_TEXT.sakeIslands で差し替える）
  var XT = Object.assign({
    title: 'ほかの島の蔵と代表銘柄', lead: '喜界島・徳之島・沖永良部島・与論島',
    loading: '読み込んでいます…', failed: '読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。',
    kuraN: '{n}蔵', total: '4つの島で{n}蔵', jump: '島をえらぶ',
    brands: '代表銘柄', picks: '代表銘柄{n}選', backIsle: '{name}の蔵にもどる', kind: '黒糖焼酎', since: '創業', town: '所在地', web: '公式サイト',
    bottler: 'びん詰めの会社（蔵の数には入れていません）',
    sharedHead: '原酒を{name}に出している蔵', sharedNote: '自分の名前の銘柄は持たず、合わせた酒が{brands}などの名前で出ています。',
    sources: '出典：', checked: '（{date}時点）', listSep: '、',
    oshima: '奄美大島の蔵は、さがす画面の［酒蔵］で探せます。', oshimaBtn: '奄美大島の酒蔵をさがす',
    back: '酒蔵の一覧にもどる'
  }, (window.AMAMI_TEXT || {}).sakeIslands || {});
  function xt(k, v) { return String(XT[k] == null ? k : XT[k]).replace(/\{(\w+)\}/g, function (m, n) { return v && v[n] != null ? v[n] : ''; }); }
  var islandsData = null;
  function loadIslands() {
    if (!islandsData) {
      islandsData = fetch('assets/sake-islands.json' + (VER ? '?v=' + VER : ''))
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
      islandsData.catch(function () { islandsData = null; });
    }
    return islandsData;
  }
  function xSrc(list) {
    var links = (list || []).map(function (s) { var u = safeUrl(s.url); return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>' : ''; }).filter(Boolean);
    return links.length ? '<p class="sg-src">' + esc(xt('sources')) + links.join(esc(xt('listSep'))) + '</p>' : '';
  }
  function xBrands(list) {
    return list && list.length ? '<div class="sx-brands"><span class="sx-lbl">' + esc(xt('brands')) + '</span><span class="sg-chips">' +
      list.map(function (b) { return '<span>' + esc(b) + '</span>'; }).join('') + '</span></div>' : '';
  }
  function xMeta(k) {
    var a = [];
    if (k.town) a.push(icon('pin') + '<span>' + esc(k.town) + '</span>');
    if (k.since) a.push(icon('clock') + '<span>' + esc(xt('since') + ' ' + k.since) + '</span>');
    return a.length ? '<p class="sx-meta">' + a.map(function (h) { return '<span class="sx-mi">' + h + '</span>'; }).join('') + '</p>' : '';
  }
  function xWeb(k) {
    var u = safeUrl(k.url);
    return u ? '<a class="sx-web" href="' + esc(u) + '" target="_blank" rel="noopener">' + icon('web') + '<span>' + esc(k.urlLabel || xt('web')) + '</span>' + icon('ext', 'icon sx-ext') + '</a>' : '';
  }
  function xProdHref(is, k, p) { return '#/islands/' + is.id + '/' + k.id + '/' + p.id; }
  // 銘柄3選があれば本島の蔵と同じ銘柄カードで、無ければ銘柄の名前だけ並べる（bare：銘柄ページの「この銘柄の酒蔵」用。3選の名前を並べる）
  function xCard(k, badge, is, bare) {
    var ps = !bare && is && k.products && k.products.length ? k.products : null;
    return '<div class="sx-card' + (ps ? ' sx-wide' : '') + '"' + (k.id && !bare ? ' id="kura-' + esc(k.id) + '"' : '') + '>' +
      (badge ? '<p class="sx-badge">' + esc(badge) + '</p>' : '') +
      (bare ? '<p class="sx-name">' : '<h3 class="sx-name">') + esc(k.name) + (bare ? '</p>' : '</h3>') + xMeta(k) +
      (k.fact ? '<p class="sx-fact">' + esc(k.fact) + '</p>' : '') +
      (ps ? '<h4 class="sx-ph">' + esc(xt('picks', { n: ps.length })) + '</h4><div class="sg-plist sx-plist">' + ps.map(function (p) { return pcard(xProdHref(is, k, p), p); }).join('') + '</div>' :
        xBrands(bare && k.products && k.products.length ? k.products.map(function (p) { return loc(p.name); }) : k.brands)) +
      xWeb(k) + xSrc(k.src) + '</div>';
  }
  // 自分の銘柄を持たず、原酒を共同のびん詰め会社に出している蔵は、まとめて短く並べる（同じ銘柄を何度も出さない）
  function sharedExtra(k) {
    var rest = String(k.fact || '').replace(/^原酒を[^。]*。/, '');
    return rest ? '<span class="sx-sf">' + esc(rest) + '</span>' : '';
  }
  function xShared(name, brands, list) {
    if (!list.length) return '';
    return '<div class="sx-shared"><h4 class="sx-sh">' + esc(xt('sharedHead', { name: name })) + '</h4>' +
      '<p class="sx-shn">' + esc(xt('sharedNote', { brands: brands.slice(0, 2).map(function (b) { return '「' + b + '」'; }).join('') })) + '</p>' +
      '<ul class="sx-slist">' + list.map(function (k) {
        return '<li><b>' + esc(k.name) + '</b>' + xMeta(k) + sharedExtra(k) + xSrc(k.src) + '</li>';
      }).join('') + '</ul></div>';
  }
  function renderIslands(d) {
    var page = $('sx-page');
    var count = function (is) { return is.kura.length; };
    var total = d.islands.reduce(function (n, is) { return n + count(is); }, 0);
    var h = '<header class="sx-head"><h1 class="detail-name">' + esc(xt('title')) + '</h1>' +
      '<p class="sx-sub">' + esc(xt('lead')) + '｜' + esc(xt('total', { n: total })) + '</p>' +
      '<p class="sg-intro">' + esc(d.intro) + '</p>' +
      '<nav class="sx-jump" aria-label="' + esc(xt('jump')) + '">' + d.islands.map(function (is) {
        return '<a class="sx-jbtn" href="#/islands/' + esc(is.id) + '" data-jump="' + esc(is.id) + '">' + icon('pin') + '<span>' + esc(is.name) + '</span><small>' + esc(xt('kuraN', { n: count(is) })) + '</small></a>';
      }).join('') + '</nav></header>';
    h += d.islands.map(function (is) {
      var own = is.kura.filter(function (k) { return !k.shared; });
      var sharedTo = function (name) { return is.kura.filter(function (k) { return k.shared === name; }); };
      var body = own.map(function (k) {
        var sh = sharedTo(k.name);
        return xCard(k, null, is) + xShared(k.name, k.brands || [], sh);
      }).join('');
      if (is.bottler) {
        body += xCard(is.bottler, xt('bottler'), is) + xShared(is.bottler.name, is.bottler.brands || [], sharedTo(is.bottler.name));
      }
      return '<section class="info sx-isle" id="isle-' + esc(is.id) + '" aria-labelledby="isle-' + esc(is.id) + '-t">' +
        '<h2 class="d-h2" id="isle-' + esc(is.id) + '-t">' + esc(is.name) + '<small class="sx-kana">' + esc(is.kana) + '</small><span class="sx-n">' + esc(xt('kuraN', { n: count(is) })) + '</span></h2>' +
        '<p class="sx-lead">' + esc(is.lead) + '</p><div class="sx-list">' + body + '</div></section>';
    }).join('');
    h += '<section class="info sx-foot">' + (d.note ? '<p class="sx-note">' + icon('alert') + '<span>' + esc(d.note) + '</span></p>' : '') +
      '<p class="sx-oshima">' + esc(xt('oshima')) + '</p><p><a class="sx-go-btn" href="./#/sake">' + icon('search') + '<span>' + esc(xt('oshimaBtn')) + '</span>' + icon('right', 'icon sx-go-r') + '</a></p>' +
      '<p class="sg-src">' + esc(xt('checked', { date: fmtDate(d.checked) })) + '</p>' +
      '<p class="sx-age">' + esc(tx('age')) + '</p></section>';
    page.innerHTML = h;
  }
  function findKura(d, isle, kid) {
    var is = d.islands.filter(function (x) { return x.id === isle; })[0];
    if (!is) return null;
    var k = is.kura.concat(is.bottler ? [is.bottler] : []).filter(function (x) { return x.id === kid; })[0];
    return k ? { is: is, k: k } : null;
  }
  function goIslandProduct(isle, kid, pid) {
    current = 'islands/' + isle + '/' + kid + '/' + pid;
    var key = current;
    loadIslands().then(function (d) {
      if (current !== key) return;
      var hit = findKura(d, isle, kid), p = hit && (hit.k.products || []).filter(function (x) { return x.id === pid; })[0];
      if (!p) { location.replace('#/islands/' + isle); return; }
      $('view-detail').hidden = true;
      $('view-islands').hidden = true;
      $('view-product').hidden = false;
      $('p-back').setAttribute('href', '#/islands/' + isle + '/' + kid);
      $('p-back').removeAttribute('data-search');
      $('p-back-t').textContent = xt('backIsle', { name: hit.is.name });
      document.title = loc(p.name) + '（' + hit.k.name + '）｜' + xt('title');
      productPage(p, d.checked,
        icon('sake') + esc(xt('kind')) + '<span class="d-sep" aria-hidden="true">｜</span><a href="#/islands/' + esc(isle) + '/' + esc(kid) + '">' + esc(hit.is.name + '・' + hit.k.name) + '</a>',
        '<div class="sx-brew">' + xCard(hit.k, null, hit.is, true) + '</div>',
        function (date) { return xt('checked', { date: date }); });
      window.scrollTo(0, 0);
    }, function () { location.replace('#/islands'); });
  }
  function goIslands(isle, kid) {
    current = 'islands';
    $('view-detail').hidden = true;
    $('view-product').hidden = true;
    $('view-islands').hidden = false;
    var b = $('x-back'), fromSearch = NAV && NAV.fromSearch();
    b.setAttribute('href', fromSearch ? NAV.searchHref('#/sake') : './#/sake');
    if (fromSearch) b.setAttribute('data-search', 'back'); else b.removeAttribute('data-search');
    $('x-back-t').textContent = xt('back');
    document.title = xt('title') + '｜奄美群島の黒糖焼酎';
    var page = $('sx-page');
    var scroll = function () {
      var el = (kid && document.getElementById('kura-' + kid)) || (isle && document.getElementById('isle-' + isle));
      if (el) el.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
    };
    if (!page.firstChild) page.innerHTML = '<p class="s-loading" role="status">' + esc(xt('loading')) + '</p>';
    loadIslands().then(function (d) {
      if (current !== 'islands') return;
      if (!page.querySelector('.sx-head')) renderIslands(d);
      scroll();
    }, function () { if (current === 'islands') page.innerHTML = '<p class="empty">' + esc(xt('failed')) + '</p>'; });
  }

  /* ---------- router ---------- */
  var current = null;
  function goDetail(f) {
    current = f.id;
    $('view-product').hidden = true;
    $('view-islands').hidden = true;
    $('view-detail').hidden = false;
    renderGuide(f, null);
    loadGuide(f).then(function (g) { if (current === f.id && !$('view-detail').hidden) renderGuide(f, g); });
    setBack();
    document.title = f.name + '｜奄美大島の酒蔵';
    var near = renderDetail(f);
    renderDetailPhoto(f);
    window.scrollTo(0, 0);
    showDetailMap(f, near);
  }
  function goProduct(f, pid) {
    current = f.id + '/' + pid;
    loadGuide(f).then(function (g) {
      if (current !== f.id + '/' + pid) return;
      var p = g && (g.products || []).filter(function (x) { return x.id === pid; })[0];
      if (!p) { location.replace('#/sake/' + f.id); return; }
      $('view-detail').hidden = true;
      $('view-islands').hidden = true;
      $('view-product').hidden = false;
      var b = $('p-back'); b.setAttribute('href', '#/sake/' + f.id);
      $('p-back-t').textContent = tx('backTo', { name: f.name });
      document.title = loc(p.name) + '（' + f.name + '）｜奄美大島の酒蔵';
      renderProduct(f, g, p);
      window.scrollTo(0, 0);
    });
  }
  // 詳細のアドレスでなければ、さがす画面の［酒蔵］へ（前のアドレス sake.html・sake.html#/area/〇〇 も）
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/sake\/([a-z]+-\d+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    m = h.match(/^\/sake\/([a-z]+-\d+)\/([a-z0-9-]+)\/?$/);
    if (m && BY_ID.has(m[1])) return goProduct(BY_ID.get(m[1]), m[2]);
    m = h.match(/^\/islands\/([a-z]+)\/([a-z0-9-]+)\/([a-z0-9-]+)\/?$/);
    if (m) return goIslandProduct(m[1], m[2], m[3]);
    m = h.match(/^\/islands(?:\/([a-z]+)(?:\/([a-z0-9-]+))?)?\/?$/);
    if (m) return goIslands(m[1], m[2]);
    m = h.match(/^\/area\/([a-z]+)\/?$/);
    location.replace('./#/sake' + (m && AREA[m[1]] ? '/area/' + m[1] : ''));
  }
  window.addEventListener('hashchange', route);
  route();
})();
