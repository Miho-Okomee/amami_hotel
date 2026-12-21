/* 奄美大島 さがす画面 — 宿・食べる・観光・酒蔵を同じ画面でさがす（一覧）と、宿の詳細 */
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

  // エリアの短い名前（ボタン・選ぶ画面・カードに出す）
  var SHORT = { naze: '名瀬', kasari: '笠利', tatsugo: '龍郷', uken: '宇検', setouchi: '瀬戸内', sumiyou: '住用', yamato: '大和', rito: '加計呂麻ほか' };
  var TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '瀬戸内町（離島）' };
  var LINK_LABEL = { official: '公式サイト', dmo: 'あまみの（DMO）紹介ページ', yamato: 'まるごと大和村 紹介ページ', booking: 'booking.com' };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
  var SITE = '奄美大島 宿・お店・観光・酒蔵をさがす';
  var VER = ((document.querySelector('script[src*="assets/app.js"]') || {}).src || '').replace(/^.*[?&]v=([\w-]+).*$/, '$1') || '';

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
  // 電話番号の後ろの注記（「（予約）」や「/」のあとの2つめの番号）は外す
  function telDigits(t) { return String(t || '').replace(/[（(].*$/, '').replace(/\/.*$/, '').replace(/[^0-9+]/g, ''); }
  function telHref(t) { return 'tel:' + telDigits(t); }
  function place(f) { return f.island ? '瀬戸内町（' + f.island + '）' : AREA[f.area].label; }
  function addrText(f) { return f.fullAddr + (f.addrNote ? '（' + f.addrNote + '）' : ''); }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  function clip(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function fmtKmShort(d) { return d < 0.1 ? 'すぐ近く' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km'; }
  // 写真：外部のアドレスか、このサイトに保存した写真だけ
  function okPhoto(p) { return p && (safeUrl(p.src) || /^assets\/photos\/[a-z0-9-]+\.(jpg|png|webp)$/.test(p.src)) ? p : null; }

  var FAV = window.AmamiFav || null;
  function whereText(f) { return f.island ? f.island : SHORT[f.area] + 'エリア'; }

  /* ---------- エリア（北から南の順）と、短い説明・空港からの目安 ---------- */
  // pos は地図に名前を出す位置。time は奄美空港からの車の目安（道のりをもとに10分単位で丸めた値）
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
  var GUIDE = {};
  AREA_GUIDE.forEach(function (g, i) { GUIDE[g.key] = g; g.order = i; });
  function areaOrder(k) { return GUIDE[k] ? GUIDE[k].order : 99; }

  /* ---------- さがすものの種類（宿・食べる・観光・酒蔵） ---------- */
  // 宿のデータは最初から読む。ほかの3つは、最初の表示のあとに読む（ページを軽くするため）
  var CATS = {
    stay: { label: '泊まる', noun: '宿', ic: 'bed', sorts: ['price', 'distance'], def: 'price', files: null },
    eat: { label: '食べる', noun: 'お店', ic: 'food', sorts: ['area', 'distance'], def: 'area', files: ['eat-data.js', 'eat-photos.js'] },
    kanko: { label: '観光', noun: '観光スポット・体験', ic: 'flag', sorts: ['area', 'distance'], def: 'area', files: ['kanko-data.js', 'kanko-photos.js'] },
    sake: { label: '酒蔵', noun: '酒蔵', ic: 'sake', sorts: ['area', 'distance'], def: 'area', files: ['sake-data.js', 'sake-photos.js'] }
  };
  var CAT_KEYS = ['stay', 'eat', 'kanko', 'sake'];
  var SORT_SHORT = { price: '安い順', area: 'エリア順', distance: '近い順' };
  var SORT_LONG = { price: '料金が安い順', area: 'エリア順（島の北から南へ）', distance: '現在地から近い順' };

  function routeUrl(it) {
    var dest = it.block ? it.lat + ',' + it.lng : it.addrQ;
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(dest);
  }

  // 宿
  function amenOf(f) { return AMEN[f.id] || {}; }
  function amenLine(f) {
    var m = amenOf(f), out = [];
    if (m.parking === true) out.push('<span>' + icon('parking') + '駐車場</span>');
    if (m.net === 'wifi') out.push('<span>' + icon('wifi') + 'Wi-Fi</span>');
    else if (m.net === 'net') out.push('<span>' + icon('wifi') + 'ネット</span>');
    if (m.breakfast === true) out.push('<span>' + icon('cup') + '朝食</span>');
    return out.length ? '<p class="rc-amen" aria-label="設備">' + out.join('') + '</p>' : '';
  }
  function photoOf(f) { return okPhoto(PHOTOS[f.id]); }
  function stayItem(f, i) {
    var p = photoOf(f), m = amenOf(f);
    return {
      cat: 'stay', id: f.id, name: f.name, area: f.area, lat: f.lat, lng: f.lng, ord: i,
      block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
      place: f.island || SHORT[f.area], ph: SHORT[f.area].replace('ほか', ''),
      sub: amenLine(f), priceValue: f.priceValue, price: f.priceValue != null ? f.price : null,
      tg: { parking: m.parking === true, wifi: m.net === 'wifi' || m.net === 'net', breakfast: m.breakfast === true },
      photo: p ? { src: p.src, credit: (p.via || '公式サイト') + 'より' } : null,
      href: '#/stay/' + f.id, mapSub: f.island || whereText(f),
      hay: norm([f.name, f.fullAddr, f.addrNote, f.tel, f.island, AREA[f.area].label, TAB[f.area], SHORT[f.area], whereText(f), '宿 宿泊 ホテル'].join(' '))
    };
  }

  // 食べる
  var EAT_TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '加計呂麻島' };
  var GENRE_SHORT = { kyodo: '郷土料理', shokudo: '食事処', restaurant: 'レストラン', izakaya: '居酒屋', cafe: 'カフェ', bakery: 'パン', fast: '軽食' };
  var GENRES = [];
  function buildEat() {
    var E = window.EAT_DATA, P = window.EAT_PHOTOS || {}, G = {};
    E.genres.forEach(function (g, i) { G[g.key] = { label: g.label, order: i }; });
    GENRES = E.genres;
    function gl(f) { return G[f.genre] ? G[f.genre].label : ''; }
    var items = E.facilities.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'eat', id: f.id, name: f.name, area: f.area, lat: f.lat, lng: f.lng, ord: i,
        gord: G[f.genre] ? G[f.genre].order : 99, genre: f.genre,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: f.area === 'rito' ? '加計呂麻島' : SHORT[f.area], ph: f.area === 'rito' ? '加計呂麻' : SHORT[f.area],
        sub: '<p class="rc-sub">' + (gl(f) ? '<span class="rc-tag">' + esc(GENRE_SHORT[f.genre] || gl(f)) + '</span>' : '') +
          '<span class="rc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(f.hours, 34)) : '営業時間はお店へ') +
          (f.holiday ? '<span class="rc-hol">（定休：' + esc(clip(f.holiday, 12)) + '）</span>' : '') + '</span></span></p>',
        photo: p ? { src: p.src, credit: (p.via || '公式サイト') + 'より' } : null,
        href: 'eat.html#/eat/' + f.id, mapSub: [gl(f), f.hours ? clip(f.hours, 30) : ''].filter(Boolean).join('・'),
        hay: norm([f.name, f.fullAddr, f.addrNote, f.tel, gl(f), f.island, EAT_TAB[f.area], SHORT[f.area], f.price, f.kw, 'お店 飲食店 食事'].join(' '))
      };
    });
    if (FAV) FAV.register('eat', function (id) {
      var f = E.facilities.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: [gl(f), EAT_TAB[f.area]].filter(Boolean).join('・'), img: p ? p.src : '', href: 'eat.html#/eat/' + f.id };
    });
    return items;
  }

  // 観光
  function buildKanko() {
    var K = window.KANKO_DATA, P = window.KANKO_PHOTOS || {}, KA = {};
    K.areas.forEach(function (a) { KA[a.key] = a; });
    function isAct(s) { return s.cat === 'dye' || s.cat === 'retreat' || s.cat === 'nature'; }
    function typeLabel(s) { return isAct(s) ? '体験' : '観光スポット'; }
    var items = K.spots.map(function (s, i) {
      var p = okPhoto(P[s.id]), c = K.cats[s.cat] || { label: '' };
      var info = s.fee && s.fee.length <= 14 ? s.fee : s.hours ? clip(s.hours, 26) : s.fee ? clip(s.fee, 26) : '';
      return {
        cat: 'kanko', id: s.id, name: s.name, area: s.area, lat: s.lat, lng: s.lng, ord: i, act: isAct(s),
        block: !s.addrNote, addrQ: s.name + ' ' + (s.addr || s.place || ''), tel: s.tel,
        place: s.area === 'rito' ? '加計呂麻島' : SHORT[s.area], ph: s.area === 'rito' ? '加計呂麻' : SHORT[s.area],
        sub: '<p class="rc-sub"><span class="rc-tag' + (isAct(s) ? ' is-act' : '') + '">' + esc(c.label) + '</span>' +
          (isAct(s) && s.reserve ? '<span class="rc-note">要予約</span>' : '') +
          (info ? '<span class="rc-hours">' + icon(s.fee && s.fee.length <= 14 ? 'yen' : 'clock') + '<span>' + esc(info) + '</span></span>' : '') + '</p>',
        photo: p ? { src: p.src, credit: p.artist ? p.artist + '／' + (p.license || '') : (p.via || '公式サイト') + 'より' } : null,
        href: 'kanko.html#/spot/' + s.id, mapSub: [c.label, s.place].filter(Boolean).join('・'),
        hay: norm([s.name, s.kana, s.place, s.addr, s.tel, c.label, typeLabel(s), KA[s.area] && KA[s.area].label, SHORT[s.area], s.kw, s.catch, '観光'].join(' '))
      };
    });
    if (FAV) FAV.register('kanko', function (id) {
      var s = K.spots.filter(function (x) { return x.id === id; })[0], p = s && okPhoto(P[s.id]);
      return s && { name: s.name, sub: typeLabel(s) + '・' + KA[s.area].label, img: p ? p.src : '', href: 'kanko.html#/spot/' + s.id };
    });
    return items;
  }

  // 酒蔵
  var SAKE_TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町' };
  function buildSake() {
    var S = window.SAKE_DATA, P = window.SAKE_PHOTOS || {};
    function flagship(f) { return f.brands && f.brands.length ? f.brands[0] : ''; }
    var items = S.facilities.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'sake', id: f.id, name: f.name, area: f.area, lat: f.lat, lng: f.lng, ord: i,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: SHORT[f.area], ph: SHORT[f.area],
        sub: '<p class="rc-sub"><span class="rc-tag">' + esc(f.kind) + '</span>' +
          (flagship(f) ? '<span class="rc-brand">代表銘柄：<b>' + esc(flagship(f)) + '</b>' + (f.brands.length > 1 ? 'ほか' : '') + '</span>' : '') + '</p>' +
          '<p class="rc-sub"><span class="rc-hours">' + icon('clock') + '<span>見学：' + esc(f.tour ? clip(f.tour.short, 24) : '掲載なし') + '</span></span></p>',
        photo: p ? { src: p.src, credit: (p.via || '公式サイト') + 'より', fit: p.fit === 'contain', bg: /^#[0-9a-f]{6}$/i.test(p.bg || '') ? p.bg : '#fff' } : null,
        href: 'sake.html#/sake/' + f.id, mapSub: [f.kind, flagship(f) ? '代表銘柄：' + flagship(f) : ''].filter(Boolean).join('・'),
        hay: norm([f.name, f.kana, f.fullAddr, f.addrNote, f.tel, f.kind, (f.brands || []).join(' '), SAKE_TAB[f.area], SHORT[f.area], f.kw, '酒蔵 焼酎'].join(' '))
      };
    });
    if (FAV) FAV.register('sake', function (id) {
      var f = S.facilities.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: (flagship(f) ? '代表銘柄：' + flagship(f) + '・' : '') + SAKE_TAB[f.area], img: p ? p.src : '', fit: !!(p && p.fit === 'contain'), href: 'sake.html#/sake/' + f.id };
    });
    return items;
  }

  var ITEMS = { stay: FAC.map(stayItem), eat: null, kanko: null, sake: null };
  var BUILD = { eat: buildEat, kanko: buildKanko, sake: buildSake };
  var loading = {};
  function loadScript(src) {
    return new Promise(function (ok, ng) {
      var s = document.createElement('script');
      s.src = 'assets/' + src + (VER ? '?v=' + VER : '');
      s.onload = ok; s.onerror = ng;
      document.body.appendChild(s);
    });
  }
  function loadCat(cat) {
    if (ITEMS[cat]) return Promise.resolve();
    if (!loading[cat]) {
      loading[cat] = CATS[cat].files.reduce(function (p, f) { return p.then(function () { return loadScript(f); }); }, Promise.resolve())
        .then(function () { ITEMS[cat] = BUILD[cat](); })
        .catch(function () { loading[cat] = null; throw new Error('load'); });
    }
    return loading[cat];
  }
  function loadAll() { return Promise.all(['eat', 'kanko', 'sake'].map(function (c) { return loadCat(c).catch(function () {}); })); }

  /* ---------- state ---------- */
  var state = { cat: 'stay', area: 'all', q: '', here: null, genre: 'all', kind: 'all', tg: { parking: false, wifi: false, breakfast: false } };
  var wantSort = { stay: 'price', eat: 'area', kanko: 'area', sake: 'area' };
  var sortChosen = false; // 自分で並び方を選んだら、現在地が分かっても勝手に変えない
  var PAGE = 20;
  var shown = PAGE, lastList = [];
  function resetShown() { shown = PAGE; }
  var view = null;
  var listScrollY = 0, lastDetailId = null, tabFocus = false;
  var lastListHash = '#/';

  // 現在地：いちばん近い宿のエリアを「〜あたり」として出す。30km以上はなれていたら島の外
  var hereArea = null, onIsland = false;
  function setHere(p) {
    state.here = { lat: p.coords.latitude, lng: p.coords.longitude };
    var best = null, bd = Infinity;
    FAC.forEach(function (f) { var d = km(state.here, f); if (d < bd) { bd = d; best = f; } });
    onIsland = bd < 30;
    hereArea = onIsland ? best.area : null;
  }
  function sortOf(cat) {
    var s = wantSort[cat];
    return s === 'distance' && !state.here ? CATS[cat].def : s;
  }
  function distOf(it) { return state.here && onIsland ? fmtKmShort(km(state.here, it)) : ''; }

  function queryTerms() { return state.q.normalize('NFKC').split(/\s+/).map(norm).filter(Boolean); }
  function matches(it, terms) {
    for (var i = 0; i < terms.length; i++) if (it.hay.indexOf(terms[i]) === -1) return false;
    return true;
  }
  function baseList(cat, terms, area) {
    return (ITEMS[cat] || []).filter(function (it) { return (area === 'all' || it.area === area) && matches(it, terms); });
  }
  function filtered(cat) {
    var list = baseList(cat, queryTerms(), state.area);
    if (cat === 'stay') ['parking', 'wifi', 'breakfast'].forEach(function (k) { if (state.tg[k]) list = list.filter(function (it) { return it.tg[k]; }); });
    if (cat === 'eat' && state.genre !== 'all') list = list.filter(function (it) { return it.genre === state.genre; });
    if (cat === 'kanko' && state.kind !== 'all') list = list.filter(function (it) { return state.kind === 'act' ? it.act : !it.act; });
    return list;
  }
  function sorted(cat, list) {
    var s = sortOf(cat);
    if (s === 'distance') {
      var d = new Map(list.map(function (it) { return [it.id, km(state.here, it)]; }));
      return list.slice().sort(function (a, b) { return d.get(a.id) - d.get(b.id) || a.ord - b.ord; });
    }
    if (s === 'price') {
      return list.slice().sort(function (a, b) {
        if (a.priceValue == null && b.priceValue == null) return a.ord - b.ord;
        if (a.priceValue == null) return 1;
        if (b.priceValue == null) return -1;
        return a.priceValue - b.priceValue || a.ord - b.ord;
      });
    }
    return list.slice().sort(function (a, b) {
      return areaOrder(a.area) - areaOrder(b.area) || (a.gord || 0) - (b.gord || 0) || a.ord - b.ord;
    });
  }

  /* ---------- カード ---------- */
  // dist：距離の文言（例「約1.2km」）。なければエリア名だけ
  function card(it, dist) {
    var c = CATS[it.cat], p = it.photo;
    var tel = it.tel && telDigits(it.tel).length >= 9;
    var img = p ? '<img class="ph-img' + (p.fit ? ' ph-fit' : '') + '" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async"' +
      (p.fit ? ' style="background:' + esc(p.bg) + '"' : '') + '>' : '';
    return '<article class="rcard" data-cat="' + it.cat + '">' +
      '<div class="rc-ph" data-area="' + esc(it.area) + '"><span class="rc-noph" aria-hidden="true">' + icon(c.ic) + '<span>' + esc(it.ph) + '</span></span>' + img + '</div>' +
      '<div class="rc-body">' +
        '<h3 class="rc-name"><a href="' + esc(it.href) + '">' + esc(it.name) + '</a></h3>' +
        '<p class="rc-meta">' + icon('pin') + (dist ? '<b>' + esc(dist) + '</b><span class="rc-dot" aria-hidden="true">・</span>' : '') + '<span>' + esc(it.place) + '</span></p>' +
        it.sub +
        (it.cat === 'stay'
          ? (it.price ? '<p class="rc-price"><b>' + esc(it.price) + '</b><small>／1泊・1名</small></p>' : '<p class="rc-price is-none">料金は宿に電話で確認</p>')
          : '') +
      '</div>' +
      '<div class="rc-acts">' +
        (tel
          ? '<a class="rc-btn rc-tel" href="' + esc(telHref(it.tel)) + '" aria-label="' + esc(it.name) + 'に電話する（' + esc(it.tel) + '）">' + icon('tel') + '電話する</a>'
          : '<a class="rc-btn rc-more" href="' + esc(it.href) + '" aria-label="' + esc(it.name) + 'の詳細を見る">' + icon('right') + '詳細を見る</a>') +
        '<a class="rc-btn rc-route" href="' + esc(routeUrl(it)) + '" target="_blank" rel="noopener" aria-label="' + esc(it.name) + 'までのルートをGoogleマップで見る">' + icon('nav') + 'ルート</a>' +
      '</div>' +
      (p ? '<p class="rc-credit">写真：' + esc(p.credit) + '</p>' : '') +
      (FAV ? FAV.btn(it.cat, it.id, it.name) : '') +
    '</article>';
  }
  // 読み込めなかった写真は外して、エリアの色の枠に戻す
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('ph-img')) return;
    var fig = t.closest('#detail-photo');
    if (fig) { fig.hidden = true; return; }
    var cardEl = t.closest('.rcard'), cr = cardEl && cardEl.querySelector('.rc-credit');
    if (cr) cr.remove();
    t.remove();
  }, true);

  /* ---------- さがす画面 ---------- */
  function listHash(cat, area) {
    if (cat === 'stay') return area && area !== 'all' ? '#/area/' + area : '#/';
    return '#/' + cat + (area && area !== 'all' ? '/area/' + area : '');
  }
  function areaName(cat, k) { return k === 'rito' && cat !== 'stay' ? '加計呂麻島' : SHORT[k]; }
  function btnAreaName(cat, k) { return k === 'rito' ? '加計呂麻' : SHORT[k]; }

  function renderTabs() {
    var terms = queryTerms();
    [].forEach.call(document.querySelectorAll('#cat-tabs .s-tab'), function (a) {
      var c = a.getAttribute('data-cat');
      a.setAttribute('href', listHash(c, state.area));
      if (c === state.cat) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      var n = ITEMS[c] ? baseList(c, terms, state.area).length : null;
      $('n-' + c).textContent = n == null ? '' : n;
    });
  }
  function chip(id, ic, text, set, label) {
    return '<button type="button" class="s-chip s-dd' + (set ? ' is-set' : '') + '" id="' + id + '" aria-haspopup="dialog" aria-label="' + esc(label) + '">' +
      icon(ic) + '<span>' + esc(text) + '</span>' + icon('down', 'icon s-dn') + '</button>';
  }
  function toggle(attr, key, ic, text, on) {
    return '<button type="button" class="s-chip" ' + attr + '="' + key + '" aria-pressed="' + on + '">' + (ic ? icon(ic) : '') + '<span>' + esc(text) + '</span></button>';
  }
  function renderChips() {
    var cat = state.cat, s = sortOf(cat);
    var html = chip('sort-btn', 'sort', SORT_SHORT[wantSort[cat] === 'distance' ? 'distance' : s], wantSort[cat] === 'distance', '並び替え：' + SORT_SHORT[s] + '（押すと並び方を選べます）') +
      chip('area-btn', 'pin', state.area === 'all' ? 'エリア' : btnAreaName(cat, state.area), state.area !== 'all', 'エリア：' + (state.area === 'all' ? 'すべて' : areaName(cat, state.area)) + '（押すとエリアを選べます）');
    if (cat === 'stay') {
      html += toggle('data-tg', 'parking', 'parking', '駐車場', state.tg.parking) + toggle('data-tg', 'wifi', 'wifi', 'Wi-Fi', state.tg.wifi) + toggle('data-tg', 'breakfast', 'cup', '朝食', state.tg.breakfast);
    } else if (cat === 'eat') {
      html += chip('genre-btn', 'food', state.genre === 'all' ? 'ジャンル' : (GENRE_SHORT[state.genre] || 'ジャンル'), state.genre !== 'all', 'ジャンル：' + (state.genre === 'all' ? 'すべて' : (GENRE_SHORT[state.genre] || '')) + '（押すとジャンルを選べます）');
    } else if (cat === 'kanko') {
      html += toggle('data-kind', 'spot', 'flag', '観光スポット', state.kind === 'spot') + toggle('data-kind', 'act', 'drop', '体験', state.kind === 'act');
    }
    // 描き直しても、押したボタンにフォーカスを残す（キーボード・読み上げで迷わないように）
    var box = $('s-chips'), ae = document.activeElement, sel = null;
    if (box.getAttribute('data-cat') !== cat) { box.scrollLeft = 0; box.setAttribute('data-cat', cat); }
    if (ae && box.contains(ae)) {
      sel = ae.id ? '#' + ae.id : ae.hasAttribute('data-tg') ? '[data-tg="' + ae.getAttribute('data-tg') + '"]' : ae.hasAttribute('data-kind') ? '[data-kind="' + ae.getAttribute('data-kind') + '"]' : null;
    }
    box.innerHTML = html;
    var again = sel && box.querySelector(sel);
    if (again) again.focus({ preventScroll: true });
  }
  function renderWhere() {
    var guideBtn = '<button type="button" class="s-areamap" id="area-guide-btn" aria-haspopup="dialog" aria-controls="area-dialog">' + icon('map') + 'エリア地図</button>';
    var left;
    if (state.here && onIsland) {
      var g = GUIDE[hereArea];
      left = '<p class="s-here-txt">' + icon('locate') + '<span>現在地：<b>' + esc(hereArea === 'rito' ? '加計呂麻島ほか' : SHORT[hereArea]) + '</b>あたり' + (g ? '<small>（' + esc(g.brief) + '）</small>' : '') + '</span></p>';
    } else if (state.here) {
      left = '<p class="s-here-txt">' + icon('locate') + '<span>現在地は奄美大島の外です</span></p>';
    } else {
      left = '<button type="button" class="s-here" id="here-btn">' + icon('locate') + '現在地から近い順にする</button>';
    }
    $('s-where').innerHTML = left + guideBtn;
    $('s-where').classList.toggle('is-here', !!state.here);
  }
  function renderCount(n) {
    var cat = state.cat, parts = [];
    if (state.area !== 'all') parts.push(areaName(cat, state.area));
    parts.push(SORT_LONG[sortOf(cat)].replace(/（.*）/, ''));
    $('s-count').innerHTML = '<b>' + n + '</b>件<span>・' + esc(parts.join('・')) + '</span>';
    var q = state.q.trim();
    $('cb-list').innerHTML = q ? '<li><button type="button" class="cb-pill" data-clear="q" aria-label="キーワード「' + esc(q) + '」を外す">' +
      '「' + esc(q) + '」<span class="cb-x" aria-hidden="true">×</span></button></li>' : '';
  }

  function renderList() {
    var cat = state.cat;
    renderTabs();
    renderChips();
    renderWhere();
    if (!ITEMS[cat]) {
      $('s-count').innerHTML = '';
      $('results').innerHTML = '<p class="s-loading" role="status">読み込んでいます…</p>';
      loadCat(cat).then(function () { if (view === 'list' && state.cat === cat) renderList(); }, function () {
        if (state.cat === cat) $('results').innerHTML = '<p class="empty">読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。</p>';
      });
      return;
    }
    var list = sorted(cat, filtered(cat));
    lastList = list;
    shown = Math.max(PAGE, Math.min(shown, list.length));
    renderCount(list.length);
    var html;
    if (!list.length) {
      var terms = queryTerms(), other = terms.length ? CAT_KEYS.filter(function (c) { return c !== cat && ITEMS[c] && baseList(c, terms, 'all').length; }) : [];
      html = '<div class="empty"><p>条件に合う' + CATS[cat].noun + 'が見つかりませんでした。</p>' +
        (other.length ? '<p class="s-other">' + other.map(function (c) {
          return '<a class="s-other-btn" href="' + listHash(c, 'all') + '">' + icon(CATS[c].ic) + '「' + esc(state.q.trim()) + '」は' + CATS[c].label + 'に' + baseList(c, terms, 'all').length + '件</a>';
        }).join('') + '</p>' : '<p>エリアや絞り込み、キーワードを変えてお試しください。</p>') + '</div>';
    } else {
      html = '<div class="r-list" id="r-list">' + list.slice(0, shown).map(function (it) { return card(it, distOf(it)); }).join('') + '</div>' +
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
    var grid = $('r-list');
    if (!grid) return;
    grid.insertAdjacentHTML('beforeend', lastList.slice(from, shown).map(function (it) { return card(it, distOf(it)); }).join(''));
    renderMore();
    var first = grid.children[from], link = first && first.querySelector('.rc-name a');
    if (link) link.focus({ preventScroll: true });
  }
  // 条件を変えたら、一覧の先頭が見える位置へ（上に残る帯の下にそろえる）
  function toListTop() {
    var bar = $('cond-bar');
    var y = $('s-where').getBoundingClientRect().top + window.scrollY - bar.offsetHeight - 4;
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
        .on('click', function () { location.hash = '#/stay/' + n.f.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    detailMain = L.marker([f.lat, f.lng], { icon: mainPin(), title: f.name, alt: f.name, zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(f.name) + '</div><a class="pop-link" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く ›</a>')
      .addTo(detailMap);
    detailMap.setView([f.lat, f.lng], f.geoLevel === 'block' ? 16 : 14);
  }

  /* ---------- 宿の詳細 ---------- */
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
  function renderDetailPhoto(f) {
    var fig = $('detail-photo'), p = photoOf(f);
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + esc(f.name) + 'の写真" decoding="async">' +
      '<figcaption>写真：' + (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit || f.name + ' 公式サイト') + '</a>' : esc(p.credit || '')) + 'より</figcaption>';
    fig.hidden = false;
  }
  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || 'WEBサイト') : null;
    var priceKnown = f.priceValue != null;
    var it = ITEMS.stay[INDEX.get(f.id)];

    $('detail-head').innerHTML =
      '<p class="d-kind">' + icon('bed') + '宿<span class="d-sep" aria-hidden="true">｜</span><a href="#/area/' + esc(f.area) + '">' + esc(place(f)) + '</a></p>' +
      '<h1 class="detail-name">' + esc(f.name) + '</h1>' +
      (priceKnown
        ? '<p class="d-price"><b>' + esc(f.price) + '</b><small>／1泊・1名（税込の目安）</small></p>'
        : '<p class="d-price is-none">料金は宿に電話でご確認ください</p>') +
      '<div class="d-acts">' +
        (f.tel ? '<a class="rc-btn rc-tel" href="' + esc(telHref(f.tel)) + '">' + icon('tel') + '電話する<span class="d-telno">' + esc(f.tel) + '</span></a>' : '') +
        '<a class="rc-btn rc-route" href="' + esc(routeUrl(it)) + '" target="_blank" rel="noopener">' + icon('nav') + 'ルート</a>' +
      '</div>' +
      (FAV ? FAV.big('stay', f.id) : '') +
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>' + esc(addrText(f)) + '</span></li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a></li>'
          : '<li>' + icon('web') + '<span>WEBサイト：掲載なし</span></li>') +
      '</ul>' +
      '<p class="detail-lead">' + esc(a.label) + 'の宿泊施設です。料金は1泊1名あたりの目安（税込）で、時期や部屋タイプによって変わります。予約・最新情報は施設へ直接ご確認ください。</p>';

    $('info-grid').innerHTML =
      infoRow('所在地', esc(addrText(f))) +
      infoRow('電話番号', f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(f.tel) + '</a>' : '掲載なし') +
      infoRow('最低料金', esc(f.price) + '<small>1泊1名あたり・税込の目安</small>') +
      amenRow(f) +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : '掲載なし') +
      infoRow('エリア', '<a href="#/area/' + esc(f.area) + '">' + esc(a.label) + '</a>' + (f.island ? '<small>' + esc(f.island) + '</small>' : '') + (GUIDE[f.area] ? '<small>' + esc(GUIDE[f.area].time) + '</small>' : '')) +
      infoRow('地図', '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">Googleマップで開く</a><small>' +
        (f.geoLevel === 'block' ? 'ピン位置：住所の番地付近（目安）' : 'ピン位置：集落の中心あたり（目安）') + '</small>');

    var near = FAC.filter(function (g) { return g.id !== f.id; })
      .map(function (g) { return { f: g, d: km(f, g) }; })
      .sort(function (x, y) { return x.d - y.d || INDEX.get(x.f.id) - INDEX.get(y.f.id); })
      .slice(0, 6);
    $('nearby').innerHTML = near.map(function (n) {
      return card(ITEMS.stay[INDEX.get(n.f.id)], 'ここから' + fmtKmShort(n.d));
    }).join('');

    $('detail-map-note').textContent = f.geoLevel === 'block'
      ? 'ピンは住所の番地付近です（目安）。小さな点は近くの宿泊施設です。'
      : 'ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで開く」でご確認ください。';
    return near;
  }

  /* ---------- お気に入り ---------- */
  if (FAV) FAV.register('stay', function (id) {
    var f = BY_ID.get(id), p = f && photoOf(f);
    return f && { name: f.name, sub: whereText(f) + (f.priceValue != null ? '・' + f.price + '／1泊' : ''), img: p ? p.src : '', href: 'index.html#/stay/' + f.id };
  });

  /* ---------- エリア地図（ボタンを押したときだけ開く地図） ---------- */
  var areaMap = null, areaOpener = null;
  function areaCount(k) { return (ITEMS[state.cat] || []).filter(function (it) { return it.area === k; }).length; }
  function renderAreaList() {
    var cat = state.cat;
    $('ad-list').innerHTML = AREA_GUIDE.map(function (g) {
      var n = areaCount(g.key);
      if (ITEMS[cat] && !n) return '';
      return '<li><button type="button" class="ad-item" data-go="' + g.key + '"' + (state.area === g.key ? ' aria-current="true"' : '') + '>' +
        '<span class="ad-name">' + esc(SHORT[g.key]) + '<small>' + esc(AREA[g.key].label) + '</small></span>' +
        '<span class="ad-where">' + esc(g.where) + '</span>' +
        '<span class="ad-time">' + icon('car') + esc(g.time) + '</span>' +
        '<span class="ad-go">この' + (g.key === 'rito' ? '島々' : 'エリア') + 'の' + CATS[cat].noun + 'を見る（' + n + '件）' + icon('right') + '</span>' +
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
        title: SHORT[g.key] + 'を見る', alt: SHORT[g.key] + 'を見る', riseOnHover: true
      }).on('click', function () { pickArea(g.key); }).addTo(areaMap);
    });
    areaMap.fitBounds(L.latLngBounds(AREA_GUIDE.map(function (g) { return g.pos; }).concat([AIRPORT])), { paddingTopLeft: [62, 26], paddingBottomRight: [62, 40] });
  }
  function openAreaGuide(opener) {
    var dlg = $('area-dialog');
    areaOpener = opener ? opener.id : null;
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
    areaOpener = 'area-btn';
    closeAreaGuide();
    var target = listHash(state.cat, k);
    if (location.hash !== target) location.hash = target;
    setTimeout(toListTop, 60);
  }

  /* ---------- 下から出る選ぶ画面（並び替え・エリア・ジャンル） ---------- */
  var sheetOpener = null; // 開いたボタンのid（一覧を描き直してもフォーカスを戻せるように）
  function openSheet(dlg, opener) {
    sheetOpener = opener ? opener.id : null;
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    document.documentElement.classList.add('sheet-open');
    (dlg.querySelector('.sh-opt[aria-current="true"]') || dlg.querySelector('.sh-close')).focus();
  }
  function sheetClosed() {
    document.documentElement.classList.remove('sheet-open');
    var b = sheetOpener && $(sheetOpener);
    if (b) b.focus({ preventScroll: true });
    sheetOpener = null;
  }
  function closeSheet(dlg) {
    if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); }
    else { dlg.removeAttribute('open'); sheetClosed(); }
  }
  function opt(attr, key, title, sub, n, on, ic) {
    return '<li><button type="button" class="sh-opt" ' + attr + '="' + key + '"' + (on ? ' aria-current="true"' : '') + '>' + (ic ? icon(ic) : '') +
      '<span class="sh-txt">' + esc(title) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
      (n != null ? '<span class="sh-n">' + n + '件</span>' : '') + icon('check', 'icon sh-ck') + '</button></li>';
  }
  function renderAreaSheet() {
    var cat = state.cat, all = ITEMS[cat] || [], terms = queryTerms();
    var rows = [opt('data-area', 'all', 'すべてのエリア', '', baseList(cat, terms, 'all').length, state.area === 'all')];
    AREA_GUIDE.forEach(function (g) {
      if (!all.some(function (it) { return it.area === g.key; })) return;
      rows.push(opt('data-area', g.key, areaName(cat, g.key), g.brief + '／' + g.near, baseList(cat, terms, g.key).length, state.area === g.key));
    });
    $('as-list').innerHTML = rows.join('');
  }
  function renderSortSheet() {
    var cat = state.cat, cur = wantSort[cat];
    $('ss-list').innerHTML = CATS[cat].sorts.map(function (s) {
      return opt('data-sort', s, SORT_LONG[s].replace(/（.*）/, ''),
        s === 'distance' ? '位置情報の利用を許可すると、近い順に並びます' : s === 'area' ? '島の北（空港のある笠利）から南へ' : '', null, cur === s,
        s === 'price' ? 'yen' : s === 'area' ? 'pin' : 'nav');
    }).join('');
  }
  function renderGenreSheet() {
    var all = baseList('eat', queryTerms(), state.area);
    $('gs-list').innerHTML = [opt('data-genre', 'all', 'すべてのジャンル', '', all.length, state.genre === 'all')].concat(GENRES.map(function (g) {
      return opt('data-genre', g.key, g.label, '', all.filter(function (it) { return it.genre === g.key; }).length, state.genre === g.key);
    })).join('');
  }

  /* ---------- router ---------- */
  function show(which) {
    $('view-list').hidden = which !== 'list';
    $('view-detail').hidden = which !== 'detail';
    document.documentElement.classList.toggle('is-detail', which === 'detail');
  }
  function goList(cat, area) {
    var from = view;
    var changed = state.cat !== cat || state.area !== area;
    if (changed || from !== 'detail') resetShown();
    if (state.cat !== cat) { state.genre = 'all'; state.kind = 'all'; }
    state.cat = cat;
    state.area = area;
    view = 'list';
    show('list');
    lastListHash = listHash(cat, area);
    var c = CATS[cat];
    document.title = (area !== 'all' ? areaName(cat, area) + 'の' : '') + c.noun + '｜' + SITE;
    renderList();
    if (from === 'detail' && !changed) {
      window.scrollTo(0, listScrollY);
      var back = lastDetailId && $('r-list') && $('r-list').querySelector('.rc-name a[href="#/stay/' + lastDetailId + '"]');
      if (back) back.focus({ preventScroll: true });
    }
    else if (from === 'detail') window.scrollTo(0, 0);
    else if (changed && from === 'list') toListTop();
  }
  function goDetail(f) {
    if (view === 'list') listScrollY = window.scrollY;
    lastDetailId = f.id;
    view = 'detail';
    show('detail');
    $('back-link').setAttribute('href', lastListHash);
    document.title = f.name + '｜奄美大島の宿';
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
    if (m && GUIDE[m[1]]) return goList('stay', m[1]);
    m = h.match(/^\/(eat|kanko|sake)(?:\/area\/([a-z]+))?\/?$/);
    if (m) goList(m[1], m[2] && GUIDE[m[2]] ? m[2] : 'all');
    else goList('stay', 'all');
    if (tabFocus) { tabFocus = false; var t = document.querySelector('#cat-tabs .s-tab[aria-current="page"]'); if (t) t.focus({ preventScroll: true }); }
  }

  /* ---------- 現在地 ---------- */
  function sortStatus(msg) { var el = $('sort-status'); el.textContent = msg; el.hidden = !msg; }
  function fallback(msg) {
    CAT_KEYS.forEach(function (c) { if (wantSort[c] === 'distance') wantSort[c] = CATS[c].def; });
    sortStatus(msg); resetShown(); renderList();
  }
  function useHere(all) {
    if (all) CAT_KEYS.forEach(function (c) { wantSort[c] = 'distance'; });
    else wantSort[state.cat] = 'distance';
    if (!('geolocation' in navigator)) return fallback('この端末・ブラウザでは現在地を使えません。');
    sortStatus('現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）');
    renderChips();
    navigator.geolocation.getCurrentPosition(function (p) {
      setHere(p);
      sortStatus(onIsland ? '' : '現在地が奄美大島から離れているため、距離は島に着いてからの目安にお使いください。');
      resetShown();
      renderList();
      toListTop();
    }, function (err) {
      fallback(err.code === 1
        ? '位置情報の利用が許可されなかったため、近い順にできませんでした。使うには、ブラウザの設定でこのページの位置情報を許可してください。'
        : '現在地を確認できませんでした。少し待ってから、もう一度お試しください。');
    }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
  }
  // 位置情報をすでに許可してもらっている端末では、島にいれば最初から近い順にする（新たな許可は求めない）
  if (navigator.permissions && navigator.permissions.query && 'geolocation' in navigator) {
    navigator.permissions.query({ name: 'geolocation' }).then(function (r) {
      if (r.state !== 'granted') return;
      navigator.geolocation.getCurrentPosition(function (p) {
        if (state.here) return;
        setHere(p);
        if (onIsland && !sortChosen) CAT_KEYS.forEach(function (c) { wantSort[c] = 'distance'; });
        if (view === 'list') { resetShown(); renderList(); }
      }, function () {}, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
    }).catch(function () {});
  }

  /* ---------- events ---------- */
  var timer = null;
  $('q').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    loadAll();
    timer = setTimeout(function () { state.q = v; resetShown(); renderList(); }, 120);
  });
  $('cb-list').addEventListener('click', function (e) {
    if (!e.target.closest('[data-clear="q"]')) return;
    clearTimeout(timer); $('q').value = ''; state.q = ''; resetShown(); renderList();
    $('q').focus({ preventScroll: true });
  });
  $('s-chips').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'sort-btn') { renderSortSheet(); return openSheet($('sort-sheet'), b); }
    if (b.id === 'area-btn') { renderAreaSheet(); return openSheet($('area-sheet'), b); }
    if (b.id === 'genre-btn') { renderGenreSheet(); return openSheet($('genre-sheet'), b); }
    var k = b.getAttribute('data-tg');
    if (k) { state.tg[k] = !state.tg[k]; }
    var kd = b.getAttribute('data-kind');
    if (kd) { state.kind = state.kind === kd ? 'all' : kd; }
    if (!k && !kd) return;
    resetShown(); renderList();
    var again = $('s-chips').querySelector(k ? '[data-tg="' + k + '"]' : '[data-kind="' + kd + '"]');
    if (again) again.focus({ preventScroll: true });
    toListTop();
  });
  $('s-where').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'here-btn') { sortChosen = true; return useHere(true); }
    if (b.id === 'area-guide-btn') openAreaGuide(b);
  });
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
    var target = listHash(state.cat, k);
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
    sortChosen = true;
    if (v === 'distance') { if (state.here) { wantSort[state.cat] = 'distance'; resetShown(); renderList(); toListTop(); return; } return useHere(false); }
    wantSort[state.cat] = v;
    sortStatus('');
    resetShown();
    renderList();
    toListTop();
  });
  $('gs-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-genre]');
    if (!b) return;
    state.genre = b.getAttribute('data-genre');
    closeSheet($('genre-sheet'));
    resetShown();
    renderList();
    toListTop();
  });
  // ［地図］（画面の下に浮かぶボタン）：今の一覧（種類・エリア・絞り込み・キーワードで絞ったもの）を地図の上に並べる
  $('map-btn').addEventListener('click', function () {
    if (!window.AmamiListMap || !ITEMS[state.cat]) return;
    var cat = state.cat, c = CATS[cat];
    var where = state.area === 'all' ? 'すべてのエリア' : areaName(cat, state.area);
    var items = lastList.map(function (it) {
      var d = distOf(it);
      return {
        name: it.name, href: it.href, lat: it.lat, lng: it.lng,
        place: it.place, sub: [it.mapSub, d ? '現在地から' + d : ''].filter(Boolean).join('・') || null,
        price: it.price || null, priceNote: it.price ? '／1泊・1名' : null,
        photo: it.photo ? it.photo.src : null, tel: it.tel
      };
    });
    window.AmamiListMap.open({
      title: where + 'の' + c.noun + ' ' + items.length + '件',
      note: '数字は同じ場所にある' + c.noun + 'の数です。ピンを押すと、その場所の' + c.noun + 'が下に出ます。ピンは住所から割り出した目安の位置です。',
      items: items, here: state.here ? [state.here.lat, state.here.lng] : null, opener: this, emptyIcon: c.ic
    });
  });
  $('ad-close').addEventListener('click', closeAreaGuide);
  $('area-dialog').addEventListener('close', function () {
    document.documentElement.classList.remove('ad-open');
    var b = areaOpener && $(areaOpener);
    if (b) b.focus({ preventScroll: true });
    areaOpener = null;
  });
  // 地図の外側（暗いところ）を押したら閉じる
  $('area-dialog').addEventListener('click', function (e) { if (e.target === this) closeAreaGuide(); });
  $('ad-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (b) pickArea(b.getAttribute('data-go'));
  });
  $('results').addEventListener('click', function (e) {
    if (e.target.closest('#more-btn')) showMore();
    if (e.target.closest('.s-other-btn')) tabFocus = true;
  });
  // 下のメニューの［さがす］：さがす画面にいるときは、いちばん上へ
  document.querySelector('.ah-nav a[aria-current="page"]').addEventListener('click', function (e) {
    if (view !== 'list' || location.hash.replace(/^#/, '').indexOf('/stay/') === 0) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ほかのページ（食べる・観光・酒蔵の詳細）から「戻る」で帰ってきたとき、条件と位置を元に戻す
  var SKEY = 'amami-search-v1';
  window.addEventListener('pagehide', function () {
    if (view !== 'list') return;
    try {
      sessionStorage.setItem(SKEY, JSON.stringify({ hash: location.hash, q: state.q, sort: wantSort, chosen: sortChosen, tg: state.tg, genre: state.genre, kind: state.kind, shown: shown, y: window.scrollY, t: Date.now() }));
    } catch (e) { /* 保存できなくてもよい */ }
  });
  function restore() {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (!nav || nav.type !== 'back_forward') return null;
    try {
      var s = JSON.parse(sessionStorage.getItem(SKEY));
      if (!s || s.hash !== location.hash || Date.now() - s.t > 3600000) return null;
      state.q = String(s.q || ''); $('q').value = state.q;
      CAT_KEYS.forEach(function (c) { if (CATS[c].sorts.indexOf(s.sort[c]) >= 0) wantSort[c] = s.sort[c]; });
      sortChosen = !!s.chosen;
      ['parking', 'wifi', 'breakfast'].forEach(function (k) { state.tg[k] = !!(s.tg && s.tg[k]); });
      state.genre = typeof s.genre === 'string' ? s.genre : 'all';
      state.kind = s.kind === 'spot' || s.kind === 'act' ? s.kind : 'all';
      return s;
    } catch (e) { return null; }
  }

  window.addEventListener('hashchange', route);
  var saved = restore();
  var keepGenre = state.genre, keepKind = state.kind;
  route();
  if (saved) {
    state.genre = keepGenre; state.kind = keepKind;
    var cat = state.cat;
    var again = function () { shown = Math.max(PAGE, saved.shown || PAGE); renderList(); window.scrollTo(0, saved.y || 0); };
    if (ITEMS[cat]) again(); else loadCat(cat).then(again, function () {});
  }
  // 最初の表示のあと、ほかの種類のデータを読んでおく（タブの件数と、キーワード検索のため）
  setTimeout(function () { loadAll().then(function () { if (view === 'list') renderTabs(); }); }, 600);
})();
