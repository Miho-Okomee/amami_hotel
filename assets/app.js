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

  // 言葉：T('日本語') で今の言葉に（assets/i18n.js）。tx は「訳があるときだけ」訳を返す（検索用に足す）
  var I18N = window.I18N || { lang: 'ja', T: function (s) { return s; }, TC: function (c, s) { return s; }, has: function () { return false; }, orig: function () { return ''; }, date: function (s) { return s; }, price: function (s) { return s; }, ja: '' };
  var T = I18N.T;
  function tx(s) { return I18N.has(s) ? T(s) : ''; }
  var SEP = T('・');

  // エリアの短い名前（ボタン・選ぶ画面・カードに出す）。お気に入りに保存するのは日本語のまま（SHORT_JA）
  var SHORT_JA = { naze: '名瀬', kasari: '笠利', tatsugo: '龍郷', uken: '宇検', setouchi: '瀬戸内', sumiyou: '住用', yamato: '大和', rito: '加計呂麻ほか' };
  var SHORT = {};
  Object.keys(SHORT_JA).forEach(function (k) { SHORT[k] = T(SHORT_JA[k]); });
  var TAB = { naze: T('奄美市（名瀬）'), sumiyou: T('奄美市（住用）'), kasari: T('奄美市（笠利）'), tatsugo: T('龍郷町'), yamato: T('大和村'), uken: T('宇検村'), setouchi: T('瀬戸内町（本島）'), rito: T('瀬戸内町（離島）') };
  var LINK_LABEL = { official: T('公式サイト'), dmo: T('あまみの（DMO）紹介ページ'), yamato: T('まるごと大和村 紹介ページ'), booking: 'booking.com',
    jalan: T('じゃらんnet 掲載ページ'), rakuten: T('楽天トラベル 掲載ページ'), setouchi: T('奄美せとうち観光協会 紹介ページ'), insta: 'Instagram',
    fb: 'Facebook', blog: T('公式ブログ'), ikyu: T('一休.com 掲載ページ'), yahoo: T('Yahoo!トラベル 掲載ページ'), rurubu: T('るるぶトラベル 掲載ページ'), relux: T('Relux 掲載ページ'),
    city: T('奄美市 紹介ページ'), tatsugo: T('龍郷町 紹介ページ'), uken: T('宇検村 紹介ページ'), kk: T('かごしまの旅 紹介ページ'),
    'setouchi-town': T('瀬戸内町 宿泊施設の一覧'), asat: T('ASATレンタカー 宿泊パックのページ') };
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">' + T('地理院タイル') + '</a>';
  var SITE = T('奄美大島 宿・お店・観光・酒蔵・買い物をさがす');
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
  function telHref(t) { return window.AmamiCard.telHref(t); }
  function place(f) { return f.island ? T('瀬戸内町（{i}）', { i: T(f.island) }) : T(AREA[f.area].label); }
  function addrText(f) { return f.fullAddr + (f.addrNote ? T('（{x}）', { x: T(f.addrNote) }) : ''); }
  // キーワード検索：search-words.js の言いかえ辞書（ビーチ→浜・海岸、シュノーケリング→ダイビング・海あそび など）を使う
  var SRCH = window.AmamiSearch || null;
  function norm(s) { return SRCH ? SRCH.norm(s) : String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  function clip(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function fmtKmShort(d) { return d < 0.1 ? T('すぐ近く') : T('約{d}km', { d: d < 10 ? d.toFixed(1) : Math.round(d) }); }
  // 写真：外部のアドレスか、このサイトに保存した写真だけ
  function okPhoto(p) { return p && (safeUrl(p.src) || /^assets\/photos\/[a-z0-9-]+\.(jpg|png|webp)$/.test(p.src)) ? p : null; }

  var FAV = window.AmamiFav || null;
  var CARD = window.AmamiCard;
  var card = CARD.card, routeUrl = CARD.routeUrl, GENRE_SHORT = CARD.GENRE_SHORT, MEAL_TEXT = CARD.MEAL_TEXT;
  function genres() { return (window.EAT_DATA && window.EAT_DATA.genres) || []; }
  function whereText(f) { return f.island ? T(f.island) : T('{a}エリア', { a: SHORT[f.area] }); }

  /* ---------- エリア（北から南の順）と、短い説明・空港からの目安 ---------- */
  // pos は地図に名前を出す位置。time は奄美空港からの車の目安（道のりをもとに10分単位で丸めた値）
  var AIRPORT = [28.4306, 129.7125];
  var AREA_GUIDE = [
    { key: 'kasari', pos: [28.4780, 129.6620], where: T('奄美空港があるエリア。島の北のはしです'), time: T('空港から車で約10分'), brief: T('空港があるエリア。島の北のはし'), near: T('空港から車で約10分') },
    { key: 'tatsugo', pos: [28.4135, 129.5868], where: T('空港と名瀬のあいだ。海ぞいにビーチが続きます'), time: T('空港から車で約25分'), brief: T('空港と名瀬のあいだ。ビーチが続く'), near: T('空港から車で約25分') },
    { key: 'naze', pos: [28.3779, 129.4937], where: T('島でいちばん大きな街。港があり、お店や飲食店が集まっています'), time: T('空港から車で約50分'), brief: T('島でいちばん大きな街。お店が多い'), near: T('空港から車で約50分') },
    { key: 'yamato', pos: [28.3557, 129.3953], where: T('名瀬から西へ、海ぞいの小さな集落がならぶ村'), time: T('空港から車で約1時間20分（名瀬から約30分）'), brief: T('名瀬から西の、海ぞいの村'), near: T('名瀬から車で約30分') },
    { key: 'sumiyou', pos: [28.2621, 129.4093], where: T('島のまんなか。名瀬から南へ山をこえた先です'), time: T('空港から車で約1時間20分（名瀬から約30分）'), brief: T('島のまんなか'), near: T('名瀬から車で約30分') },
    { key: 'uken', pos: [28.2851, 129.2992], where: T('島の南西、深い入り江（焼内湾）ぞいの村'), time: T('空港から車で約1時間50分（名瀬から約1時間）'), brief: T('島の南西、入り江ぞいの村'), near: T('名瀬から車で約1時間') },
    { key: 'setouchi', pos: [28.1900, 129.3550], where: T('島の南のはし。古仁屋の町が中心で、加計呂麻島への船が出ます'), time: T('空港から車で約2時間（名瀬から約1時間10分）'), brief: T('島の南のはし。古仁屋の町'), near: T('名瀬から車で約1時間10分') },
    { key: 'rito', pos: [28.0700, 129.2900], where: T('古仁屋から船で渡る島（加計呂麻島・請島・与路島）'), time: T('古仁屋から船で約20〜25分（加計呂麻島）'), brief: T('古仁屋から船で渡る島'), near: T('古仁屋から船で約20分') }
  ];
  var GUIDE = {};
  AREA_GUIDE.forEach(function (g, i) { GUIDE[g.key] = g; g.order = i; });
  function areaOrder(k) { return GUIDE[k] ? GUIDE[k].order : 99; }

  /* ---------- さがすものの種類（宿・食べる・観光・酒蔵・レンタカー・買い物） ---------- */
  // 宿のデータは最初から読む。ほかの5つは、最初の表示のあとに読む（ページを軽くするため）
  var CATS = {
    stay: { label: T('泊まる'), noun: T('宿'), ic: 'bed', sorts: ['price', 'distance'], def: 'price', files: null },
    eat: { label: T('食べる'), noun: T('お店'), ic: 'food', sorts: ['area', 'distance'], def: 'area', files: ['eat-data.js', 'eat-photos.js'] },
    kanko: { label: T('観光'), noun: T('観光スポット・体験'), ic: 'flag', sorts: ['area', 'distance'], def: 'area', files: ['kanko-data.js', 'kanko-photos.js'] },
    sake: { label: T('酒蔵'), noun: T('酒蔵'), ic: 'sake', sorts: ['area', 'distance'], def: 'area', files: ['sake-data.js', 'sake-photos.js'] },
    car: { label: T('レンタカー'), noun: T('レンタカーのお店'), ic: 'car', sorts: ['airport', 'area', 'distance'], def: 'airport', files: ['car-data.js', 'car-photos.js'] },
    shop: { label: T('買い物'), noun: T('買い物のお店'), ic: 'bag', sorts: ['area', 'distance'], def: 'area', files: ['shop-data.js', 'shop-photos.js'] }
  };
  // 英語などの画面では、データといっしょにその言葉の辞書（assets/i18n/en-eat.js など）も読む
  ['eat', 'kanko', 'sake', 'car', 'shop'].forEach(function (c) { if (I18N.packFiles) CATS[c].files = I18N.packFiles(c).concat(CATS[c].files); });
  var CAT_KEYS = ['stay', 'eat', 'kanko', 'shop', 'car', 'sake'];
  var SORT_SHORT = { price: T('安い順'), area: T('エリア順'), distance: T('近い順'), airport: T('空港に近い順') };
  var SORT_LONG = { price: T('料金が安い順'), area: T('エリア順（島の北から南へ）'), distance: T('現在地から近い順'), airport: T('奄美空港に近い順') };
  var SORT_SUB = { distance: T('位置情報の利用を許可すると、近い順に並びます'), area: T('島の北（空港のある笠利）から南へ'), airport: T('奄美空港（笠利）からの直線のきょりの順') };
  // 「エリア順（島の北から南へ）」の（ ）の中を外す（英語などの半角の ( ) も）
  function sortName(s) { return SORT_LONG[s].replace(/\s*[（(].*[）)]/, ''); }
  var SORT_IC = { price: 'yen', area: 'pin', distance: 'nav', airport: 'plane' };
  var AIRPORT_PT = { lat: AIRPORT[0], lng: AIRPORT[1] };

  // 宿の種類（宿の公式サイト・予約サイト・町のページで1軒ずつ調べたもの。決められなかった宿は other）
  var STAY_TYPES = [
    { key: 'hotel', label: T('ホテル'), kw: 'ホテル hotel' },
    { key: 'ryokan', label: T('旅館'), kw: '旅館 ryokan' },
    { key: 'minshuku', label: T('民宿'), kw: '民宿 minshuku' },
    { key: 'pension', label: T('ペンション'), kw: 'ペンション pension' },
    { key: 'guesthouse', label: T('ゲストハウス'), kw: 'ゲストハウス ドミトリー 相部屋 guesthouse hostel' },
    // 建物まるごと貸す宿は、大人2名・1泊の合計で2つに分ける（2万円以上＝ヴィラ・貸別荘／2万円未満＝貸家・古民家。料金のない宿は名前と公式サイトで決めた）
    { key: 'villa', label: T('ヴィラ・貸別荘'), kw: '一棟貸し 一棟 貸切 貸別荘 ヴィラ villa', note: T('建物をまるごと貸す宿で、大人2名・1泊の合計が2万円以上の宿') },
    { key: 'house', label: T('貸家・古民家'), kw: '一棟貸し 一棟 貸切 貸家 古民家 民家', note: T('建物をまるごと貸す宿で、大人2名・1泊の合計が2万円未満の宿') },
    // コテージ・キャビンなど小さな建物を1棟ずつ貸す宿（料金では分けない。キャンプ場の中のバンガローはキャンプ・グランピング）
    { key: 'lodge', label: T('ロッジ・コテージ'), kw: 'ロッジ コテージ キャビン ログハウス lodge cottage cabin', note: T('コテージやキャビンなど、小さな建物を1棟ずつ貸す宿') },
    { key: 'condo', label: T('コンドミニアム・アパート'), kw: 'コンドミニアム アパート ウィークリー マンスリー 長期滞在 condominium apartment' },
    { key: 'sharehouse', label: T('シェアハウス'), kw: 'シェアハウス share house' },
    { key: 'camp', label: T('キャンプ・グランピング'), kw: 'キャンプ グランピング バンガロー camp glamping' },
    { key: 'other', label: T('その他'), kw: 'その他 other', note: T('公開されている情報だけでは種類を決められなかった宿') }
  ];
  var STAY_TYPE = {};
  STAY_TYPES.forEach(function (t) { STAY_TYPE[t.key] = t; });
  function stayType(f) { return STAY_TYPE[f.type] || null; }
  // 料金は「大人2名・1泊の合計」。1名分の料金から出したときは「1名分 ¥○ × 2名」、そうでなければ「1名あたり約 ¥○」を添える。
  // 食事付きの料金なら、その札も出す（素泊まりの料金がない宿）
  function yen(n) { return '¥' + Number(n).toLocaleString('ja-JP'); }
  function perPerson(f) {
    if (f.priceValue == null) return '';
    var s = f.pricePP != null ? T('1名分 {p} × 2名', { p: yen(f.pricePP) }) : T('1名あたり約 {p}', { p: yen(Math.round(f.priceValue / 2 / 10) * 10) });
    var m = f.meal === 'breakfast' ? T('朝食付きの料金') : f.meal === 'two' ? T('2食付きの料金') : f.meal === 'three' ? T('3食付きの料金') : '';
    return '<small>' + esc(s) + '</small>' + (m ? '<small>' + esc(m) + '</small>' : '');
  }

  // 宿
  function amenOf(f) { return AMEN[f.id] || {}; }
  // カードの設備の行（駐車場・Wi-Fi・朝食を1行に）。宿の種類の札は、地名の行の後ろに出す（metaTag）
  function amenLine(f) {
    var m = amenOf(f), out = [];
    if (m.parking === true) out.push('<span>' + icon('parking') + T('駐車場') + '</span>');
    if (m.net === 'wifi') out.push('<span>' + icon('wifi') + 'Wi-Fi</span>');
    else if (m.net === 'net') out.push('<span>' + icon('wifi') + T('ネット') + '</span>');
    if (m.breakfast === true) out.push('<span>' + icon('cup') + T('朝食') + '</span>');
    return out.length ? '<p class="rc-amen">' + out.join('') + '</p>' : '';
  }
  function photoOf(f) { return okPhoto(PHOTOS[f.id]); }
  function stayItem(f, i) {
    var p = photoOf(f), m = amenOf(f);
    return {
      cat: 'stay', id: f.id, name: T(f.name), nameJa: I18N.orig(f.name), area: f.area, lat: f.lat, lng: f.lng, ord: i,
      block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
      place: f.island ? T(f.island) : SHORT[f.area], ph: f.area === 'rito' ? T('加計呂麻') : SHORT[f.area],
      kind: f.type || null, metaTag: stayType(f) ? '<span class="rc-tag">' + esc(stayType(f).label) + '</span>' : '', sub: (f.noticeShort ? '<p class="rc-sub"><span class="rc-note is-warn">' + icon('alert') + esc(T(f.noticeShort)) + '</span></p>' : '') + amenLine(f), priceValue: f.priceValue, price: f.priceValue != null ? I18N.price(f.price) : null, priceAsOf: f.priceValue != null ? (f.priceAsOf || null) : null, meal: f.priceValue != null ? (f.meal || null) : null,
      tg: { parking: m.parking === true, wifi: m.net === 'wifi' || m.net === 'net', breakfast: m.breakfast === true },
      photo: p ? { src: p.src, credit: T('{v}より', { v: I18N.TC('credit', p.via || '公式サイト') }) } : null,
      href: '#/stay/' + f.id, mapSub: f.island ? T(f.island) : whereText(f),
      hay: norm([f.name, tx(f.name), f.kana, f.fullAddr, f.addrNote, f.tel, f.island, tx(f.island), T(AREA[f.area].label), TAB[f.area], SHORT[f.area], whereText(f), f.kw, stayType(f) ? stayType(f).label + ' ' + stayType(f).kw : '', T('宿 宿泊'), f.priceNote,
        CARD.tags(['stay', f.type && 't' + f.type, m.parking === true && 'parking', (m.net === 'wifi' || m.net === 'net') && 'wifi', (m.breakfast === true || f.meal === 'two' || f.meal === 'breakfast') && 'breakfast',
          f.priceValue && f.priceValue <= 10000 && 'cheap', f.priceValue >= 40000 && 'lux'])].join(' '))
    };
  }

  var ITEMS = { stay: FAC.map(stayItem), eat: null, kanko: null, sake: null, car: null, shop: null };
  var BUILD = CARD.build;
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
  function loadAll() { return Promise.all(['eat', 'kanko', 'sake', 'car', 'shop'].map(function (c) { return loadCat(c).catch(function () {}); })); }

  /* ---------- state ---------- */
  var state = { cat: 'stay', area: 'all', q: '', here: null, genre: 'all', kind: 'all', meal: 'all', tg: { parking: false, wifi: false, pickup: false } };
  var wantSort = { stay: 'price', eat: 'area', kanko: 'area', sake: 'area', car: 'airport', shop: 'area' };
  var sortChosen = false; // 自分で並び方を選んだら、現在地が分かっても勝手に変えない
  // 一覧は30件ずつ。下のページ番号（1 2 3 …）で切り替える
  var PAGE = 30;
  var PAGER_TEXT = { nav: T('ページ'), prev: T('前へ'), next: T('次へ'), pageOf: T('{n}ページ目'), range: T('{total}件中 {from}〜{to}件目を表示しています'), all: T('{total}件すべてを表示しています') };
  function ptx(k, v) { return PAGER_TEXT[k].replace(/\{(\w+)\}/g, function (m, n) { return v[n]; }); }
  // ［酒蔵］タブの一覧の下：ほかの島の蔵の案内へ
  var SAKE_ISLES_TEXT = T('ほかの島の蔵と代表銘柄（喜界島・徳之島・沖永良部島・与論島）');
  var page = 1, lastList = [];
  function resetShown() { page = 1; }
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

  // 言葉ごとに「当たりとみなす言葉の並び」を作り、すべての言葉に当たるものを出す
  function queryTerms() { return SRCH ? SRCH.terms(state.q) : state.q.normalize('NFKC').split(/\s+/).map(norm).filter(Boolean).map(function (w) { return [w]; }); }
  function matches(it, terms) {
    for (var i = 0; i < terms.length; i++) {
      var ok = false;
      for (var j = 0; j < terms[i].length; j++) if (it.hay.indexOf(terms[i][j]) !== -1) { ok = true; break; }
      if (!ok) return false;
    }
    return true;
  }
  // キーワードを入れたとき、いちばん見たいタブへ移る（ビーチ→観光、ラーメン→食べる、ホテル→泊まる など）。
  // 辞書にない言葉で、今のタブが0件なら、いちばん多く当たったタブへ移る
  function autoCat() {
    if (view !== 'list') return;
    var terms = queryTerms();
    if (!terms.length) return;
    var n = {};
    CAT_KEYS.forEach(function (c) { n[c] = ITEMS[c] ? baseList(c, terms, 'all').length : 0; });
    var want = SRCH && SRCH.intent(state.q), to = null;
    if (want && n[want]) to = want;
    else if (!n[state.cat]) CAT_KEYS.forEach(function (c) { if (n[c] && (!to || n[c] > n[to])) to = c; });
    if (!to || to === state.cat) { renderTabs(); return; }
    var area = state.area !== 'all' && baseList(to, terms, state.area).length ? state.area : 'all';
    history.replaceState(history.state, '', listHash(to, area));
    route();
  }
  function baseList(cat, terms, area) {
    return (ITEMS[cat] || []).filter(function (it) { return (area === 'all' || it.area === area) && matches(it, terms); });
  }
  function filtered(cat) {
    var list = baseList(cat, queryTerms(), state.area);
    if (cat === 'stay') ['parking', 'wifi'].forEach(function (k) { if (state.tg[k]) list = list.filter(function (it) { return it.tg[k]; }); });
    if (cat === 'stay' && state.kind !== 'all') list = list.filter(function (it) { return it.kind === state.kind; });
    if (cat === 'eat' && state.genre !== 'all') list = list.filter(function (it) { return it.genre === state.genre; });
    if (cat === 'eat' && state.meal !== 'all') list = list.filter(function (it) { return it.meal && it.meal[state.meal]; });
    if (cat === 'kanko' && state.kind !== 'all') list = list.filter(function (it) { return CARD.kankoKindMatch(it, state.kind); });
    if (cat === 'car' && state.tg.pickup) list = list.filter(function (it) { return it.tg.pickup; });
    if (cat === 'shop' && state.kind !== 'all') list = list.filter(function (it) { return it.kind === state.kind; });
    return list;
  }
  function sorted(cat, list) {
    var s = sortOf(cat);
    if (s === 'distance' || s === 'airport') {
      var from = s === 'airport' ? AIRPORT_PT : state.here;
      var d = new Map(list.map(function (it) { return [it.id, km(from, it)]; }));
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
    // エリア順のとき、キーワードがあれば、入れた言葉そのものに当たるものを先に出す（「泥染め」なら染めの工房が先）
    var terms = SRCH && state.q ? queryTerms() : [], sc = new Map();
    if (terms.length) list.forEach(function (it) { sc.set(it.id, SRCH.score(it.hay, terms)); });
    return list.slice().sort(function (a, b) {
      return (terms.length ? sc.get(b.id) - sc.get(a.id) : 0) || areaOrder(a.area) - areaOrder(b.area) || (a.gord || 0) - (b.gord || 0) || a.ord - b.ord;
    });
  }

  /* ---------- カード ---------- */
  // 詳細の写真が読み込めなかったら、写真の枠ごと隠す（カードの写真は cards.js で外す）
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('ph-img') && t.closest('#detail-photo')) t.closest('#detail-photo').hidden = true;
  }, true);

  /* ---------- さがす画面 ---------- */
  function listHash(cat, area) {
    if (cat === 'stay') return area && area !== 'all' ? '#/area/' + area : '#/';
    return '#/' + cat + (area && area !== 'all' ? '/area/' + area : '');
  }
  function areaName(cat, k) { return k === 'rito' && cat !== 'stay' ? T('加計呂麻島') : SHORT[k]; }
  function btnAreaName(cat, k) { return k === 'rito' ? T('加計呂麻') : SHORT[k]; }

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
    var html = chip('sort-btn', 'sort', SORT_SHORT[wantSort[cat] === 'distance' ? 'distance' : s], wantSort[cat] === 'distance', T('並び替え：{s}（押すと並び方を選べます）', { s: SORT_SHORT[s] })) +
      chip('area-btn', 'pin', state.area === 'all' ? T('エリア') : btnAreaName(cat, state.area), state.area !== 'all', T('エリア：{a}（押すとエリアを選べます）', { a: state.area === 'all' ? T('すべて') : areaName(cat, state.area) }));
    if (cat === 'stay') {
      html += chip('kind-btn', 'bed', state.kind === 'all' || !STAY_TYPE[state.kind] ? T('種類') : STAY_TYPE[state.kind].label, state.kind !== 'all', T('宿の種類：{k}（押すと種類を選べます）', { k: state.kind === 'all' || !STAY_TYPE[state.kind] ? T('すべて') : STAY_TYPE[state.kind].label }));
      html += toggle('data-tg', 'parking', 'parking', T('駐車場'), state.tg.parking) + toggle('data-tg', 'wifi', 'wifi', 'Wi-Fi', state.tg.wifi);
    } else if (cat === 'eat') {
      html += chip('genre-btn', 'food', state.genre === 'all' ? T('ジャンル') : (GENRE_SHORT[state.genre] || T('ジャンル')), state.genre !== 'all', T('ジャンル：{g}（押すとジャンルを選べます）', { g: state.genre === 'all' ? T('すべて') : (GENRE_SHORT[state.genre] || '') }));
    } else if (cat === 'kanko') {
      html += chip('kind-btn', kindIcon(state.kind), state.kind === 'all' ? KK_TEXT.title : CARD.kankoKindLabel(state.kind), state.kind !== 'all', T('{t}：{k}（押すと種類を選べます）', { t: KK_TEXT.title, k: state.kind === 'all' ? KK_TEXT.all : CARD.kankoKindLabel(state.kind) }));
    } else if (cat === 'car') {
      html += toggle('data-tg', 'pickup', 'plane', T('空港送迎'), state.tg.pickup);
    } else if (cat === 'shop') {
      // 種類は1つだけ選べる（もう一度押すと外れる）
      html += CARD.SHOP_KINDS.map(function (k) { return toggle('data-kind', k.key, k.ic, k.label, state.kind === k.key); }).join('');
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
  // 食べるの［ランチ］［夜ご飯］［すべて］：食べるのときだけ出し、押してあるボタンを変えるだけ（描き直さないのでフォーカスも残る）
  function mealMode() { return state.cat === 'eat' && state.meal !== 'all' ? state.meal : null; }
  function renderMeal() {
    var box = $('s-meal');
    box.hidden = state.cat !== 'eat';
    [].forEach.call(box.querySelectorAll('[data-meal]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-meal') === state.meal)); });
  }
  function renderWhere() {
    var guideBtn = '<button type="button" class="s-areamap" id="area-guide-btn" aria-haspopup="dialog" aria-controls="area-dialog">' + icon('map') + T('エリア地図') + '</button>';
    var left;
    if (state.here && onIsland) {
      var g = GUIDE[hereArea];
      left = '<p class="s-here-txt">' + icon('locate') + '<span>' + T('現在地：{a}あたり', { a: '<b>' + esc(hereArea === 'rito' ? T('加計呂麻島ほか') : SHORT[hereArea]) + '</b>' }) + (g ? '<small>' + T('（{x}）', { x: esc(g.brief) }) + '</small>' : '') + '</span></p>';
    } else if (state.here) {
      left = '<p class="s-here-txt">' + icon('locate') + '<span>' + T('現在地は奄美大島の外です') + '</span></p>';
    } else {
      left = '<button type="button" class="s-here" id="here-btn">' + icon('locate') + T('現在地から近い順にする') + '</button>';
    }
    $('s-where').innerHTML = left + guideBtn;
    $('s-where').classList.toggle('is-here', !!state.here);
    renderQuest();
  }
  // 島にいるとき：観光マップのスタンプラリーから「次はここへ行こう！」
  // （まだスタンプを押していない、予約やガイドのいらないスポットのうち、いちばん近いところ。押すと観光マップのそのスポットへ）
  var STAMP_KEY = 'amami-kanko-stamps-v1';
  // お試しモード（?test=1）：現在地を奄美空港にして、島にいるときの画面を島の外から確かめる（スタンプは観光マップのお試しと同じ、このタブだけのもの）
  var TEST = /[?&]test=1(?:&|$)/.test(location.search);
  function stampBook() {
    try { var o = JSON.parse((TEST ? sessionStorage.getItem(STAMP_KEY + '-test') : localStorage.getItem(STAMP_KEY)) || 'null'); return o && o.v === 1 && o.stamps ? o.stamps : {}; } catch (e) { return {}; }
  }
  function bearing(a, b) {
    var toR = Math.PI / 180;
    var y = Math.sin((b.lng - a.lng) * toR) * Math.cos(b.lat * toR);
    var x = Math.cos(a.lat * toR) * Math.sin(b.lat * toR) - Math.sin(a.lat * toR) * Math.cos(b.lat * toR) * Math.cos((b.lng - a.lng) * toR);
    var deg = (Math.atan2(y, x) / toR + 360) % 360;
    return [T('北'), T('北東'), T('東'), T('南東'), T('南'), T('南西'), T('西'), T('北西')][Math.round(deg / 45) % 8];
  }
  // 道のりは直線のおよそ1.4倍、車は時速35kmほど、歩きは分速70mほどとして目安を出す（観光マップと同じ）
  function travel(d) {
    var road = d * 1.4;
    if (road < 1.2) return T('歩いて約{m}分', { m: Math.max(1, Math.round(road * 1000 / 70)) });
    var min = Math.max(1, Math.round(road / 35 * 60));
    return min >= 90 ? T('車で約{t}', { t: T('{h}時間', { h: Math.round(min / 6) / 10 }) }) : T('車で約{m}分', { m: min });
  }
  function renderQuest() {
    var box = $('s-quest');
    if (!box) return;
    box.hidden = true;
    if (!(state.here && onIsland)) { box.innerHTML = ''; return; }
    var D = window.KANKO_DATA;
    if (!D || !ITEMS.kanko) { loadCat('kanko').then(function () { if (view === 'list') renderQuest(); }, function () {}); return; }
    var st = stampBook();
    var rally = D.spots.filter(function (s) { return !s.nostamp; });
    var done = rally.filter(function (s) { return st[s.id] && st[s.id].at; }).length;
    var best = null, bd = Infinity;
    rally.forEach(function (s) {
      var act = s.cat === 'dye' || s.cat === 'retreat' || s.cat === 'nature';
      if ((st[s.id] && st[s.id].at) || (act && s.reserve) || s.guide) return;
      var d = km(state.here, s);
      if (d < bd) { bd = d; best = s; }
    });
    if (!best) { box.innerHTML = ''; return; }
    box.innerHTML = '<a class="s-quest" href="kanko.html' + (TEST ? '?test=1' : '') + '#/spot/' + esc(best.id) + '">' + icon('flag') +
      '<span class="sq-body"><span class="sq-lbl">' + T('次はここへ行こう！') + '<small>' + T('スタンプ {n}/{total}', { n: done, total: rally.length }) + '</small></span>' +
      '<b>' + esc(T(best.name)) + '</b>' +
      '<span class="sq-dist">' + T('{dir}へ {d}', { dir: esc(bearing(state.here, best)), d: esc(fmtKmShort(bd)) }) + '・' + esc(travel(bd)) + '</span></span>' + icon('right') + '</a>';
    box.hidden = false;
  }
  function renderCount(n) {
    var cat = state.cat, parts = [];
    if (mealMode()) parts.push(MEAL_TEXT[state.meal]);
    if (cat === 'kanko' && state.kind !== 'all') parts.push(CARD.kankoKindLabel(state.kind));
    if (cat === 'stay' && STAY_TYPE[state.kind]) parts.push(STAY_TYPE[state.kind].label);
    if (cat === 'shop' && state.kind !== 'all' && CARD.SHOP_KIND[state.kind]) parts.push(CARD.SHOP_KIND[state.kind].label);
    if (state.area !== 'all') parts.push(areaName(cat, state.area));
    parts.push(sortName(sortOf(cat)));
    $('s-count').innerHTML = I18N.TC('count', '{n}件', { n: '<b>' + n + '</b>' }) + '<span>' + esc(SEP + parts.join(SEP)) + '</span>';
    var q = state.q.trim();
    $('cb-list').innerHTML = q ? '<li><button type="button" class="cb-pill" data-clear="q" aria-label="' + T('キーワード「{q}」を外す', { q: esc(q) }) + '">' +
      T('「{q}」', { q: esc(q) }) + '<span class="cb-x" aria-hidden="true">×</span></button></li>' : '';
  }

  function renderList() {
    var cat = state.cat;
    renderTabs();
    renderMeal();
    renderChips();
    renderWhere();
    if (!ITEMS[cat]) {
      $('s-count').innerHTML = '';
      $('results').innerHTML = '<p class="s-loading" role="status">' + T('読み込んでいます…') + '</p>';
      loadCat(cat).then(function () { if (view === 'list' && state.cat === cat) renderList(); }, function () {
        if (state.cat === cat) $('results').innerHTML = '<p class="empty">' + T('読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。') + '</p>';
      });
      return;
    }
    var list = sorted(cat, filtered(cat));
    lastList = list;
    page = Math.min(Math.max(1, page), Math.max(1, Math.ceil(list.length / PAGE)));
    renderCount(list.length);
    var html;
    if (!list.length) {
      var terms = queryTerms(), other = terms.length ? CAT_KEYS.filter(function (c) { return c !== cat && ITEMS[c] && baseList(c, terms, 'all').length; }) : [];
      html = '<div class="empty"><p>' + T('条件に合う{noun}が見つかりませんでした。', { noun: CATS[cat].noun }) + '</p>' +
        (other.length ? '<p class="s-other">' + other.map(function (c) {
          return '<a class="s-other-btn" href="' + listHash(c, 'all') + '">' + icon(CATS[c].ic) + T('「{q}」は{cat}に{n}件', { q: esc(state.q.trim()), cat: CATS[c].label, n: baseList(c, terms, 'all').length }) + '</a>';
        }).join('') + '</p>' : '<p>' + T('エリアや絞り込み、キーワードを変えてお試しください。') + '</p>') + '</div>';
    } else {
      // ほかのタブにも当たりがあれば、いちばん上に「「ビーチ」は泊まるに7件」のボタンを出す
      var qt = queryTerms(), more = qt.length && page === 1 ? CAT_KEYS.filter(function (c) { return c !== cat && ITEMS[c] && baseList(c, qt, 'all').length; }) : [];
      html = (more.length ? '<p class="s-other s-other-top">' + more.map(function (c) {
          return '<a class="s-other-btn" href="' + listHash(c, 'all') + '">' + icon(CATS[c].ic) + T('「{q}」は{cat}に{n}件', { q: esc(state.q.trim()), cat: CATS[c].label, n: baseList(c, qt, 'all').length }) + '</a>';
        }).join('') + '</p>' : '') +
        '<div class="r-list" id="r-list">' + list.slice((page - 1) * PAGE, page * PAGE).map(function (it) { return card(it, distOf(it), { meal: mealMode() }); }).join('') + '</div>' +
        '<nav class="pager" id="pager" aria-label="' + PAGER_TEXT.nav + '"></nav>' +
        (cat === 'sake' ? '<p class="sx-go"><a class="sx-go-btn" href="sake.html#/islands">' + icon('sake') + '<span>' + SAKE_ISLES_TEXT + '</span>' + icon('right', 'icon sx-go-r') + '</a></p>' : '');
    }
    $('results').innerHTML = html;
    renderPager();
  }
  // ページ番号の並び：7ページまでは全部、それより多いときは 1 … 前 今 次 … 最後
  function pageNums(cur, n) {
    var out = [], i;
    if (n <= 7) { for (i = 1; i <= n; i++) out.push(i); return out; }
    var a = Math.max(2, cur - 1), b = Math.min(n - 1, cur + 1);
    if (cur <= 3) { a = 2; b = 4; }
    if (cur >= n - 2) { a = n - 3; b = n - 1; }
    out.push(1);
    if (a > 2) out.push(0);
    for (i = a; i <= b; i++) out.push(i);
    if (b < n - 1) out.push(0);
    out.push(n);
    return out;
  }
  // 一覧の下のページ切り替えと、何件目を出しているか
  function renderPager() {
    var box = $('pager');
    if (!box) return;
    var total = lastList.length, pages = Math.ceil(total / PAGE);
    var from = (page - 1) * PAGE + 1, to = Math.min(total, page * PAGE);
    var note = '<p class="more-note">' + (pages > 1 ? ptx('range', { total: total, from: from, to: to }) : ptx('all', { total: total })) + '</p>';
    if (pages <= 1) { box.innerHTML = note; return; }
    var step = function (cls, n, ic, label, off) {
      return '<button type="button" class="pg-step ' + cls + '" data-page="' + n + '"' + (off ? ' disabled' : '') + '>' +
        (cls === 'pg-prev' ? icon(ic) + '<span>' + label + '</span>' : '<span>' + label + '</span>' + icon(ic)) + '</button>';
    };
    box.innerHTML = '<ol class="pg-nums">' + pageNums(page, pages).map(function (n) {
        if (!n) return '<li class="pg-gap" aria-hidden="true">…</li>';
        return '<li><button type="button" class="pg-n" data-page="' + n + '" aria-label="' + ptx('pageOf', { n: n }) + '"' + (n === page ? ' aria-current="page"' : '') + '>' + n + '</button></li>';
      }).join('') + '</ol>' +
      step('pg-prev', page - 1, 'left', PAGER_TEXT.prev, page <= 1) +
      step('pg-next', page + 1, 'right', PAGER_TEXT.next, page >= pages) + note;
  }
  function goPage(n) {
    var pages = Math.max(1, Math.ceil(lastList.length / PAGE));
    n = Math.min(Math.max(1, n), pages);
    if (n === page) return;
    page = n;
    renderList();
    toListTop();
    var link = document.querySelector('#r-list .rc-name a');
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
        .on('click', function () { location.hash = '#/stay/' + n.f.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    detailMain = L.marker([f.lat, f.lng], { icon: mainPin(), title: T(f.name), alt: T(f.name), zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(T(f.name)) + '</div><a class="pop-link" href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + T('Googleマップで開く') + ' ›</a>')
      .addTo(detailMap);
    detailMap.setView([f.lat, f.lng], f.geoLevel === 'block' ? 16 : 14);
  }

  /* ---------- 宿の詳細 ---------- */
  function infoRow(label, html) { return '<div class="info-row"><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }
  var AMEN_SRC = { official: T('宿の公式サイト'), rakuten: T('楽天トラベル'), jalan: T('じゃらんnet'), pub: T('観光協会・町村のページ'), agoda: 'Agoda', trip: 'Trip.com', stayjapan: 'STAY JAPAN', asat: T('ASATレンタカーの宿泊パックのページ'), airbnb: 'Airbnb', expedia: 'Expedia', booking: 'Booking.com', ltike: T('ローチケ旅行'), gmap: T('Googleマップの宿の情報'), fb: T('宿のFacebook'), head: T('出どころ：'), asOf: T('（2026年12月に確認）') };
  var AMEN_TEXT = { parkingMixed: T('駐車場：サイトによって書きが違うため、宿へご確認ください'), unknown: T('宿にご確認ください') };
  function amenRow(f) {
    var m = amenOf(f), parts = [];
    function yn(v) { return v === true ? T('あり') : v === false ? T('なし') : null; }
    if (yn(m.parking)) parts.push(T('駐車場：{v}', { v: yn(m.parking) }) + (m.parking && m.parkingNote ? T('（{x}）', { x: esc(T(m.parkingNote)) }) : ''));
    else if (m.parking === 'mixed') parts.push(esc(AMEN_TEXT.parkingMixed));
    if (m.net === 'wifi') parts.push(T('Wi-Fi：あり'));
    else if (m.net === 'net') parts.push(T('インターネット環境：あり'));
    else if (m.net === false) parts.push(T('Wi-Fi・インターネット：なし'));
    if (yn(m.breakfast)) parts.push(T('朝食：{v}', { v: yn(m.breakfast) }));
    var src = (m.src || []).map(function (k) { return AMEN_SRC[k]; }).filter(Boolean);
    return parts.length ? infoRow(T('設備'), parts.join('<br>') +
      (src.length ? '<small>' + esc(AMEN_SRC.head + src.join(SEP) + AMEN_SRC.asOf) + '</small>' : '') +
      '<small>' + T('変わることがあるため、予約の前に施設へご確認ください') + '</small>') : infoRow(T('設備'), esc(AMEN_TEXT.unknown));
  }
  function renderDetailPhoto(f) {
    var fig = $('detail-photo'), p = photoOf(f), sns = !p && (CARD.snsOf(f.sns) || CARD.snsOf(f.url));
    if (sns) { CARD.showSns(fig, f.name, sns, 'stay'); return; }
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    // 出どころの名前「◯◯ 公式サイト」は、宿の名前を訳して「◯◯ official website」のようにする
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + T('{n}の写真', { n: esc(T(f.name)) }) + '" decoding="async">' +
      morePhotos(f, p) +
      '<figcaption>' + photoCap(f, p) + '</figcaption>';
    fig.hidden = false;
  }
  function photoCap(f, p) {
    var page = safeUrl(p.page);
    var cr = p.credit || f.name + ' 公式サイト', crm = / 公式サイト$/.test(cr) && !I18N.has(cr) ? T('{n} 公式サイト', { n: T(cr.replace(/ 公式サイト$/, '')) }) : T(cr);
    return T('写真：{c}より', { c: page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(crm) + '</a>' : esc(p.credit ? crm : '') });
  }
  // 写真が何枚かある宿は、大きい写真の下に小さく並べ、押すとその写真と出どころに切り替える
  function morePhotos(f, p) {
    var list = [p].concat(p.more || []).filter(function (q) { return q && /^assets\/photos\/[a-z0-9-]+\.jpg$/.test(q.src || ''); });
    if (list.length < 2) return '';
    var alt = T('{n}の写真', { n: T(f.name) });
    return '<div class="ph-more">' + list.map(function (q, i) {
      return '<button type="button" class="ph-thumb' + (i ? '' : ' is-on') + '" data-src="' + esc(q.src) + '" data-cap="' + esc(photoCap(f, q)) + '" aria-label="' + esc(alt + ' ' + (i + 1)) + '"' + (i ? '' : ' aria-pressed="true"') + '>' +
        '<img src="' + esc(q.src) + '" alt="" loading="lazy" decoding="async"></button>';
    }).join('') + '</div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#detail-photo .ph-thumb');
    if (!b) return;
    var fig = b.closest('#detail-photo'), big = fig.querySelector(':scope > img.ph-img'), cap = fig.querySelector(':scope > figcaption');
    if (big) big.src = b.getAttribute('data-src');
    if (cap) cap.innerHTML = b.getAttribute('data-cap');
    fig.querySelectorAll('.ph-thumb').forEach(function (x) { x.classList.toggle('is-on', x === b); x.removeAttribute('aria-pressed'); });
    b.setAttribute('aria-pressed', 'true');
  });
  /* 宿ごとの情報の出どころ（洗い直しで足した宿だけが持つ） */
  function srcRow(f) {
    if (!f.src || !f.src.length) return '';
    var links = f.src.map(function (s) {
      var u = safeUrl(s.url);
      return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(T(s.name)) + '</a>' : esc(T(s.name));
    });
    return infoRow(T('出典'), links.join('<br>') + (f.asOf ? '<small>' + T('{d}に確認', { d: esc(I18N.date(f.asOf)) }) + '</small>' : ''));
  }
  function renderDetail(f) {
    var a = AREA[f.area];
    var url = safeUrl(f.url);
    var linkLabel = url ? (LINK_LABEL[f.linkType] || T('WEBサイト')) : null;
    var priceKnown = f.priceValue != null;
    var it = ITEMS.stay[INDEX.get(f.id)];
    // ［Googleマップ］［ルート］は住所のすぐ横に置く（上の住所の行と、くわしい情報の「所在地」）
    var routeBtn = CARD.addrBtns(it);

    $('detail-head').innerHTML =
      '<p class="d-kind">' + icon('bed') + (stayType(f) ? esc(stayType(f).label) : I18N.TC('kind', '宿')) + '<span class="d-sep" aria-hidden="true">｜</span><a href="#/area/' + esc(f.area) + '">' + esc(place(f)) + '</a></p>' +
      '<h1 class="detail-name">' + esc(T(f.name)) + '</h1>' +
      // 英語などの画面では、名前の下に日本語の名前も（看板・宿の人に見せられるように）
      (I18N.orig(f.name) ? '<p class="detail-ja" lang="ja">' + esc(I18N.orig(f.name)) + '</p>' : '') +
      (priceKnown
        ? '<p class="d-price"><b>' + esc(I18N.price(f.price)) + '</b><small>' + (f.priceAsOf ? T('／大人2名・1泊の合計（税込の目安・{d}調べ）', { d: esc(I18N.date(f.priceAsOf)) }) : T('／大人2名・1泊の合計（税込の目安）')) + '</small></p>'
        : '<p class="d-price is-none">' + T('料金は宿に電話でご確認ください') + '</p>') +
      '<div class="d-acts">' +
        (f.tel ? '<a class="rc-btn rc-tel" href="' + esc(telHref(f.tel)) + '">' + icon('tel') + T('電話する') + '<span class="d-telno">' + esc(T(f.tel)) + '</span></a>' : '') +
        (FAV ? FAV.big('stay', f.id) : '') +
        (window.AmamiShare ? AmamiShare.btn(T(f.name)) : '') +
      '</div>' +
      '<ul class="detail-facts">' +
        (f.notice ? '<li class="caution">' + icon('alert') + '<span>' + esc(T(f.notice)) + '</span></li>' : '') +
        '<li class="d-addr">' + icon('pin') + '<span class="d-addr-t">' + CARD.addrHtml(addrText(f)) + '</span>' + routeBtn + '</li>' +
        (url
          ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a></li>'
          : '<li>' + icon('web') + '<span>' + T('WEBサイト：掲載なし') + '</span></li>') +
        CARD.snsFact(CARD.snsExtra(f)) +
      '</ul>' +
      '<p class="detail-lead">' + T('{a}の宿泊施設です。料金は大人2名で1泊したときの合計の目安（税込）で、時期や部屋タイプによって変わります。予約・最新情報は施設へ直接ご確認ください。', { a: esc(T(a.label)) }) + '</p>';

    $('info-grid').innerHTML =
      infoRow(T('住所'), '<div class="addr-route"><span>' + CARD.addrHtml(addrText(f)) + '</span>' + routeBtn + '</div>') +
      infoRow(I18N.TC('row', '電話'), f.tel ? '<a href="' + esc(telHref(f.tel)) + '">' + esc(T(f.tel)) + '</a>' : T('掲載なし')) +
      infoRow(T('種類'), stayType(f) ? esc(stayType(f).label) + '<small>' + esc((f.priceValue == null && (f.type === 'villa' || f.type === 'house')) ? T('建物をまるごと貸す宿。料金が分からないため、宿の名前と公式サイトで分けた') : (stayType(f).note || T('宿の公式サイト・予約サイト・町のページで調べた目安'))) + '</small>' : T('確認中')) +
      infoRow(T('最低料金'), priceKnown
        ? esc(I18N.price(f.price)) + '<small>' + T('大人2名・1泊の合計・税込の目安') + '</small>' + perPerson(f) + (f.priceAsOf ? '<small>' + T('{d}に調べた料金です', { d: esc(I18N.date(f.priceAsOf)) }) + '</small>' : '') + (f.priceNote ? '<small>' + T('料金の出どころ：{s}', { s: safeUrl(f.priceSrc) ? '<a href="' + esc(safeUrl(f.priceSrc)) + '" target="_blank" rel="noopener">' + esc(T(f.priceNote)) + '</a>' : esc(T(f.priceNote)) }) + '</small>' : '')
        : esc(f.price ? I18N.price(f.price) : T('掲載なし')) + '<small>' + T('宿に電話でご確認ください') + '</small>') +
      amenRow(f) +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(linkLabel) + '</a><small>' + esc(shortUrl(url)) + '</small>' : T('掲載なし')) +
      CARD.snsInfo(CARD.snsExtra(f), infoRow) +
      infoRow(T('エリア'), '<a href="#/area/' + esc(f.area) + '">' + esc(T(a.label)) + '</a>' + (f.island ? '<small>' + esc(T(f.island)) + '</small>' : '') + (GUIDE[f.area] ? '<small>' + esc(GUIDE[f.area].time) + '</small>' : '')) +
      infoRow(T('地図'), '<a href="' + esc(gmaps(f)) + '" target="_blank" rel="noopener">' + T('Googleマップで開く') + '</a><small>' +
        (f.geoLevel === 'block' ? T('ピン位置：住所の番地付近（目安）') : T('ピン位置：集落の中心あたり（目安）')) + '</small>') +
      srcRow(f);

    var near = FAC.filter(function (g) { return g.id !== f.id; })
      .map(function (g) { return { f: g, d: km(f, g) }; })
      .sort(function (x, y) { return x.d - y.d || INDEX.get(x.f.id) - INDEX.get(y.f.id); })
      .slice(0, 6);
    $('nearby').innerHTML = near.map(function (n) {
      return card(ITEMS.stay[INDEX.get(n.f.id)], T('ここから{d}', { d: fmtKmShort(n.d) }));
    }).join('');

    $('detail-map-note').textContent = f.geoLevel === 'block'
      ? T('ピンは住所の番地付近です（目安）。小さな点は近くの宿泊施設です。')
      : T('ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで開く」でご確認ください。');
    return near;
  }

  /* ---------- お気に入り ---------- */
  if (FAV) FAV.register('stay', function (id) {
    var f = BY_ID.get(id), p = f && photoOf(f);
    // お気に入りに保存する説明は日本語のまま（お気に入りのページで、その時の言葉に置きかえる）
    return f && { name: f.name, sub: (f.island || SHORT_JA[f.area] + 'エリア') + (f.priceValue != null ? '・' + f.price + '／2名1泊' : ''), img: p ? p.src : '', href: 'index.html#/stay/' + f.id };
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
        '<span class="ad-name">' + esc(SHORT[g.key]) + '<small>' + esc(T(AREA[g.key].label)) + '</small></span>' +
        '<span class="ad-where">' + esc(g.where) + '</span>' +
        '<span class="ad-time">' + icon('car') + esc(g.time) + '</span>' +
        '<span class="ad-go">' + (g.key === 'rito' ? T('この島々の{noun}を見る（{n}件）', { noun: CATS[cat].noun, n: n }) : T('このエリアの{noun}を見る（{n}件）', { noun: CATS[cat].noun, n: n })) + icon('right') + '</span>' +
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
    // 地点には小さな点を置き、名前の札は点の横に出す（向きは重ならないように自動で選ぶ）
    L.marker(AIRPORT, {
      icon: L.divIcon({ className: 'pin-icon', html: '<span class="ad-pt ad-pt-air"><span class="ad-dot"></span><span class="ad-airport">' + icon('plane') + esc(I18N.TC('map', '奄美空港')) + '</span></span>', iconSize: null }),
      interactive: false, keyboard: false, zIndexOffset: 500
    }).addTo(areaMap);
    AREA_GUIDE.forEach(function (g) {
      L.marker(g.pos, {
        icon: L.divIcon({ className: 'pin-icon', html: '<span class="ad-pt"><span class="ad-dot"></span><span class="ad-label" data-area="' + g.key + '">' + esc(SHORT[g.key]) + '</span></span>', iconSize: null }),
        title: T('{a}を見る', { a: SHORT[g.key] }), alt: T('{a}を見る', { a: SHORT[g.key] }), riseOnHover: true
      }).on('click', function () { pickArea(g.key); }).addTo(areaMap);
    });
    areaMap.fitBounds(L.latLngBounds(AREA_GUIDE.map(function (g) { return g.pos; }).concat([AIRPORT])), { paddingTopLeft: [40, 30], paddingBottomRight: [40, 30] });
    areaMap.on('zoomend moveend resize', layoutAreaLabels);
    layoutAreaLabels();
  }
  // 名前の札の向きを決める：右・左・上・下・ななめの8通りの置き場所を測り、
  // 地図のふちからはみ出さず、ほかの札や点と重ならない組み合わせを選ぶ（まず順に決め、そのあと何回か見直す）
  var LABEL_DIRS = ['r', 'l', 't', 'b', 'tr', 'tl', 'br', 'bl'];
  function layoutAreaLabels() {
    if (!areaMap) return;
    var box = areaMap.getContainer().getBoundingClientRect();
    if (!box.width) return;
    var pts = Array.prototype.slice.call(areaMap.getContainer().querySelectorAll('.ad-pt'));
    function rectOf(el) { var r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }
    var dots = pts.map(function (pt) { return rectOf(pt.querySelector('.ad-dot')); });
    // それぞれの札について、8通りの置き場所を測っておく
    var cand = pts.map(function (pt) {
      var lab = pt.querySelector('.ad-label, .ad-airport');
      return LABEL_DIRS.map(function (d) { pt.setAttribute('data-dir', d); return rectOf(lab); });
    });
    var GAP = 3;
    function overlap(a, c) { return Math.max(0, Math.min(a.r, c.r) - Math.max(a.l, c.l) + GAP) * Math.max(0, Math.min(a.b, c.b) - Math.max(a.t, c.t) + GAP); }
    function cost(k, d, pick) {
      var a = cand[k][d];
      var c = (Math.max(0, box.left + 4 - a.l) + Math.max(0, a.r - box.right + 4) + Math.max(0, box.top + 4 - a.t) + Math.max(0, a.b - box.bottom + 4)) * 60 + d; // 同じなら先の向き
      dots.forEach(function (o) { c += overlap(a, o) * 4; }); // 点を隠すのはなるべく避ける
      pick.forEach(function (pd, m) { if (m !== k && pd != null) c += overlap(a, cand[m][pd]); });
      return c;
    }
    var pick = pts.map(function () { return null; });
    function bestFor(k) { var b = 0, bc = Infinity; for (var d = 0; d < LABEL_DIRS.length; d++) { var c = cost(k, d, pick); if (c < bc) { bc = c; b = d; } } return b; }
    pts.forEach(function (pt, k) { pick[k] = bestFor(k); });
    for (var pass = 0; pass < 6; pass++) {
      var moved = false;
      pts.forEach(function (pt, k) { var d = bestFor(k); if (d !== pick[k]) { pick[k] = d; moved = true; } });
      if (!moved) break;
    }
    pts.forEach(function (pt, k) { pt.setAttribute('data-dir', LABEL_DIRS[pick[k]]); });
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
      (n != null ? '<span class="sh-n">' + T('{n}件', { n: n }) + '</span>' : '') + icon('check', 'icon sh-ck') + '</button></li>';
  }
  function renderAreaSheet() {
    var cat = state.cat, all = ITEMS[cat] || [], terms = queryTerms();
    var rows = [opt('data-area', 'all', T('すべてのエリア'), '', baseList(cat, terms, 'all').length, state.area === 'all')];
    AREA_GUIDE.forEach(function (g) {
      if (!all.some(function (it) { return it.area === g.key; })) return;
      rows.push(opt('data-area', g.key, areaName(cat, g.key), T('{a}／{b}', { a: g.brief, b: g.near }), baseList(cat, terms, g.key).length, state.area === g.key));
    });
    $('as-list').innerHTML = rows.join('');
  }
  function renderSortSheet() {
    var cat = state.cat, cur = wantSort[cat];
    $('ss-list').innerHTML = CATS[cat].sorts.map(function (s) {
      return opt('data-sort', s, sortName(s), SORT_SUB[s] || '', null, cur === s, SORT_IC[s]);
    }).join('');
  }
  function renderGenreSheet() {
    var all = baseList('eat', queryTerms(), state.area);
    $('gs-list').innerHTML = [opt('data-genre', 'all', T('すべてのジャンル'), '', all.length, state.genre === 'all')].concat(genres().map(function (g) {
      return opt('data-genre', g.key, T(g.label), '', all.filter(function (it) { return it.genre === g.key; }).length, state.genre === g.key);
    })).join('');
  }

  // 観光の［種類］：観光スポット8種・体験5種（見出しで分ける）
  var KK_TEXT = CARD.KANKO_KIND_TEXT;
  function kindIcon(kind) {
    var k = CARD.KANKO_KINDS.filter(function (x) { return x.key === kind; })[0];
    return k ? k.ic : kind === 'act' ? 'backpack' : 'flag';
  }
  function renderKindSheet() {
    if (state.cat === 'stay') return renderStayTypeSheet();
    $('ks-title').innerHTML = icon('flag') + esc(KK_TEXT.title);
    var all = baseList('kanko', queryTerms(), state.area);
    function n(kind) { return all.filter(function (it) { return CARD.kankoKindMatch(it, kind); }).length; }
    function row(kind, label, ic) { return opt('data-kkind', kind, label, '', n(kind), state.kind === kind, ic); }
    function grp(g, allKey, allLabel, head) {
      return ['<li class="sh-sec" role="presentation">' + esc(head) + '</li>', row(allKey, allLabel, g === 'act' ? 'backpack' : 'flag')]
        .concat(CARD.KANKO_KINDS.filter(function (k) { return k.grp === g; }).map(function (k) { return row(k.key, k.label, k.ic); }));
    }
    $('ks-list').innerHTML = [row('all', KK_TEXT.all, '')]
      .concat(grp('spot', 'spot', KK_TEXT.spotAll, KK_TEXT.spot), grp('act', 'act', KK_TEXT.actAll, KK_TEXT.act)).join('');
  }

  // 宿の種類：今のエリア・キーワードで1軒もない種類は出さない
  function renderStayTypeSheet() {
    $('ks-title').innerHTML = icon('bed') + esc(T('宿の種類'));
    var all = baseList('stay', queryTerms(), state.area);
    function n(k) { return all.filter(function (it) { return it.kind === k; }).length; }
    $('ks-list').innerHTML = [opt('data-kkind', 'all', T('すべて'), '', all.length, state.kind === 'all')]
      .concat(STAY_TYPES.filter(function (t) { return n(t.key) || state.kind === t.key; }).map(function (t) { return opt('data-kkind', t.key, t.label, '', n(t.key), state.kind === t.key); }))
      .concat(['<li class="sh-note" role="presentation">' + esc(T('種類は宿の公式サイト・予約サイト・町のページで調べた目安です。分からなかった宿は「すべて」にだけ出ます。')) + '</li>']).join('');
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
    if (state.cat !== cat) { state.genre = 'all'; state.kind = 'all'; state.meal = 'all'; }
    state.cat = cat;
    state.area = area;
    view = 'list';
    show('list');
    lastListHash = listHash(cat, area);
    var c = CATS[cat];
    var title = area !== 'all' ? T('{a}の{noun}｜{site}', { a: areaName(cat, area), noun: c.noun, site: SITE }) : T('{noun}｜{site}', { noun: c.noun, site: SITE });
    document.title = title.charAt(0).toUpperCase() + title.slice(1); // 英語などで「places to stay」→「Places to stay」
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
    document.title = T('{n}｜奄美大島の宿', { n: T(f.name) });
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
    m = h.match(/^\/(eat|kanko|sake|car|shop)(?:\/area\/([a-z]+))?\/?$/);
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
    if (TEST) { setHere({ coords: { latitude: 28.4306, longitude: 129.7125 } }); renderChips(); resetShown(); renderList(); toListTop(); return; }
    if (!('geolocation' in navigator)) return fallback(T(I18N.inApp ? 'この端末では現在地を使えません。' : 'この端末・ブラウザでは現在地を使えません。'));
    sortStatus(T('現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）'));
    renderChips();
    navigator.geolocation.getCurrentPosition(function (p) {
      setHere(p);
      sortStatus(onIsland ? '' : T('現在地が奄美大島から離れているため、距離は島に着いてからの目安にお使いください。'));
      resetShown();
      renderList();
      toListTop();
    }, function (err) {
      fallback(err.code === 1
        ? T(I18N.inApp ? '位置情報の利用が許可されなかったため、近い順にできませんでした。使うには、スマホの設定でこのアプリの位置情報を許可してください。' : '位置情報の利用が許可されなかったため、近い順にできませんでした。使うには、ブラウザの設定でこのページの位置情報を許可してください。')
        : T('現在地を確認できませんでした。少し待ってから、もう一度お試しください。'));
    }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
  }
  if (TEST) {
    setHere({ coords: { latitude: 28.4306, longitude: 129.7125 } });
    if (!sortChosen) CAT_KEYS.forEach(function (c) { wantSort[c] = 'distance'; });
    $('main').insertAdjacentHTML('afterbegin', '<div class="test-banner" role="note"><b>お試しモード</b><span>現在地を奄美空港にしています（島にいるときの画面を試せます）。</span><a href="index.html">お試しを終える</a></div>');
  }
  // 位置情報をすでに許可してもらっている端末では、島にいれば最初から近い順にする（新たな許可は求めない）
  else if (navigator.permissions && navigator.permissions.query && 'geolocation' in navigator) {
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
    timer = setTimeout(function () {
      state.q = v; resetShown(); renderList();
      loadAll().then(function () { if (state.q === v) autoCat(); });
    }, 120);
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
    if (b.id === 'kind-btn') { renderKindSheet(); return openSheet($('kind-sheet'), b); }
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
  $('s-meal').addEventListener('click', function (e) {
    var b = e.target.closest('[data-meal]');
    if (!b || b.getAttribute('data-meal') === state.meal) return;
    state.meal = b.getAttribute('data-meal');
    resetShown(); renderList();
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
  $('ks-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-kkind]');
    if (!b) return;
    state.kind = b.getAttribute('data-kkind');
    closeSheet($('kind-sheet'));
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
    var where = state.area === 'all' ? T('すべてのエリア') : areaName(cat, state.area);
    var items = lastList.map(function (it) {
      var d = distOf(it);
      return {
        name: it.name, href: it.href, lat: it.lat, lng: it.lng,
        place: it.place, sub: [it.mapSub, d ? T('現在地から{d}', { d: d }) : ''].filter(Boolean).join(SEP) || null,
        price: it.price || null, priceNote: it.price ? T('／2名1泊') + (it.priceAsOf ? SEP + T('{d}調べ', { d: I18N.date(it.priceAsOf) }) : '') : null,
        photo: it.photo ? it.photo.src : null, tel: it.tel
      };
    });
    window.AmamiListMap.open({
      title: mealMode() ? T('{where}の{meal}の{noun} {n}件', { where: where, meal: MEAL_TEXT[state.meal], noun: c.noun, n: items.length }) : T('{where}の{noun} {n}件', { where: where, noun: c.noun, n: items.length }),
      note: T('数字は同じ場所にある{noun}の数です。ピンを押すと、その場所の{noun}が下に出ます。ピンは住所から割り出した目安の位置です。', { noun: c.noun }),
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
    var pg = e.target.closest('#pager [data-page]');
    if (pg && !pg.disabled) goPage(+pg.getAttribute('data-page'));
    if (e.target.closest('.s-other-btn')) tabFocus = true;
  });
  // 下のメニューの［さがす］：さがす画面にいるときは、いちばん上へ
  document.querySelector('.ah-nav a[aria-current="page"]').addEventListener('click', function (e) {
    if (view !== 'list' || location.hash.replace(/^#/, '').indexOf('/stay/') === 0) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ほかのページ（食べる・観光・酒蔵の詳細ほか）から戻ってきたとき、条件と位置を元に戻す
  var SKEY = 'amami-search-v1';
  window.addEventListener('pagehide', function () {
    if (view !== 'list') return;
    try {
      sessionStorage.setItem(SKEY, JSON.stringify({ hash: location.hash, q: state.q, sort: wantSort, chosen: sortChosen, tg: state.tg, genre: state.genre, kind: state.kind, meal: state.meal, page: page, y: window.scrollY, t: Date.now() }));
    } catch (e) { /* 保存できなくてもよい */ }
  });
  function restore() {
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    // ブラウザの「戻る」か、ほかのページの「一覧にもどる」・下の［さがす］で来たときだけ（appnav.js）
    var back = false;
    try { back = sessionStorage.getItem('amami-search-back') === '1'; sessionStorage.removeItem('amami-search-back'); } catch (e) { /* なくてもよい */ }
    if (!back && (!nav || nav.type !== 'back_forward')) return null;
    try {
      var s = JSON.parse(sessionStorage.getItem(SKEY));
      if (!s || s.hash !== location.hash || Date.now() - s.t > 3600000) return null;
      state.q = String(s.q || ''); $('q').value = state.q;
      CAT_KEYS.forEach(function (c) { if (CATS[c].sorts.indexOf(s.sort[c]) >= 0) wantSort[c] = s.sort[c]; });
      sortChosen = !!s.chosen;
      ['parking', 'wifi'].forEach(function (k) { state.tg[k] = !!(s.tg && s.tg[k]); });
      state.genre = typeof s.genre === 'string' ? s.genre : 'all';
      state.kind = typeof s.kind === 'string' && (s.kind === 'spot' || s.kind === 'act' || CARD.kankoKindLabel(s.kind) || CARD.SHOP_KIND[s.kind]) ? s.kind : 'all';
      state.meal = s.meal === 'lunch' || s.meal === 'dinner' ? s.meal : 'all';
      return s;
    } catch (e) { return null; }
  }

  window.addEventListener('hashchange', route);
  var saved = restore();
  var keepGenre = state.genre, keepKind = state.kind, keepMeal = state.meal;
  route();
  if (saved) {
    state.genre = keepGenre; state.kind = keepKind; state.meal = keepMeal;
    var cat = state.cat;
    var again = function () { page = Math.max(1, +saved.page || 1); renderList(); window.scrollTo(0, saved.y || 0); };
    if (ITEMS[cat]) again(); else loadCat(cat).then(again, function () {});
  }
  // 最初の表示のあと、ほかの種類のデータを読んでおく（タブの件数と、キーワード検索のため）
  setTimeout(function () { loadAll().then(function () { if (view === 'list') renderTabs(); }); }, 600);
})();
