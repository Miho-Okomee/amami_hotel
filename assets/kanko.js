/* 奄美大島 観光マップ — 一覧（スタンプ帳）・詳細・地図・GPSスタンプラリー
   スタンプはこの端末の localStorage にだけ保存し、位置情報はどこにも送らない */
(function () {
  'use strict';

  // 言葉：T('日本語') で今の言葉に（assets/i18n.js）。tx は「訳があるときだけ」訳を返す（検索用に足す）
  var I18N = window.I18N || { lang: 'ja', T: function (s) { return s; }, has: function () { return false; }, orig: function () { return ''; }, date: function (s) { return s; }, price: function (s) { return s; }, ja: '' };
  var T = I18N.T;
  function tx(s) { return I18N.has(s) ? T(s) : ''; }

  var D = window.KANKO_DATA;
  var SP = D.spots;
  var IK = window.IKIMONO_DATA ? window.IKIMONO_DATA.species : [];
  var IK_PHOTOS = window.IKIMONO_PHOTOS || {};
  var IK_BY_ID = new Map(IK.map(function (s) { return [s.id, s]; }));
  var IK_GROUP = {};
  if (window.IKIMONO_DATA) window.IKIMONO_DATA.groups.forEach(function (g) { IK_GROUP[g.key] = g; });

  var AREAS = D.areas.filter(function (a) { return SP.some(function (s) { return s.area === a.key; }); });
  var AREA = {};
  AREAS.forEach(function (a) { AREA[a.key] = a; });
  var CAT = D.cats;
  var BY_ID = new Map(SP.map(function (s) { return [s.id, s]; }));
  var INDEX = new Map(SP.map(function (s, i) { return [s.id, i]; }));
  var TILE_URL = 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png';
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">' + T('地理院タイル') + '</a>';
  var SITE = T('奄美大島 観光マップ');
  var CARD = window.AmamiCard, NAV = window.AmamiNav;
  var ITEMS = CARD ? CARD.build.kanko() : []; // 詳細の「近くのスポット」のカード用（さがす画面と同じ形）
  var KEY = 'amami-kanko-stamps-v1';
  // お試しモード（アドレスの後ろに ?test=1）：島の外からでも、スタンプ・クエスト・演出・効果音を試せる。
  // 現在地は奄美空港にいることにし、距離に関係なくスタンプを押せる。押したスタンプは試し用で、本物のスタンプ帳とは分けて
  // このタブの中だけに置く（タブを閉じると消える）。作った人が確かめるための道具なので、帯の文は日本語だけ
  var TEST = /[?&]test=1(?:&|$)/.test(location.search);
  var TEST_HERE = { lat: 28.4306, lng: 129.7125 };
  var BOOK_KEY = TEST ? KEY + '-test' : KEY;
  function store() { return TEST ? window.sessionStorage : window.localStorage; }
  // スタンプラリーの対象（nostamp の場所は、位置が住所からの目安なので対象外。一覧と地図にだけ出す）
  var RALLY = SP.filter(function (s) { return !s.nostamp; });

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
  function telHref(t) { return 'tel:' + String(t).replace(/[（(].*$/, '').replace(/\/.*$/, '').replace(/[^0-9+]/g, ''); }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−・（）()]/g, ''); }
  function kata2hira(s) { return String(s || '').replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function bearing(a, b) {
    var toR = Math.PI / 180;
    var y = Math.sin((b.lng - a.lng) * toR) * Math.cos(b.lat * toR);
    var x = Math.cos(a.lat * toR) * Math.sin(b.lat * toR) - Math.sin(a.lat * toR) * Math.cos(b.lat * toR) * Math.cos((b.lng - a.lng) * toR);
    var deg = (Math.atan2(y, x) / toR + 360) % 360;
    return [T('北'), T('北東'), T('東'), T('南東'), T('南'), T('南西'), T('西'), T('北西')][Math.round(deg / 45) % 8];
  }
  function fmtKm(d) { return d < 0.1 ? T('すぐ近く') : T('約{d}km', { d: d < 10 ? d.toFixed(1) : Math.round(d) }); }
  // 道のりは直線のおよそ1.4倍、車は時速35kmほど、歩きは分速70mほどとして目安を出す
  function travel(d) {
    var road = d * 1.4;
    if (road < 1.2) return T('歩いて約{m}分', { m: Math.max(1, Math.round(road * 1000 / 70)) });
    var min = Math.max(1, Math.round(road / 35 * 60));
    return min >= 90 ? T('車で約{t}', { t: T('{h}時間', { h: Math.round(min / 6) / 10 }) }) : T('車で約{m}分', { m: min });
  }
  function isAct(s) { return s.cat === 'dye' || s.cat === 'retreat' || s.cat === 'nature'; }
  var SRCH = window.AmamiSearch || null;
  // 種類の名前（日本語のまま）。自然体験は中身で「ダイビング・シュノーケル・海あそび」などと出す
  function catLabel(s) { return CARD.kankoCatLabel(s); }
  function pts(s) { return isAct(s) ? D.points.activity : D.points.spot; }
  function radius(s) { return s.radius || D.radius; }
  function catIcon(s) { return s.cat === 'dye' ? 'drop' : s.cat === 'retreat' ? 'lotus' : s.cat === 'nature' ? 'leaf' : 'flag'; }
  var FAV = window.AmamiFav || null;
  function typeLabel(s) { return isAct(s) ? T('体験') : T('観光スポット'); }
  // 日本語のままの種類（検索と、端末に保存するお気に入り用）
  function typeLabelJa(s) { return isAct(s) ? '体験' : '観光スポット'; }
  // 集落の中心あたりまでしか分からない場所は、座標ではなく名前と住所で地図を開く
  function mapQ(s) { return s.geoLevel === 'village' ? encodeURIComponent(s.name + ' ' + (s.addr || s.place || '')) : s.lat + ',' + s.lng; }
  // 道順：施設名＋住所で Google マップの道案内（ほかのページの［ルート］と同じ）
  function dirUrl(s) { return CARD.routeUrl({ name: s.name, addrQ: s.name + ' ' + (s.addr || s.place || '') }) + '&travelmode=driving'; }
  function gmaps(s) { return 'https://www.google.com/maps/search/?api=1&query=' + mapQ(s); }
  function reserveShort(s) { return s.reserve === true ? T('要予約') : s.reserve === false ? T('予約なしでOK') : T('予約はお店に確認'); }

  var HAY = new Map(SP.map(function (s) {
    var a = AREA[s.area], c = CAT[s.cat];
    var txt = [s.name, s.kana, s.yomi, kata2hira(s.name), a.label, a.town, c.label, catLabel(s), typeLabelJa(s), s.place, s.addr, s.catch, s.desc, s.tips, s.memo, s.kw,
      (s.menus || []).map(function (m) { return m.name; }).join(' '),
      tx(s.name), tx(a.label), tx(a.town), tx(c.label), tx(typeLabelJa(s)), tx(s.place), tx(s.catch), tx(s.desc), tx(s.tips), tx(s.memo),
      (s.menus || []).map(function (m) { return tx(m.name); }).join(' '), s.fee, tx(s.fee), tx(catLabel(s)), CARD.kankoTags(s)].join(' ');
    return [s.id, SRCH ? SRCH.norm(txt) : norm(txt)];
  }));

  /* ---------- stamp book (localStorage) ---------- */
  var memStore = null;
  function load() {
    try {
      var o = JSON.parse(store().getItem(BOOK_KEY) || 'null');
      if (o && o.v === 1 && o.stamps && typeof o.stamps === 'object') return o;
    } catch (e) { /* storage unavailable */ }
    return memStore || { v: 1, stamps: {} };
  }
  var book = load();
  function save() {
    try { store().setItem(BOOK_KEY, JSON.stringify(book)); } catch (e) { memStore = book; }
  }
  function stampOf(s) { var st = book.stamps[s.id]; return st && st.at ? st : null; }
  function totalPts() { return SP.reduce(function (n, s) { return n + (stampOf(s) ? pts(s) : 0); }, 0); }
  function stampCount() { return SP.filter(stampOf).length; }
  function levelOf(p) {
    var cur = D.levels[0], next = null;
    D.levels.forEach(function (l, i) { if (p >= l.min) { cur = l; next = D.levels[i + 1] || null; } });
    return { lv: D.levels.indexOf(cur) + 1, cur: cur, next: next };
  }
  function fmtDate(iso, long) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return long ? I18N.date(d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日')
      : T('{m}.{d}', { m: d.getMonth() + 1, d: d.getDate() });
  }
  function stampMark(s, st, cls) {
    return '<span class="stamp ' + (cls || '') + '" role="img" aria-label="' + esc(T('{name}のスタンプ（{date}）', { name: T(s.name), date: fmtDate(st.at, true) })) + '">' +
      '<span class="st-top">AMAMI</span><span class="st-name">' + esc(T(s.stamp)) + '</span><span class="st-date">' + fmtDate(st.at) + '</span></span>';
  }

  /* ---------- state ---------- */
  var state = { area: 'all', type: 'all', st: 'all', q: '', sort: 'area', here: null, hereAt: 0 };
  var view = null;
  var listScrollY = 0;
  var current = null;

  // キーワード検索：search-words.js の言いかえ辞書（シュノーケリング→ダイビング・海あそび、ビーチ→浜・海岸 など）を使う
  function queryTerms() {
    if (SRCH) return SRCH.terms(state.q);
    return state.q.normalize('NFKC').split(/\s+/).map(function (w) { return norm(kata2hira(w)); }).filter(Boolean);
  }
  function matchesQuery(s, terms) {
    if (SRCH) return SRCH.matches(HAY.get(s.id), terms);
    var h = HAY.get(s.id), hk = kata2hira(h);
    for (var i = 0; i < terms.length; i++) if (h.indexOf(terms[i]) === -1 && hk.indexOf(terms[i]) === -1) return false;
    return true;
  }
  function matchesType(s) { return CARD.kankoKindMatch(s, state.type); }
  function matchesSt(s) { return state.st === 'all' || (state.st === 'done' ? !!stampOf(s) : !s.nostamp && !stampOf(s)); }
  function byIndex(a, b) { return INDEX.get(a.id) - INDEX.get(b.id); }
  function byDistance() { return state.sort === 'distance' && state.here; }
  function sorted(list) {
    if (byDistance()) {
      var d = new Map(list.map(function (s) { return [s.id, km(state.here, s)]; }));
      return list.slice().sort(function (a, b) { return d.get(a.id) - d.get(b.id) || byIndex(a, b); });
    }
    // キーワードがあれば、入れた言葉そのものに当たるものを先に出す
    var terms = SRCH && state.q ? queryTerms() : [], sc = new Map();
    if (terms.length) list.forEach(function (s) { sc.set(s.id, SRCH.score(HAY.get(s.id), terms)); });
    return list.slice().sort(function (a, b) { return (terms.length ? sc.get(b.id) - sc.get(a.id) : 0) || byIndex(a, b); });
  }
  function distLine(s) { return byDistance() ? '<p class="dist">' + T('現在地から{d}（直線・目安）', { d: fmtKm(km(state.here, s)) }) + '</p>' : ''; }

  /* ---------- rally status ---------- */
  function renderStatus() {
    var p = totalPts(), L = levelOf(p), n = stampCount();
    var spots = RALLY.filter(function (s) { return !isAct(s); }), acts = RALLY.filter(isAct);
    var sDone = spots.filter(stampOf).length, aDone = acts.filter(stampOf).length;
    var pct = L.next ? Math.round((p - L.cur.min) / (L.next.min - L.cur.min) * 100) : 100;
    $('rally-status').innerHTML =
      '<h2 class="visually-hidden" id="rally-title">' + T('あなたのスタンプ帳') + '</h2>' +
      '<div class="rally-level">' +
        '<span class="lv-badge" aria-hidden="true"><small>Lv.</small>' + L.lv + '</span>' +
        '<div class="lv-text"><p class="lv-label">' + T('あなたの称号') + '</p><p class="lv-title">' + icon('crown') + esc(T(L.cur.title)) + '</p>' +
        '<p class="lv-pts">' + T('{p}pt　スタンプ {n}／{total}（観光スポット {sDone}／{sAll}・体験 {aDone}／{aAll}）',
          { p: '<b>' + p + '</b>', n: n, total: RALLY.length, sDone: sDone, sAll: spots.length, aDone: aDone, aAll: acts.length }) + '</p></div>' +
      '</div>' +
      '<div class="lv-bar" role="progressbar" aria-label="' + esc(T('次の称号までの進み具合')) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<p class="lv-next">' + (L.next ? T('次の称号「{title}」まで、あと{pt}pt', { title: esc(T(L.next.title)), pt: '<b>' + (L.next.min - p) + '</b>' }) : T('いちばん上の称号です。おめでとうございます！')) + '</p>' +
      '<details class="lv-rule"><summary>' + T('スタンプラリーのルール') + '</summary>' +
        '<ul>' +
          '<li>' + T('スポットの近く（およそ{r}m以内）で「スタンプを押す」を押すと、スタンプがたまります。', { r: D.radius }) + '</li>' +
          '<li>' + T('観光スポットは1か所{spot}pt、体験は1か所{act}pt。ポイントがたまると称号が上がります。', { spot: D.points.spot, act: D.points.activity }) + '</li>' +
          '<li>' + T('称号は全{n}段階：{list}', { n: D.levels.length, list: D.levels.map(function (l, i) { return T('Lv.{n}「{title}」', { n: i + 1, title: esc(T(l.title)) }); }).join('→') }) + '</li>' +
          '<li>' + (I18N.inApp ? T('位置情報はスタンプの確認と近いスポットの案内にだけ使い、どこにも送りません。スタンプはこのアプリの中に保存されます（アプリを削除するとリセットされます）。') : T('位置情報はスタンプの確認と近いスポットの案内にだけ使い、どこにも送りません。スタンプはこの端末のブラウザに保存されます（ブラウザのデータを消すとリセットされます）。')) + '</li>' +
          '<li>' + T('運転中は画面を操作しないでください。スタンプは車を止めてから押しましょう。') + '</li>' +
        '</ul>' +
        (n ? '<button type="button" class="link-btn" id="reset-book">' + T('スタンプ帳をリセットする') + '</button>' : '') +
      '</details>';
    var r = $('reset-book');
    if (r) r.addEventListener('click', function () {
      if (!window.confirm(T('集めたスタンプとポイントをすべて消します。よろしいですか？'))) return;
      book = { v: 1, stamps: {} };
      save();
      refresh();
    });
  }

  /* ---------- next-spot guide（島にいるときは「次はここへ行こう！」のクエスト） ---------- */
  var guide = { status: 'idle', msg: '' };
  // どのスポットからも30km以上はなれていたら、島の外にいる（海外・本土から開いたとき）。島の外では距離で案内しない
  var ISLAND_KM = 30;
  function onIsland() {
    if (!state.here) return false;
    for (var i = 0; i < SP.length; i++) if (km(state.here, SP[i]) < ISLAND_KM) return true;
    return false;
  }
  function setGuideTitle(quest) { $('guide-title').innerHTML = icon('compass') + (quest ? T('次はここへ行こう！') : T('次のスポットへ')); }
  // 予約が必要な体験と、ガイドの同行が必要な場所
  function needsBooking(s) { return (isAct(s) && s.reserve) || !!s.guide; }
  function candidates() {
    var withAct = $('guide-act').checked;
    return RALLY.filter(function (s) { return !stampOf(s) && (withAct || !needsBooking(s)); })
      .map(function (s) { return { s: s, d: km(state.here, s) }; })
      .sort(function (a, b) { return a.d - b.d || byIndex(a.s, b.s); });
  }
  function renderGuide() {
    var el = $('guide-body');
    if (guide.status === 'loading') { el.innerHTML = '<p class="guide-msg">' + T('現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）') + '</p>'; return; }
    if (guide.status === 'error') {
      el.innerHTML = '<p class="guide-msg warn">' + esc(guide.msg) + '</p><button type="button" class="btn" id="guide-go">' + icon('compass') + T('もう一度さがす') + '</button>';
      $('guide-go').addEventListener('click', locateForGuide);
      return;
    }
    if (!state.here) {
      el.innerHTML = '<p class="guide-msg">' + T('今いる場所から、まだスタンプを押していない一番近いスポットを案内します。') + '</p>' +
        '<button type="button" class="btn" id="guide-go">' + icon('compass') + T('現在地から次のスポットをさがす') + '</button>';
      $('guide-go').addEventListener('click', locateForGuide);
      return;
    }
    if (!onIsland()) {
      setGuideTitle(false);
      el.innerHTML = '<p class="guide-msg">' + T('今いる場所は奄美大島から離れています。島に着くと、ここで「次はここへ行こう！」のクエストが始まり、まだスタンプを押していないスポットを近い順に案内します。') + '</p>' +
        '<button type="button" class="btn ghost" id="guide-go">' + icon('compass') + T('現在地をもう一度確かめる') + '</button>';
      $('guide-go').addEventListener('click', locateForGuide);
      return;
    }
    setGuideTitle(true);
    var list = candidates();
    if (!list.length) {
      el.innerHTML = stampCount() === RALLY.length
        ? '<p class="guide-msg done">' + icon('crown') + T('すべてのスポットでスタンプを押しました。奄美大島をめぐりつくしましたね！') + '</p>'
        : '<p class="guide-msg">' + T('予約のいらないスポットは、すべてスタンプ済みです。「予約・ガイドが必要な場所も含める」にチェックすると、そうした場所も案内します。') + '</p>';
      return;
    }
    var top = list[0], s = top.s, c = CAT[s.cat], a = AREA[s.area], L = levelOf(totalPts());
    el.innerHTML =
      '<p class="guide-quest">' + icon('flag') + '<b>' + T('スタンプ {n}/{total}', { n: stampCount(), total: RALLY.length }) + '</b>' +
        (L.next ? '<span>' + T('次の称号「{title}」まで、あと{pt}pt', { title: esc(T(L.next.title)), pt: L.next.min - totalPts() }) + '</span>' : '') + '</p>' +
      '<div class="guide-main" data-area="' + esc(s.area) + '">' +
        '<p class="guide-dist"><span class="gd-dir">' + T('{dir}へ', { dir: esc(bearing(state.here, s)) }) + '</span><b>' + esc(fmtKm(top.d)) + '</b><span class="gd-time">' + T('{t}（目安）', { t: esc(travel(top.d)) }) + '</span></p>' +
        '<p class="tags"><span class="tag-cat">' + icon(catIcon(s)) + esc(T(catLabel(s))) + '</span><span class="tag-area">' + esc(T(a.label)) + '</span><span class="tag-pt">+' + pts(s) + 'pt</span></p>' +
        '<h3 class="guide-name"><a href="#/spot/' + esc(s.id) + '">' + esc(T(s.name)) + '</a></h3>' +
        (s.catch ? '<p class="guide-catch">' + esc(T(s.catch)) + '</p>' : '') +
        (isAct(s) && s.reserve ? '<p class="guide-note">' + icon('alert') + T('この体験は予約が必要です。出かける前に申し込んでください。') + '</p>' : '') +
        (s.guide ? '<p class="guide-note">' + icon('alert') + T('ここはガイドツアーでしか入れません。ツアーを予約してから出かけてください。') + '</p>' : '') +
        (s.caution ? '<p class="guide-note">' + icon('alert') + esc(T(s.caution)) + '</p>' : '') +
        '<div class="actions">' +
          '<button type="button" class="btn stamp-btn" data-stamp="' + esc(s.id) + '">' + icon('stamp') + T('スタンプを押す') + '</button>' +
          '<a class="btn ghost" href="' + esc(dirUrl(s)) + '" target="_blank" rel="noopener">' + icon('route') + T('道順を見る') + '</a>' +
          '<a class="btn ghost" href="#/spot/' + esc(s.id) + '">' + T('詳しく見る') + icon('right') + '</a>' +
        '</div>' +
        '<p class="stamp-msg" role="status" data-msg="' + esc(s.id) + '"></p>' +
      '</div>' +
      (list.length > 1 ? '<div class="guide-more"><p class="gm-label">' + T('ほかの候補') + '</p><ul>' + list.slice(1, 4).map(function (x) {
        return '<li><a href="#/spot/' + esc(x.s.id) + '">' + esc(T(x.s.name)) + '</a><span>' + T('{dir}へ {d}', { dir: esc(bearing(state.here, x.s)), d: esc(fmtKm(x.d)) }) + '</span></li>';
      }).join('') + '</ul></div>' : '') +
      '<p class="guide-foot"><button type="button" class="link-btn" id="guide-refresh">' + T('現在地を更新する') + '</button>　' + T('距離は直線、時間は道のりのおおよその目安です。') + '</p>';
    $('guide-refresh').addEventListener('click', locateForGuide);
  }
  function locate(ok, ng, precise) {
    if (TEST) {
      setTimeout(function () {
        state.here = { lat: TEST_HERE.lat, lng: TEST_HERE.lng }; state.hereAt = Date.now();
        ok({ coords: { latitude: TEST_HERE.lat, longitude: TEST_HERE.lng, accuracy: 10 } });
      }, 300);
      return;
    }
    if (!('geolocation' in navigator)) return ng(T(I18N.inApp ? 'この端末では現在地を使えません。' : 'この端末・ブラウザでは現在地を使えません。'));
    navigator.geolocation.getCurrentPosition(function (p) {
      state.here = { lat: p.coords.latitude, lng: p.coords.longitude };
      state.hereAt = Date.now();
      ok(p);
    }, function (err) {
      ng(err.code === 1
        ? T(I18N.inApp ? '位置情報の利用が許可されていません。スマホの設定で、このアプリの位置情報を「許可」にしてから、もう一度お試しください。' : '位置情報の利用が許可されていません。ブラウザ（またはスマホ）の設定で、このページの位置情報を「許可」にしてから、もう一度お試しください。')
        : T('現在地を確認できませんでした。空が見える場所で、少し待ってからもう一度お試しください。'));
    }, { enableHighAccuracy: !!precise, timeout: 20000, maximumAge: 0 });
  }
  function locateForGuide() {
    guide = { status: 'loading', msg: '' };
    renderGuide();
    locate(function () { guide = { status: 'ok', msg: '' }; renderGuide(); updateMapHere(); },
      function (msg) { guide = { status: 'error', msg: msg }; renderGuide(); }, false);
  }

  /* ---------- stamping ---------- */
  function msgEls(id) { return document.querySelectorAll('.stamp-msg[data-msg="' + id + '"]'); }
  function setMsg(id, html, cls) {
    Array.prototype.forEach.call(msgEls(id), function (el) { el.innerHTML = html; el.className = 'stamp-msg' + (cls ? ' ' + cls : ''); });
  }
  function tryStamp(s) {
    if (stampOf(s)) return;
    setMsg(s.id, T('現在地を確認しています…'), '');
    locate(function (p) {
      var d = km(state.here, s) * 1000, acc = p.coords.accuracy || 0;
      if (TEST || d <= radius(s) + Math.min(acc, 100)) { addStamp(s); return; }
      if (guide.status === 'ok' && view === 'list') renderGuide();
      setMsg(s.id, T('まだスポットから離れているようです（ここから{d}）。スポットのそば（およそ{r}m以内）で、もう一度押してください。', { d: esc(fmtKm(d / 1000)), r: radius(s) }) +
        '<a href="' + esc(dirUrl(s)) + '" target="_blank" rel="noopener">' + T('道順を見る ›') + '</a>', 'warn');
    },function (msg) { setMsg(s.id, esc(msg), 'warn'); }, true);
  }
  function addStamp(s) {
    var before = levelOf(totalPts());
    book.stamps[s.id] = { at: new Date().toISOString() };
    save();
    var after = levelOf(totalPts());
    refresh();
    openDialog(s, before, after);
  }

  /* ---------- dialog ---------- */
  var dlg = $('stamp-dialog');
  function creatureLinks(s) {
    var list = (s.creatures || []).map(function (id) { return IK_BY_ID.get(id); }).filter(Boolean);
    if (!list.length) return '';
    return '<p class="sd-sub">' + T('このあたりで出会えるかもしれない生き物') + '</p><ul class="sd-creatures">' + list.map(function (c) {
      return '<li><a href="ikimono.html#/ikimono/' + esc(c.id) + '">' + esc(T(c.name)) + '</a></li>';
    }).join('') + '</ul>';
  }
  var FX = window.AmamiStampFx || null;
  function openDialog(s, before, after) {
    var st = stampOf(s), p = totalPts(), up = after.lv > before.lv;
    // 演出は押すたびに変わる（花火・花吹雪・波）。波のときは、波が引いてから印が出る
    var kind = FX ? FX.pick() : null, delay = FX ? FX.stampDelay(kind) : 0;
    var mark = stampMark(s, st, 'big pop');
    if (delay) mark = mark.replace('<span class="stamp ', '<span style="animation-delay:' + delay + 's" class="stamp ');
    $('sd-body').innerHTML =
      (FX ? FX.soundBtn() : '') +
      '<div class="sd-stamp">' + mark + '</div>' +
      '<h2 class="sd-title" id="sd-title">' + T('スタンプを押しました！') + '</h2>' +
      '<p class="sd-name">' + esc(T(s.name)) + '</p>' +
      '<p class="sd-pts"><b>+' + pts(s) + 'pt</b>　' + T('合計 {p}pt', { p: p }) + '</p>' +
      (up ? '<p class="sd-levelup' + (kind === 'petals' ? ' shine' : '') + '">' + icon('crown') + T('レベルアップ！ Lv.{n}「{title}」になりました', { n: after.lv, title: esc(T(after.cur.title)) }) + '</p>'
        : after.next ? '<p class="sd-next">' + T('次の称号「{title}」まで、あと{pt}pt', { title: esc(T(after.next.title)), pt: after.next.min - p }) + '</p>' : '') +
      creatureLinks(s) +
      '<div class="actions sd-actions">' +
        (stampCount() < RALLY.length ? '<button type="button" class="btn" id="sd-next">' + icon('compass') + T('次のスポットをさがす') + '</button>' : '') +
        (window.AmamiShare ? AmamiShare.textBtn(T('「{name}」でスタンプを押しました！', { name: T(s.name) }), '#/spot/' + s.id) : '') +
        '<button type="button" class="btn ghost" id="sd-close">' + T('閉じる') + '</button>' +
      '</div>';
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    if (FX) FX.play(dlg, kind, { levelUp: up });
    var close = function () { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); };
    $('sd-close').addEventListener('click', close);
    var nx = $('sd-next');
    if (nx) {
      nx.addEventListener('click', function () {
        close();
        guide = { status: 'ok', msg: '' };
        if (location.hash !== '#/' && location.hash !== '') location.hash = '#/';
        else { renderGuide(); }
        setTimeout(function () { renderGuide(); scrollToGuide(); }, 60);
      });
      nx.focus();
    }
  }
  dlg.addEventListener('click', function (e) { if (e.target === dlg && typeof dlg.close === 'function') dlg.close(); });
  // 閉じたら演出の絵も片づける
  dlg.addEventListener('close', function () { [].forEach.call(dlg.querySelectorAll('.fx-canvas'), function (c) { c.remove(); }); });
  function scrollToGuide() {
    var top = $('guide').getBoundingClientRect().top + window.scrollY - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /* ---------- photos ---------- */
  var PHOTOS = window.KANKO_PHOTOS || {};
  function photoOf(s) { var p = PHOTOS[s.id]; return p && (safeUrl(p.src) || /^assets\/photos\/kanko-[a-z0-9-]+\.jpg$/.test(p.src)) ? p : null; }
  function cardPhoto(s) {
    var p = photoOf(s);
    return p ? '<img class="ph-img cv-photo" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cv-credit">' + T('写真：{c}', { c: p.artist ? esc(T(p.artist)) + T('／') + esc(T(p.license || '')) : T('{v}より', { v: esc(I18N.TC ? I18N.TC('credit', p.via || '公式サイト') : T(p.via || '公式サイト')) }) }) + '</span>' : '';
  }
  function renderDetailPhoto(s) {
    var fig = $('detail-photo'), p = photoOf(s), sns = !p && (CARD.snsOf(s.sns) || CARD.snsOf(s.url));
    if (sns) { aerialSpot = null; CARD.showSns(fig, s.name, sns, 'kanko'); return; }
    if (!p && AERIAL_CATS.indexOf(s.cat) >= 0) { showAerial(fig, s); return; }
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + esc(T('{name}の写真', { name: T(s.name) })) + '" decoding="async">' +
      morePhotos(s, p) +
      '<figcaption>' + T('写真：{c}より', { c: (p.artist ? esc(T(p.artist)) + T('／') : '') +
        (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit || p.via ? T(p.credit || p.via) : T('公式サイト')) + '</a>' : esc(T(p.credit || ''))) +
        (p.license ? T('（{x}）', { x: safeUrl(p.licenseUrl) ? '<a href="' + esc(p.licenseUrl) + '" target="_blank" rel="noopener">' + esc(T(p.license)) + '</a>' : esc(T(p.license)) }) : '') }) +
      (p.note ? '<br>' + esc(T(p.note)) : '') + '</figcaption>';
    fig.hidden = false;
  }
  // 運営の写真が何枚もある所は、いちばん上の写真の下に小さく並べ、押すと上の大きい写真がその写真になる
  function morePhotos(s, p) {
    var list = [p.src].concat((p.more || []).map(function (q) { return q && q.src; }))
      .filter(function (src) { return /^assets\/photos\/kanko-[a-z0-9-]+\.jpg$/.test(src || ''); });
    if (list.length < 2) return '';
    var alt = T('{name}の写真', { name: T(s.name) });
    return '<div class="ph-more">' + list.map(function (src, i) {
      return '<button type="button" class="ph-thumb' + (i ? '' : ' is-on') + '" data-src="' + esc(src) + '" aria-label="' + esc(alt + ' ' + (i + 1)) + '"' + (i ? '' : ' aria-pressed="true"') + '>' +
        '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async"></button>';
    }).join('') + '</div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#detail-photo .ph-thumb');
    if (!b) return;
    var fig = b.closest('#detail-photo'), big = fig.querySelector(':scope > img.ph-img');
    if (big) big.src = b.getAttribute('data-src');
    fig.querySelectorAll('.ph-thumb').forEach(function (x) { x.classList.toggle('is-on', x === b); x.removeAttribute('aria-pressed'); });
    b.setAttribute('aria-pressed', 'true');
  });
  // 写真のない浜・岬・展望所は、国土地理院の空中写真（地理院タイル）をその場で読み込んで「空から見た様子」を出す
  var AERIAL_CATS = ['beach', 'cape', 'viewpoint'];
  var AERIAL_URL = 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg';
  var aerialSpot = null, aerialTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(aerialTimer);
    aerialTimer = setTimeout(function () { var fig = $('detail-photo'); if (aerialSpot && fig && fig.querySelector('.aerial-map')) showAerial(fig, aerialSpot); }, 200);
  });
  function showAerial(fig, s, tries) {
    aerialSpot = s;
    fig.innerHTML = '<div class="aerial-map" role="img" aria-label="' + esc(TEXT.aerialAlt(T(s.name))) + '"><span class="pin main aerial-pin"></span></div>' +
      '<figcaption>' + esc(TEXT.aerialCap) + T('：') + '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">' + esc(TEXT.aerialSrc) + '</a></figcaption>';
    fig.hidden = false;
    var box = fig.querySelector('.aerial-map');
    var w = Math.round(box.getBoundingClientRect().width), h = Math.round(w * 2 / 3);
    if (!w) { if ((tries || 0) < 20) requestAnimationFrame(function () { if ($('detail-photo') === fig) showAerial(fig, s, (tries || 0) + 1); }); return; }
    box.style.height = h + 'px';
    // タイルを整数の位置に並べる（つなぎ目に線が出ないように）
    var z = s.cat === 'beach' ? 16 : 15, n = Math.pow(2, z), r = s.lat * Math.PI / 180; // 浜は近く、展望所・岬は少し引いて海岸線まで
    var cx = (s.lng + 180) / 360 * n * 256, cy = (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n * 256;
    var x0 = Math.floor((cx - w / 2) / 256), x1 = Math.floor((cx + w / 2) / 256), y0 = Math.floor((cy - h / 2) / 256), y1 = Math.floor((cy + h / 2) / 256);
    var html = '';
    for (var ty = y0; ty <= y1; ty++) for (var tx = x0; tx <= x1; tx++) {
      html += '<img class="aerial-tile" alt="" decoding="async" src="' + AERIAL_URL.replace('{z}', z).replace('{x}', tx).replace('{y}', ty) +
        '" style="left:' + Math.round(tx * 256 - cx + w / 2) + 'px;top:' + Math.round(ty * 256 - cy + h / 2) + 'px">';
    }
    box.insertAdjacentHTML('afterbegin', html);
  }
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
  function card(s, extra) {
    var c = CAT[s.cat], a = AREA[s.area], st = stampOf(s);
    return '<a class="card spot-card' + (st ? ' is-stamped' : '') + '" href="#/spot/' + esc(s.id) + '">' +
      '<div class="cv" data-area="' + esc(s.area) + '" aria-hidden="true">' +
        '<span class="cv-en">' + esc(c.en) + '</span><span class="cv-ja">' + esc(T(catLabel(s))) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(s) +
        (st ? stampMark(s, st, 'on-card') : '') +
        (s.nostamp ? '' : '<span class="cv-no">+' + pts(s) + 'pt</span>') +
      '</div>' +
      '<div class="card-body">' +
        '<p class="tags"><span class="tag-cat">' + icon(catIcon(s)) + esc(isAct(s) ? T(catLabel(s)) : typeLabel(s)) + '</span><span class="tag-area">' + esc(T(a.label)) + '</span></p>' +
        '<h3 class="card-name">' + esc(T(s.name)) + '</h3>' +
        (s.catch ? '<p class="card-catch">' + esc(T(s.catch)) + '</p>' : '') +
        (extra || '') +
        '<p class="card-addr">' + icon('pin') + '<span>' + esc(T(s.place)) + '</span></p>' +
        '<div class="card-meta"><span class="card-st">' + (st ? icon('check') + T('スタンプ済み（{d}）', { d: fmtDate(st.at, true) }) : s.nostamp ? T('スタンプなし') : T('スタンプ：まだ')) + '</span>' +
          '<span>' + (s.caution ? T('要確認') : isAct(s) ? reserveShort(s) : (s.guide ? T('ガイド同行') : '')) + '</span></div>' +
      '</div></a>';
  }
  function favCard(s, extra) { var h = card(s, extra); return FAV ? FAV.wrap(h, 'kanko', s.id, T(s.name)) : h; }
  if (FAV) FAV.register('kanko', function (id) {
    var s = BY_ID.get(id), p = s && photoOf(s);
    return s && { name: s.name, sub: typeLabelJa(s) + '・' + AREA[s.area].label, img: p ? p.src : '', href: 'kanko.html#/spot/' + s.id };
  });

  /* ---------- list view（さがす画面と同じ形：［並び替え▼］［エリア▼］［観光スポット］［体験］［スタンプ▼］と横長のカード） ---------- */
  // 言葉（ほかの言語にするときはここを訳す。window.AMAMI_TEXT.kanko で上書きできる）
  var TEXT = Object.assign({
    sort: T('並び替え'), sortArea: T('エリア順'), sortDist: T('近い順'), sortAreaLong: T('エリア順（北から）'), sortDistLong: T('近い順（現在地から）'),
    area: T('エリア'), allAreas: T('すべてのエリア'), spot: T('観光スポット'), act: T('体験'),
    stamp: T('スタンプ'), stAll: T('すべて'), stTodo: T('まだのところ'), stDone: T('スタンプ済み'),
    done: function (d) { return T('スタンプ済み（{d}）', { d: d }); }, todo: function (p) { return T('スタンプ：まだ（+{p}pt）', { p: p }); }, nostamp: T('スタンプなし'),
    count: T('件'), more: function (n) { return T('もっと見る（あと{n}件）', { n: n }); },
    shownSome: function (t, n) { return T('{t}件中 {n}件を表示しています', { t: t, n: n }); }, shownAll: function (t) { return T('{t}件すべてを表示しています', { t: t }); },
    empty: T('条件に合うスポットが見つかりませんでした。エリア・種類・キーワードを変えてお試しください。'),
    aerialCap: T('写真がまだ無いため、空から見た様子（空中写真）を出しています'), aerialSrc: T('国土地理院 地理院タイル（全国最新写真）'),
    aerialAlt: function (n) { return T('{n}のあたりを空から見た写真', { n: n }); },
    locating: T('現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）'), fallback: T('（エリア順で表示しています）'),
    offIsland: T('現在地が奄美大島から離れているため、エリア順のまま表示します。')
  }, (window.AMAMI_TEXT || {}).kanko || {});
  var SH = window.AmamiSheet;
  var ITEM = new Map(ITEMS.map(function (it) { return [it.id, it]; }));
  var PAGE = 20, shown = PAGE, lastList = [];
  function areaShort(k) { var it = ITEMS.filter(function (x) { return x.area === k; })[0]; return it ? it.ph : (AREA[k] ? T(AREA[k].label) : ''); }
  function stampLine(s) {
    var st = stampOf(s);
    if (s.nostamp) return '<p class="rc-sub"><span class="rc-stamp is-none"><span>' + esc(TEXT.nostamp) + '</span></span></p>';
    return '<p class="rc-sub"><span class="rc-stamp' + (st ? ' is-done' : '') + '">' + icon(st ? 'check' : 'stamp') +
      '<span>' + esc(st ? TEXT.done(fmtDate(st.at, true)) : TEXT.todo(pts(s))) + '</span></span></p>';
  }
  function listCard(s) {
    var it = ITEM.get(s.id);
    if (!it) return favCard(s, distLine(s));
    return CARD.card(it, byDistance() ? fmtKm(km(state.here, s)) : '', { extra: stampLine(s) });
  }
  function renderChips() {
    var d = byDistance();
    var html = SH.chip('k-sort-btn', 'sort', d ? TEXT.sortDist : TEXT.sortArea, d, T('{k}：{v}', { k: TEXT.sort, v: d ? TEXT.sortDistLong : TEXT.sortAreaLong })) +
      SH.chip('k-area-btn', 'pin', state.area === 'all' ? TEXT.area : areaShort(state.area), state.area !== 'all', T('{k}：{v}', { k: TEXT.area, v: state.area === 'all' ? TEXT.allAreas : T(AREA[state.area].label) })) +
      SH.chip('k-kind-btn', kindIcon(state.type), state.type === 'all' ? KK.title : CARD.kankoKindLabel(state.type), state.type !== 'all', T('{k}：{v}', { k: KK.title, v: state.type === 'all' ? KK.all : CARD.kankoKindLabel(state.type) })) +
      SH.chip('k-st-btn', 'stamp', state.st === 'all' ? TEXT.stamp : state.st === 'todo' ? TEXT.stTodo : TEXT.stDone, state.st !== 'all', T('{k}：{v}', { k: TEXT.stamp, v: state.st === 'all' ? TEXT.stAll : state.st === 'todo' ? TEXT.stTodo : TEXT.stDone }));
    var box = $('s-chips'), ae = document.activeElement, sel = null;
    if (ae && box.contains(ae)) sel = ae.id ? '#' + ae.id : ae.hasAttribute('data-kind') ? '[data-kind="' + ae.getAttribute('data-kind') + '"]' : null;
    box.innerHTML = html;
    var again = sel && box.querySelector(sel);
    if (again) again.focus({ preventScroll: true });
  }
  function baseHit() {
    var terms = queryTerms();
    return SP.filter(function (s) { return matchesQuery(s, terms); });
  }
  function renderCount(n) {
    var parts = [];
    if (state.area !== 'all') parts.push(T(AREA[state.area].label));
    if (state.type !== 'all') parts.push(CARD.kankoKindLabel(state.type));
    if (state.st !== 'all') parts.push(state.st === 'todo' ? TEXT.stTodo : TEXT.stDone);
    parts.push(byDistance() ? TEXT.sortDist : TEXT.sortArea);
    $('s-count').innerHTML = '<b>' + n + '</b>' + esc(TEXT.count) + '<span>' + T('・') + esc(parts.join(T('・'))) + '</span>';
  }
  function renderMore() {
    var box = $('more-wrap');
    if (!box) return;
    var total = lastList.length, n = Math.min(shown, total), rest = total - n;
    box.innerHTML = (rest > 0 ? '<button type="button" class="more-btn" id="more-btn">' + icon('down') + esc(TEXT.more(rest)) + '</button>' : '') +
      '<p class="more-note">' + esc(rest > 0 ? TEXT.shownSome(total, n) : TEXT.shownAll(total)) + '</p>';
  }
  function renderList() {
    var list = sorted(baseHit().filter(function (s) {
      return matchesType(s) && matchesSt(s) && (state.area === 'all' || s.area === state.area);
    }));
    lastList = list;
    shown = Math.max(PAGE, Math.min(shown, list.length));
    renderChips();
    renderCount(list.length);
    $('results').innerHTML = list.length
      ? '<div class="r-list" id="r-list">' + list.slice(0, shown).map(listCard).join('') + '</div><div class="more-wrap" id="more-wrap"></div>'
      : '<p class="empty">' + esc(TEXT.empty) + '</p>';
    renderMore();
    updateAllMap(list);
  }
  function showMore() {
    var from = Math.min(shown, lastList.length);
    shown = Math.min(lastList.length, from + PAGE);
    var grid = $('r-list');
    if (!grid) return;
    grid.insertAdjacentHTML('beforeend', lastList.slice(from, shown).map(listCard).join(''));
    renderMore();
  }
  function resetShown() { shown = PAGE; }

  /* ---------- maps ---------- */
  var hasLeaflet = typeof window.L !== 'undefined';
  var allMap = null, allLayer = null, hereMarker = null, fitted = false;
  var detailMap = null, detailMain = null, detailNear = null, detailCircle = null;
  function tiles() { return L.tileLayer(TILE_URL, { maxZoom: 18, attribution: TILE_ATTR }); }
  function mapFallback(el) { el.innerHTML = '<p class="map-fallback">' + T('地図を読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。') + '</p>'; }
  function wheelOnFocus(map) {
    map.on('click focus', function () { map.scrollWheelZoom.enable(); });
    map.on('mouseout blur', function () { map.scrollWheelZoom.disable(); });
  }
  function spotIcon(s) {
    var st = stampOf(s);
    return L.divIcon({ className: 'pin-icon', html: '<span class="spot-pin' + (st ? ' done' : '') + (isAct(s) ? ' act' : '') + '"></span>', iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -8] });
  }
  function popup(s) {
    var st = stampOf(s);
    return '<div class="pop-name">' + esc(T(s.name)) + '</div><div class="pop-sub">' + esc(T(catLabel(s))) + (s.nostamp ? '' : T('・') + (st ? T('スタンプ済み') : '+' + pts(s) + 'pt')) + '</div>' +
      '<a class="pop-link" href="#/spot/' + esc(s.id) + '">' + T('詳しく見る ›') + '</a>';
  }
  function updateAllMap(list) {
    var el = $('all-map');
    if (!hasLeaflet) { if (!el.querySelector('.map-fallback')) mapFallback(el); return; }
    if (!allMap) {
      allMap = L.map(el, { scrollWheelZoom: false });
      tiles().addTo(allMap);
      wheelOnFocus(allMap);
      allLayer = L.layerGroup().addTo(allMap);
      allMap.setView([28.3, 129.45], 9);
    }
    allLayer.clearLayers();
    list.forEach(function (s) {
      L.marker([s.lat, s.lng], { icon: spotIcon(s), title: T(s.name), alt: T(s.name) }).bindPopup(popup(s)).addTo(allLayer);
    });
    if (view === 'list') { allMap.invalidateSize(); fitAll(list); }
  }
  function fitAll(list) {
    if (!allMap || !list.length) return;
    var b = L.latLngBounds(list.map(function (s) { return [s.lat, s.lng]; }));
    if (state.here) b.extend([state.here.lat, state.here.lng]);
    allMap.fitBounds(b, { padding: [24, 24], maxZoom: 14 });
    fitted = true;
  }
  function updateMapHere() {
    if (!hasLeaflet || !allMap || !state.here) return;
    if (hereMarker) hereMarker.remove();
    hereMarker = L.marker([state.here.lat, state.here.lng], { icon: L.divIcon({ className: 'pin-icon', html: '<span class="here-pin"></span>', iconSize: [16, 16], iconAnchor: [8, 8] }), title: T('現在地'), zIndexOffset: 2000 })
      .bindTooltip(T('現在地'), { direction: 'top', offset: [0, -8] }).addTo(allMap);
  }
  function showDetailMap(s, near) {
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
    near.forEach(function (n) {
      L.marker([n.s.lat, n.s.lng], { icon: spotIcon(n.s), title: T(n.s.name), alt: T(n.s.name) })
        .bindTooltip(esc(T(n.s.name)), { direction: 'top', offset: [0, -8] })
        .on('click', function () { location.hash = '#/spot/' + n.s.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    if (detailCircle) { detailCircle.remove(); detailCircle = null; }
    if (!s.nostamp) detailCircle = L.circle([s.lat, s.lng], { radius: radius(s), color: '#C94F3D', weight: 1.5, fillColor: '#C94F3D', fillOpacity: 0.08, interactive: false }).addTo(detailMap);
    detailMain = L.marker([s.lat, s.lng], { icon: L.divIcon({ className: 'pin-icon', html: '<span class="pin main"></span>', iconSize: [32, 32], iconAnchor: [16, 38], popupAnchor: [0, -34] }), title: T(s.name), alt: T(s.name), zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(T(s.name)) + '</div><a class="pop-link" href="' + esc(dirUrl(s)) + '" target="_blank" rel="noopener">' + T('Googleマップで道順を見る ›') + '</a>')
      .addTo(detailMap);
    detailMap.setView([s.lat, s.lng], s.geoLevel === 'village' ? 14 : 15);
  }

  /* ---------- detail view ---------- */
  function infoRow(label, html) { return '<div class="info-row"><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }
  // スタンプを押す場所の名前（無ければ「スポット」）
  function spotName(s) { return s.stampSpot ? T(s.stampSpot) : T('スポット'); }
  function stampPanel(s) {
    if (s.nostamp) return '<div class="stamp-panel is-none"><p class="sp-sub">' + T('ここはスタンプラリーの対象外です（場所が住所から割り出した目安のため）。') + '</p></div>';
    var st = stampOf(s);
    if (st) {
      return '<div class="stamp-panel done">' + stampMark(s, st, 'mid') +
        '<div><p class="sp-title">' + T('スタンプ済み') + '</p><p class="sp-sub">' + T('{date}に押しました（+{pt}pt）', { date: esc(fmtDate(st.at, true)), pt: pts(s) }) + '</p></div></div>';
    }
    return '<div class="stamp-panel">' +
      '<button type="button" class="btn stamp-btn" data-stamp="' + esc(s.id) + '">' + icon('stamp') + T('スタンプを押す（+{pt}pt）', { pt: pts(s) }) + '</button>' +
      '<p class="sp-sub">' + T('{spot}のそば（およそ{r}m以内）で押せます。', { spot: esc(spotName(s)), r: radius(s) }) + '</p>' +
      '<p class="stamp-msg" role="status" data-msg="' + esc(s.id) + '"></p>' +
    '</div>';
  }
  function menusHtml(s) {
    if (!s.menus || !s.menus.length) return '';
    return '<ul class="menu-list">' + s.menus.map(function (m) {
      return '<li><b>' + esc(T(m.name)) + '</b>' + (m.price ? '<span>' + esc(T(m.price)) + '</span>' : '') + (m.time ? '<span>' + esc(T(m.time)) + '</span>' : '') + (m.note ? '<small>' + esc(T(m.note)) + '</small>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function renderDetail(s) {
    var c = CAT[s.cat], a = AREA[s.area];
    var url = safeUrl(s.url), who = CARD.telWho(s);
    var srcHit = url && (s.src || []).filter(function (x) { return x.url === s.url; })[0];
    var webLabel = srcHit && srcHit.name !== '公式サイト' ? T('{name}の紹介ページ', { name: T(srcHit.name) }) : isAct(s) ? T('予約・詳細ページ') : T('公式ページ');
    $('detail-head').innerHTML =
      '<p class="d-kind">' + icon(catIcon(s)) + esc(typeLabel(s) + T('・') + T(catLabel(s))) + '<span class="d-sep" aria-hidden="true">｜</span><a href="#/area/' + esc(s.area) + '">' + esc(T(a.label)) + '</a></p>' +
      '<h1 class="detail-name">' + esc(T(s.name)) + '</h1>' +
      (I18N.orig(s.name) ? '<p class="detail-ja" lang="ja">' + esc(I18N.orig(s.name)) + '</p>' : '') +
      (I18N.lang === 'ja' && s.kana ? '<p class="detail-kana">' + esc(s.kana) + '</p>' : '') +
      (s.catch ? '<p class="d-catch">' + esc(T(s.catch)) + '</p>' : '') +
      '<div class="d-acts">' +
        (s.tel ? '<a class="rc-btn rc-tel" href="' + esc(telHref(s.tel)) + '">' + icon('tel') + (who ? esc(CARD.TEL_TEXT.askTo(who.full)) + '<span class="d-telno">' + esc(CARD.telNo(s.tel)) + '</span>' : T('電話する') + '<span class="d-telno">' + esc(T(s.tel)) + '</span>') + '</a>' : '') +
        (FAV ? FAV.big('kanko', s.id) : '') +
        (window.AmamiShare ? AmamiShare.btn(T(s.name)) : '') +
      '</div>' +
      '<ul class="detail-facts">' +
        '<li class="d-addr">' + icon('pin') + '<span class="d-addr-t">' + CARD.addrHtml(s.addr || s.place) + '</span>' + CARD.addrBtns({ name: T(s.name), addrQ: s.name + ' ' + (s.addr || s.place || '') }, dirUrl(s)) + '</li>' +
        (url ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(webLabel) + '</a></li>' : '') +
        CARD.snsFact(CARD.snsExtra(s)) +
        (s.guide ? '<li>' + icon('alert') + '<span>' + esc(T(s.guide)) + '</span></li>' : '') +
        (s.caution ? '<li class="caution">' + icon('alert') + '<span>' + esc(T(s.caution)) + '</span></li>' : '') +
      '</ul>' +
      (s.desc ? '<p class="detail-lead">' + esc(T(s.desc)) + '</p>' : '') +
      stampPanel(s);

    var rows =
      infoRow(T('種類'), esc(typeLabel(s) + T('（{x}）', { x: T(catLabel(s)) }))) +
      infoRow(T('エリア'), '<a href="#/area/' + esc(s.area) + '">' + esc(T(a.label) + T('（{x}）', { x: T(a.town) })) + '</a>') +
      infoRow(T('住所'), '<div class="addr-route"><span>' + CARD.addrHtml(s.addr || s.place) + '</span>' + CARD.addrBtns({ name: T(s.name), addrQ: s.name + ' ' + (s.addr || s.place || '') }, dirUrl(s)) + '</div>' + (s.addrNote ? '<small>' + esc(T(s.addrNote)) + '</small>' : ''));
    if (isAct(s)) {
      rows += (menusHtml(s) || !s.fee ? infoRow(T('体験'), menusHtml(s) || T('掲載なし')) : '') +
        (s.fee ? infoRow(T('料金'), esc(T(s.fee))) : '') +
        infoRow(T('営業時間'), esc(s.hours ? T(s.hours) : T('掲載なし'))) +
        (s.closed || !s.src ? infoRow(T('定休日'), esc(s.closed ? T(s.closed) : T('掲載なし'))) : '') +
        infoRow(T('予約'), (s.reserve === true ? T('必要') : s.reserve === false ? T('不要') : T('お店にご確認ください')) + (s.reserveNote ? '<small>' + esc(T(s.reserveNote)) + '</small>' : ''));
    } else {
      if (s.hours) rows += infoRow(T('時間'), esc(T(s.hours)));
      if (s.fee) rows += infoRow(T('料金'), esc(T(s.fee)));
    }
    if (s.memo) rows += infoRow(T('メモ'), esc(T(s.memo)));
    rows += (s.tips ? infoRow(T('見所'), esc(T(s.tips))) : '') +
      (s.rules && s.rules.length ? infoRow(T('注意点'), '<ul class="rule-list">' + s.rules.map(function (r) { return '<li>' + esc(T(r)) + '</li>'; }).join('') + '</ul>') : '') +
      (s.tel ? (CARD.telWho(s)
        ? infoRow(CARD.TEL_TEXT.row, esc(CARD.telWho(s).full) + '<br><a href="' + esc(telHref(s.tel)) + '">' + esc(CARD.telNo(s.tel)) + '</a><small>' + esc(CARD.telWho(s).site ? CARD.TEL_TEXT.site : CARD.TEL_TEXT.office(CARD.telWho(s).full)) + '</small>')
        : infoRow(I18N.TC('row', '電話'), '<a href="' + esc(telHref(s.tel)) + '">' + esc(T(s.tel)) + '</a>')) : '') +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(shortUrl(url)) + '</a>' : T('掲載なし')) +
      CARD.snsInfo(CARD.snsExtra(s), infoRow) +
      infoRow(T('スタンプ'), s.nostamp ? T('対象外') + '<small>' + T('場所が住所から割り出した目安のため') + '</small>' : T('{spot}から、およそ{r}m以内で押せます（{pt}pt）', { spot: esc(spotName(s)), r: radius(s), pt: pts(s) })) +
      infoRow(T('地図'), '<a href="' + esc(gmaps(s)) + '" target="_blank" rel="noopener">' + T('Googleマップで開く') + '</a><small>' +
        (s.nostamp ? (s.geoLevel === 'block' ? T('ピンは住所の番地付近です（目安）') : T('ピンは集落の中心あたりです（目安）')) : T('ピンは{spot}の位置です（目安）', { spot: esc(spotName(s)) })) + '</small>') +
      (s.src && s.src.length ? infoRow(T('出典'), s.src.map(function (x) { var u = safeUrl(x.url); return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(T(x.name)) + '</a>' : esc(T(x.name)); }).join('<br>')) : '') +
      (s.asOf ? infoRow(T('調査日'), esc(I18N.date(s.asOf)) + '<small>' + T('料金や時間は変わることがあります。お出かけ前に公式ページでご確認ください。') + '</small>') : '');
    $('info-grid').innerHTML = rows;

    var cr = (s.creatures || []).map(function (id) { return IK_BY_ID.get(id); }).filter(Boolean);
    $('creatures-sec').hidden = !cr.length;
    $('creatures').innerHTML = cr.map(function (x) {
      var p = IK_PHOTOS[x.id], g = IK_GROUP[x.group] || {};
      return '<a class="mini-card" href="ikimono.html#/ikimono/' + esc(x.id) + '">' +
        '<span class="mini-ph" data-group="' + esc(x.group) + '">' + (p && (safeUrl(p.src) || /^assets\/photos\/iki-[a-z0-9-]+\.jpg$/.test(p.src)) ? '<img class="ph-img" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' : icon(g.icon || 'paw')) + '</span>' +
        '<span class="mini-body"><b>' + esc(T(x.name)) + '</b><small>' + esc(T(x.catch)) + '</small></span></a>';
    }).join('');

    var near = CARD.nearest(ITEMS, s, 6).map(function (x) { return { s: BY_ID.get(x.it.id), d: x.d }; });
    $('nearby').innerHTML = CARD.nearCards(ITEMS, s, 6);
    $('detail-map-note').textContent = s.nostamp
      ? (s.geoLevel === 'block' ? T('ピンは住所の番地付近です（目安）。小さな点は近くのスポットです。') : T('ピンは集落の中心あたりです（番地までは分かっていません）。正確な場所は「Googleマップで開く」でご確認ください。小さな点は近くのスポットです。'))
      : T('赤い円の中がスタンプを押せる範囲（およそ{r}m）です。小さな点は近くのスポットで、赤い点はスタンプ済みです。', { r: radius(s) });
    return near;
  }

  /* ---------- 一覧にもどる ---------- */
  // さがす画面から開いたときは、前の条件の一覧へ。そうでなければ、この観光マップの一覧へ
  var lastListHash = '#/';
  function setBack() {
    var b = $('back-link'), fromSearch = NAV && NAV.fromSearch();
    b.setAttribute('href', fromSearch ? NAV.searchHref('#/kanko') : lastListHash);
    if (fromSearch) b.setAttribute('data-search', 'back'); else b.removeAttribute('data-search');
    $('back-t').textContent = fromSearch ? T('一覧にもどる') : T('観光マップにもどる');
  }

  /* ---------- router ---------- */
  function show(which) {
    $('view-list').hidden = which !== 'list';
    $('view-detail').hidden = which !== 'detail';
  }
  function scrollToFilters() {
    // 上の帯は画面上に貼りつくので、帯のすぐ上の箱の下端を一覧の始まりとみなす
    var bar = $('cond-bar'), prev = bar.previousElementSibling;
    var top = (prev ? prev.getBoundingClientRect().bottom : bar.getBoundingClientRect().top) + window.scrollY;
    if (window.scrollY > top) window.scrollTo(0, Math.max(0, top));
  }
  function refresh() {
    renderStatus();
    if (view === 'list') { renderList(); renderGuide(); }
    else if (view === 'detail' && current) { showDetail(current, true); }
  }
  function goList(area) {
    var from = view, changed = state.area !== area;
    state.area = area;
    if (changed) shown = PAGE;
    view = 'list';
    current = null;
    show('list');
    var a = AREA[area];
    lastListHash = a ? '#/area/' + area : '#/';
    document.title = a ? T('{area}の観光スポット｜{site}', { area: T(a.label), site: SITE }) : SITE;
    renderStatus();
    renderGuide();
    renderList();
    if (from === 'detail' && !changed) window.scrollTo(0, listScrollY);
    else if (from === 'detail') window.scrollTo(0, 0);
    else if (changed && from === 'list') scrollToFilters();
  }
  function showDetail(s, keepScroll) {
    var near = renderDetail(s);
    renderDetailPhoto(s);
    if (!keepScroll) window.scrollTo(0, 0);
    showDetailMap(s, near);
  }
  function goDetail(s) {
    if (view === 'list') listScrollY = window.scrollY;
    view = 'detail';
    current = s;
    show('detail');
    setBack();
    document.title = T('{name}｜{site}', { name: T(s.name), site: SITE });
    showDetail(s, false);
  }
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/spot\/([a-z0-9-]+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    m = h.match(/^\/area\/([a-z]+)\/?$/);
    goList(m && AREA[m[1]] ? m[1] : 'all');
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.stamp-btn');
    if (!b) return;
    var s = BY_ID.get(b.getAttribute('data-stamp'));
    // スマホは、押した操作の中で音の準備をしておかないと、あとで効果音が鳴らせない
    if (s && FX && !stampOf(s)) FX.unlock();
    if (s) tryStamp(s);
  });
  // 並び替え・エリア・スタンプの選ぶ画面
  var sortSheet = SH.make('k-sort-sheet', 'sort', TEXT.sort, 'data-sort', function (v) {
    if (v !== 'distance') { state.sort = 'area'; sortStatus(''); resetShown(); renderList(); scrollToFilters(); return; }
    if (state.here && !onIsland()) { state.sort = 'area'; sortStatus(TEXT.offIsland); resetShown(); renderList(); return; }
    if (state.here) { state.sort = 'distance'; resetShown(); renderList(); scrollToFilters(); return; }
    sortStatus(TEXT.locating);
    locate(function () {
      if (!onIsland()) {
        state.sort = 'area'; sortStatus(TEXT.offIsland); resetShown(); renderList(); updateMapHere();
        if (guide.status === 'idle') { guide = { status: 'ok', msg: '' }; renderGuide(); }
        return;
      }
      state.sort = 'distance';
      sortStatus('');
      resetShown(); renderList();
      updateMapHere();
      if (guide.status === 'idle') { guide = { status: 'ok', msg: '' }; renderGuide(); }
    }, function (msg) { state.sort = 'area'; sortStatus(T('{msg}{note}', { msg: msg, note: TEXT.fallback })); renderList(); }, false);
  });
  var areaSheet = SH.make('k-area-sheet', 'pin', TEXT.area, 'data-area', function (k) {
    var target = k === 'all' ? '#/' : '#/area/' + k;
    if (location.hash === target || (!location.hash && target === '#/')) return;
    resetShown();
    location.hash = target;
  });
  // 観光の［種類］：観光スポット8種・体験5種（さがす画面と同じ分け方）
  var KK = CARD.KANKO_KIND_TEXT;
  function kindIcon(kind) {
    var k = CARD.KANKO_KINDS.filter(function (x) { return x.key === kind; })[0];
    return k ? k.ic : kind === 'act' ? 'backpack' : 'flag';
  }
  var kindSheet = SH.make('k-kind-sheet', 'flag', KK.title, 'data-kkind', function (k) {
    state.type = k; resetShown(); renderList(); scrollToFilters();
  });
  function kindRows() {
    var inAS = function (s) { return matchesSt(s) && (state.area === 'all' || s.area === state.area); };
    function row(kind, label, ic) { return SH.opt('data-kkind', kind, label, '', countWhere(function (s) { return inAS(s) && CARD.kankoKindMatch(s, kind); }), state.type === kind, ic); }
    function grp(g, head, allLabel) {
      return ['<li class="sh-sec" role="presentation">' + esc(head) + '</li>', row(g, allLabel, g === 'act' ? 'backpack' : 'flag')]
        .concat(CARD.KANKO_KINDS.filter(function (k) { return k.grp === g; }).map(function (k) { return row(k.key, k.label, k.ic); }));
    }
    return [row('all', KK.all, '')].concat(grp('spot', KK.spot, KK.spotAll), grp('act', KK.act, KK.actAll)).join('');
  }
  var stSheet = SH.make('k-st-sheet', 'stamp', TEXT.stamp, 'data-st', function (k) {
    state.st = k; resetShown(); renderList(); scrollToFilters();
  });
  function countWhere(fn) { var hit = baseHit(); return hit.filter(fn).length; }
  $('s-chips').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'k-sort-btn') {
      return sortSheet.open(SH.opt('data-sort', 'area', TEXT.sortAreaLong, '', null, !byDistance(), 'sort') +
        SH.opt('data-sort', 'distance', TEXT.sortDistLong, '', null, byDistance(), 'locate'), b);
    }
    if (b.id === 'k-area-btn') {
      var inType = function (s) { return matchesType(s) && matchesSt(s); };
      return areaSheet.open(SH.opt('data-area', 'all', TEXT.allAreas, '', countWhere(inType), state.area === 'all') +
        AREAS.map(function (a) {
          return SH.opt('data-area', a.key, T(a.label), T(a.town), countWhere(function (s) { return s.area === a.key && inType(s); }), state.area === a.key);
        }).join(''), b);
    }
    if (b.id === 'k-kind-btn') return kindSheet.open(kindRows(), b);
    if (b.id === 'k-st-btn') {
      var inAT = function (s) { return matchesType(s) && (state.area === 'all' || s.area === state.area); };
      return stSheet.open(SH.opt('data-st', 'all', TEXT.stAll, '', countWhere(inAT), state.st === 'all') +
        SH.opt('data-st', 'todo', TEXT.stTodo, '', countWhere(function (s) { return inAT(s) && !s.nostamp && !stampOf(s); }), state.st === 'todo') +
        SH.opt('data-st', 'done', TEXT.stDone, '', countWhere(function (s) { return inAT(s) && !!stampOf(s); }), state.st === 'done'), b);
    }
    var kd = b.getAttribute('data-kind');
    if (!kd) return;
    state.type = state.type === kd ? 'all' : kd;
    resetShown(); renderList();
    var again = $('s-chips').querySelector('[data-kind="' + kd + '"]');
    if (again) again.focus({ preventScroll: true });
  });
  $('results').addEventListener('click', function (e) { if (e.target.closest('#more-btn')) showMore(); });
  var timer = null;
  $('q').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    timer = setTimeout(function () { state.q = v; resetShown(); renderList(); }, 120);
  });
  function sortStatus(msg) { var el = $('sort-status'); el.textContent = msg; el.hidden = !msg; }
  $('guide-act').addEventListener('change', function () { if (state.here) renderGuide(); });

  // 位置情報をすでに許可してもらっている端末では、開いたときに現在地を確かめる（島にいればクエストがすぐ始まる。新たな許可は求めない）
  if (!TEST && navigator.permissions && navigator.permissions.query && 'geolocation' in navigator) {
    navigator.permissions.query({ name: 'geolocation' }).then(function (r) {
      if (r.state !== 'granted' || state.here) return;
      locate(function () {
        if (guide.status === 'idle') guide = { status: 'ok', msg: '' };
        renderGuide(); updateMapHere();
      }, function () {}, false);
    }).catch(function () {});
  }

  window.addEventListener('hashchange', route);
  // ほかのタブでスタンプを押したときも表示をそろえる
  window.addEventListener('storage', function (e) { if (e.key === BOOK_KEY) { book = load(); refresh(); } });
  if (TEST) {
    $('main').insertAdjacentHTML('afterbegin', '<div class="test-banner" role="note"><b>お試しモード</b>' +
      '<span>現在地を奄美空港にしています。どこからでもスタンプを押せます（試しのスタンプは、このタブを閉じると消えます）。</span>' +
      '<a href="kanko.html' + location.hash + '">お試しを終える</a></div>');
    locate(function () { if (guide.status === 'idle') guide = { status: 'ok', msg: '' }; renderGuide(); updateMapHere(); }, function () {}, false);
  }

  route();
})();
