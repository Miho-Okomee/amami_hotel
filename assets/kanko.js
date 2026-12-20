/* 奄美大島 観光マップ — 一覧（スタンプ帳）・詳細・地図・GPSスタンプラリー
   スタンプはこの端末の localStorage にだけ保存し、位置情報はどこにも送らない */
(function () {
  'use strict';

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
  var TILE_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
  var SITE = '奄美大島 観光マップ';
  var KEY = 'amami-kanko-stamps-v1';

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
    return ['北', '北東', '東', '南東', '南', '南西', '西', '北西'][Math.round(deg / 45) % 8];
  }
  function fmtKm(d) { return d < 0.1 ? 'すぐ近く' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km'; }
  // 道のりは直線のおよそ1.4倍、車は時速35kmほど、歩きは分速70mほどとして目安を出す
  function travel(d) {
    var road = d * 1.4;
    if (road < 1.2) return '歩いて約' + Math.max(1, Math.round(road * 1000 / 70)) + '分';
    var min = Math.max(1, Math.round(road / 35 * 60));
    return '車で約' + (min >= 90 ? Math.round(min / 6) / 10 + '時間' : min + '分');
  }
  function isAct(s) { return s.cat === 'dye' || s.cat === 'retreat' || s.cat === 'nature'; }
  function pts(s) { return isAct(s) ? D.points.activity : D.points.spot; }
  function radius(s) { return s.radius || D.radius; }
  function catIcon(s) { return s.cat === 'dye' ? 'drop' : s.cat === 'retreat' ? 'lotus' : s.cat === 'nature' ? 'leaf' : 'flag'; }
  var FAV = window.AmamiFav || null;
  function typeLabel(s) { return isAct(s) ? '体験' : '観光スポット'; }
  function dirUrl(s) { return 'https://www.google.com/maps/dir/?api=1&destination=' + s.lat + ',' + s.lng + '&travelmode=driving'; }
  function gmaps(s) { return 'https://www.google.com/maps/search/?api=1&query=' + s.lat + ',' + s.lng; }

  var HAY = new Map(SP.map(function (s) {
    var a = AREA[s.area], c = CAT[s.cat];
    var txt = [s.name, s.kana, kata2hira(s.name), a.label, a.town, c.label, typeLabel(s), s.place, s.addr, s.catch, s.desc, s.tips, s.kw,
      (s.menus || []).map(function (m) { return m.name; }).join(' ')].join(' ');
    return [s.id, norm(txt)];
  }));

  /* ---------- stamp book (localStorage) ---------- */
  var memStore = null;
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (o && o.v === 1 && o.stamps && typeof o.stamps === 'object') return o;
    } catch (e) { /* storage unavailable */ }
    return memStore || { v: 1, stamps: {} };
  }
  var book = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(book)); } catch (e) { memStore = book; }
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
    return long ? d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日' : (d.getMonth() + 1) + '.' + d.getDate();
  }
  function stampMark(s, st, cls) {
    return '<span class="stamp ' + (cls || '') + '" role="img" aria-label="' + esc(s.name + 'のスタンプ（' + fmtDate(st.at, true) + '）') + '">' +
      '<span class="st-top">AMAMI</span><span class="st-name">' + esc(s.stamp) + '</span><span class="st-date">' + fmtDate(st.at) + '</span></span>';
  }

  /* ---------- state ---------- */
  var state = { area: 'all', type: 'all', st: 'all', q: '', sort: 'area', here: null, hereAt: 0 };
  var view = null;
  var listScrollY = 0;
  var current = null;

  function queryTerms() { return state.q.normalize('NFKC').split(/\s+/).map(function (w) { return norm(kata2hira(w)); }).filter(Boolean); }
  function matchesQuery(s, terms) {
    var h = HAY.get(s.id), hk = kata2hira(h);
    for (var i = 0; i < terms.length; i++) if (h.indexOf(terms[i]) === -1 && hk.indexOf(terms[i]) === -1) return false;
    return true;
  }
  function matchesType(s) { return state.type === 'all' || (state.type === 'act') === isAct(s); }
  function matchesSt(s) { return state.st === 'all' || (state.st === 'done') === !!stampOf(s); }
  function byIndex(a, b) { return INDEX.get(a.id) - INDEX.get(b.id); }
  function byDistance() { return state.sort === 'distance' && state.here; }
  function sorted(list) {
    if (byDistance()) {
      var d = new Map(list.map(function (s) { return [s.id, km(state.here, s)]; }));
      return list.slice().sort(function (a, b) { return d.get(a.id) - d.get(b.id) || byIndex(a, b); });
    }
    return list.slice().sort(byIndex);
  }
  function distLine(s) { return byDistance() ? '<p class="dist">現在地から' + fmtKm(km(state.here, s)) + '（直線・目安）</p>' : ''; }

  /* ---------- rally status ---------- */
  function renderStatus() {
    var p = totalPts(), L = levelOf(p), n = stampCount();
    var spots = SP.filter(function (s) { return !isAct(s); }), acts = SP.filter(isAct);
    var sDone = spots.filter(stampOf).length, aDone = acts.filter(stampOf).length;
    var pct = L.next ? Math.round((p - L.cur.min) / (L.next.min - L.cur.min) * 100) : 100;
    $('rally-status').innerHTML =
      '<h2 class="visually-hidden" id="rally-title">あなたのスタンプ帳</h2>' +
      '<div class="rally-level">' +
        '<span class="lv-badge" aria-hidden="true"><small>Lv.</small>' + L.lv + '</span>' +
        '<div class="lv-text"><p class="lv-label">あなたの称号</p><p class="lv-title">' + icon('crown') + esc(L.cur.title) + '</p>' +
        '<p class="lv-pts"><b>' + p + '</b>pt　スタンプ ' + n + '／' + SP.length + '（観光スポット ' + sDone + '／' + spots.length + '・体験 ' + aDone + '／' + acts.length + '）</p></div>' +
      '</div>' +
      '<div class="lv-bar" role="progressbar" aria-label="次の称号までの進み具合" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<p class="lv-next">' + (L.next ? '次の称号「' + esc(L.next.title) + '」まで、あと<b>' + (L.next.min - p) + '</b>pt' : 'いちばん上の称号です。おめでとうございます！') + '</p>' +
      '<details class="lv-rule"><summary>スタンプラリーのルール</summary>' +
        '<ul>' +
          '<li>スポットの近く（およそ' + D.radius + 'm以内）で「スタンプを押す」を押すと、スタンプがたまります。</li>' +
          '<li>観光スポットは1か所' + D.points.spot + 'pt、体験は1か所' + D.points.activity + 'pt。ポイントがたまると称号が上がります。</li>' +
          '<li>称号は全' + D.levels.length + '段階：' + D.levels.map(function (l, i) { return 'Lv.' + (i + 1) + '「' + esc(l.title) + '」'; }).join('→') + '</li>' +
          '<li>位置情報はスタンプの確認と近いスポットの案内にだけ使い、どこにも送りません。スタンプはこの端末のブラウザに保存されます（ブラウザのデータを消すとリセットされます）。</li>' +
          '<li>運転中は画面を操作しないでください。スタンプは車を止めてから押しましょう。</li>' +
        '</ul>' +
        (n ? '<button type="button" class="link-btn" id="reset-book">スタンプ帳をリセットする</button>' : '') +
      '</details>';
    var r = $('reset-book');
    if (r) r.addEventListener('click', function () {
      if (!window.confirm('集めたスタンプとポイントをすべて消します。よろしいですか？')) return;
      book = { v: 1, stamps: {} };
      save();
      refresh();
    });
  }

  /* ---------- next-spot guide ---------- */
  var guide = { status: 'idle', msg: '' };
  // 予約が必要な体験と、ガイドの同行が必要な場所
  function needsBooking(s) { return (isAct(s) && s.reserve) || !!s.guide; }
  function candidates() {
    var withAct = $('guide-act').checked;
    return SP.filter(function (s) { return !stampOf(s) && (withAct || !needsBooking(s)); })
      .map(function (s) { return { s: s, d: km(state.here, s) }; })
      .sort(function (a, b) { return a.d - b.d || byIndex(a.s, b.s); });
  }
  function renderGuide() {
    var el = $('guide-body');
    if (guide.status === 'loading') { el.innerHTML = '<p class="guide-msg">現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）</p>'; return; }
    if (guide.status === 'error') {
      el.innerHTML = '<p class="guide-msg warn">' + esc(guide.msg) + '</p><button type="button" class="btn" id="guide-go">' + icon('compass') + 'もう一度さがす</button>';
      $('guide-go').addEventListener('click', locateForGuide);
      return;
    }
    if (!state.here) {
      el.innerHTML = '<p class="guide-msg">今いる場所から、まだスタンプを押していない一番近いスポットを案内します。</p>' +
        '<button type="button" class="btn" id="guide-go">' + icon('compass') + '現在地から次のスポットをさがす</button>';
      $('guide-go').addEventListener('click', locateForGuide);
      return;
    }
    var list = candidates();
    if (!list.length) {
      el.innerHTML = stampCount() === SP.length
        ? '<p class="guide-msg done">' + icon('crown') + 'すべてのスポットでスタンプを押しました。奄美大島をめぐりつくしましたね！</p>'
        : '<p class="guide-msg">予約のいらないスポットは、すべてスタンプ済みです。「予約・ガイドが必要な場所も含める」にチェックすると、そうした場所も案内します。</p>';
      return;
    }
    var top = list[0], s = top.s, c = CAT[s.cat], a = AREA[s.area];
    el.innerHTML =
      '<div class="guide-main" data-area="' + esc(s.area) + '">' +
        '<p class="guide-dist"><span class="gd-dir">' + esc(bearing(state.here, s)) + 'へ</span><b>' + esc(fmtKm(top.d)) + '</b><span class="gd-time">' + esc(travel(top.d)) + '（目安）</span></p>' +
        '<p class="tags"><span class="tag-cat">' + icon(catIcon(s)) + esc(c.label) + '</span><span class="tag-area">' + esc(a.label) + '</span><span class="tag-pt">+' + pts(s) + 'pt</span></p>' +
        '<h3 class="guide-name"><a href="#/spot/' + esc(s.id) + '">' + esc(s.name) + '</a></h3>' +
        '<p class="guide-catch">' + esc(s.catch) + '</p>' +
        (isAct(s) && s.reserve ? '<p class="guide-note">' + icon('alert') + 'この体験は予約が必要です。出かける前に申し込んでください。</p>' : '') +
        (s.guide ? '<p class="guide-note">' + icon('alert') + 'ここはガイドツアーでしか入れません。ツアーを予約してから出かけてください。</p>' : '') +
        (s.caution ? '<p class="guide-note">' + icon('alert') + esc(s.caution) + '</p>' : '') +
        '<div class="actions">' +
          '<button type="button" class="btn stamp-btn" data-stamp="' + esc(s.id) + '">' + icon('stamp') + 'スタンプを押す</button>' +
          '<a class="btn ghost" href="' + esc(dirUrl(s)) + '" target="_blank" rel="noopener">' + icon('route') + '道順を見る</a>' +
          '<a class="btn ghost" href="#/spot/' + esc(s.id) + '">詳しく見る' + icon('right') + '</a>' +
        '</div>' +
        '<p class="stamp-msg" role="status" data-msg="' + esc(s.id) + '"></p>' +
      '</div>' +
      (list.length > 1 ? '<div class="guide-more"><p class="gm-label">ほかの候補</p><ul>' + list.slice(1, 4).map(function (x) {
        return '<li><a href="#/spot/' + esc(x.s.id) + '">' + esc(x.s.name) + '</a><span>' + esc(bearing(state.here, x.s)) + 'へ ' + esc(fmtKm(x.d)) + '</span></li>';
      }).join('') + '</ul></div>' : '') +
      '<p class="guide-foot"><button type="button" class="link-btn" id="guide-refresh">現在地を更新する</button>　距離は直線、時間は道のりのおおよその目安です。</p>';
    $('guide-refresh').addEventListener('click', locateForGuide);
  }
  function locate(ok, ng, precise) {
    if (!('geolocation' in navigator)) return ng('この端末・ブラウザでは現在地を使えません。');
    navigator.geolocation.getCurrentPosition(function (p) {
      state.here = { lat: p.coords.latitude, lng: p.coords.longitude };
      state.hereAt = Date.now();
      ok(p);
    }, function (err) {
      ng(err.code === 1
        ? '位置情報の利用が許可されていません。ブラウザ（またはスマホ）の設定で、このページの位置情報を「許可」にしてから、もう一度お試しください。'
        : '現在地を確認できませんでした。空が見える場所で、少し待ってからもう一度お試しください。');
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
    setMsg(s.id, '現在地を確認しています…', '');
    locate(function (p) {
      var d = km(state.here, s) * 1000, acc = p.coords.accuracy || 0;
      if (d <= radius(s) + Math.min(acc, 100)) { addStamp(s); return; }
      if (guide.status === 'ok' && view === 'list') renderGuide();
      setMsg(s.id,'まだスポットから離れているようです（ここから' + esc(fmtKm(d / 1000)) + '）。' +
        'スポットのそば（およそ' + radius(s) + 'm以内）で、もう一度押してください。' +
        '<a href="' + esc(dirUrl(s)) + '" target="_blank" rel="noopener">道順を見る ›</a>', 'warn');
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
    return '<p class="sd-sub">このあたりで出会えるかもしれない生き物</p><ul class="sd-creatures">' + list.map(function (c) {
      return '<li><a href="ikimono.html#/ikimono/' + esc(c.id) + '">' + esc(c.name) + '</a></li>';
    }).join('') + '</ul>';
  }
  function openDialog(s, before, after) {
    var st = stampOf(s), p = totalPts();
    $('sd-body').innerHTML =
      '<div class="sd-stamp">' + stampMark(s, st, 'big pop') + '</div>' +
      '<h2 class="sd-title" id="sd-title">スタンプを押しました！</h2>' +
      '<p class="sd-name">' + esc(s.name) + '</p>' +
      '<p class="sd-pts"><b>+' + pts(s) + 'pt</b>　合計 ' + p + 'pt</p>' +
      (after.lv > before.lv ? '<p class="sd-levelup">' + icon('crown') + 'レベルアップ！ Lv.' + after.lv + '「' + esc(after.cur.title) + '」になりました</p>'
        : after.next ? '<p class="sd-next">次の称号「' + esc(after.next.title) + '」まで、あと' + (after.next.min - p) + 'pt</p>' : '') +
      creatureLinks(s) +
      '<div class="actions sd-actions">' +
        (stampCount() < SP.length ? '<button type="button" class="btn" id="sd-next">' + icon('compass') + '次のスポットをさがす</button>' : '') +
        '<button type="button" class="btn ghost" id="sd-close">閉じる</button>' +
      '</div>';
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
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
  function scrollToGuide() {
    var top = $('guide').getBoundingClientRect().top + window.scrollY - document.querySelector('.site-header').offsetHeight - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /* ---------- photos ---------- */
  var PHOTOS = window.KANKO_PHOTOS || {};
  function photoOf(s) { var p = PHOTOS[s.id]; return p && (safeUrl(p.src) || /^assets\/photos\/kanko-[a-z-]+\.jpg$/.test(p.src)) ? p : null; }
  function cardPhoto(s) {
    var p = photoOf(s);
    return p ? '<img class="ph-img cv-photo" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cv-credit">写真：' + (p.artist ? esc(p.artist) + '／' + esc(p.license || '') : esc(p.via || '公式サイト') + 'より') + '</span>' : '';
  }
  function renderDetailPhoto(s) {
    var fig = $('detail-photo'), p = photoOf(s);
    if (!p) { fig.hidden = true; fig.innerHTML = ''; return; }
    var page = safeUrl(p.page);
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + esc(s.name + 'の写真') + '" decoding="async">' +
      '<figcaption>写真：' + (p.artist ? esc(p.artist) + '／' : '') + (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.credit || p.via || '公式サイト') + '</a>' : esc(p.credit || '')) +
      (p.license ? '（' + (safeUrl(p.licenseUrl) ? '<a href="' + esc(p.licenseUrl) + '" target="_blank" rel="noopener">' + esc(p.license) + '</a>' : esc(p.license)) + '）' : '') + 'より</figcaption>';
    fig.hidden = false;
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
        '<span class="cv-en">' + esc(c.en) + '</span><span class="cv-ja">' + esc(c.label) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(s) +
        (st ? stampMark(s, st, 'on-card') : '') +
        '<span class="cv-no">+' + pts(s) + 'pt</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="tags"><span class="tag-cat">' + icon(catIcon(s)) + esc(isAct(s) ? c.label : typeLabel(s)) + '</span><span class="tag-area">' + esc(a.label) + '</span></p>' +
        '<h3 class="card-name">' + esc(s.name) + '</h3>' +
        '<p class="card-catch">' + esc(s.catch) + '</p>' +
        (extra || '') +
        '<p class="card-addr">' + icon('pin') + '<span>' + esc(s.place) + '</span></p>' +
        '<div class="card-meta"><span class="card-st">' + (st ? icon('check') + 'スタンプ済み（' + fmtDate(st.at, true) + '）' : 'スタンプ：まだ') + '</span>' +
          '<span>' + (s.caution ? '要確認' : isAct(s) ? (s.reserve ? '要予約' : '予約なしでOK') : (s.guide ? 'ガイド同行' : '')) + '</span></div>' +
      '</div></a>';
  }
  function favCard(s, extra) { var h = card(s, extra); return FAV ? FAV.wrap(h, 'kanko', s.id, s.name) : h; }
  if (FAV) FAV.register('kanko', function (id) {
    var s = BY_ID.get(id), p = s && photoOf(s);
    return s && { name: s.name, sub: typeLabel(s) + '・' + AREA[s.area].label, img: p ? p.src : '', href: 'kanko.html#/spot/' + s.id };
  });

  /* ---------- list view ---------- */
  function renderChips(countByArea, total, cType, cSt) {
    var html = '<button type="button" class="chip" data-area="all" aria-pressed="' + (state.area === 'all') + '">全エリア ' + total + '</button>';
    AREAS.forEach(function (a) {
      html += '<button type="button" class="chip" data-area="' + a.key + '" aria-pressed="' + (state.area === a.key) + '">' + esc(a.label) + ' ' + (countByArea[a.key] || 0) + '</button>';
    });
    $('chips').innerHTML = html;
    var k = [['all', 'すべて'], ['spot', '観光スポット ' + cType.spot], ['act', '体験 ' + cType.act]].map(function (x) {
      return '<button type="button" class="chip genre" data-type="' + x[0] + '" aria-pressed="' + (state.type === x[0]) + '">' + x[1] + '</button>';
    }).join('');
    k += '<span class="chip-sep" aria-hidden="true"></span>';
    k += [['all', 'スタンプ：すべて'], ['todo', 'まだのところ ' + cSt.todo], ['done', 'スタンプ済み ' + cSt.done]].map(function (x) {
      return '<button type="button" class="chip genre st" data-st="' + x[0] + '" aria-pressed="' + (state.st === x[0]) + '">' + x[1] + '</button>';
    }).join('');
    $('kchips').innerHTML = k;
  }
  function block(title, n, cards) {
    return '<section class="area-block">' +
      '<div class="area-head"><h2>' + esc(title) + '</h2><span class="n">' + n + '件</span></div>' +
      '<div class="grid">' + cards + '</div></section>';
  }
  function renderList() {
    var terms = queryTerms();
    var hit = SP.filter(function (s) { return matchesQuery(s, terms); });
    var base = hit.filter(function (s) { return matchesType(s) && matchesSt(s); });
    var countByArea = {};
    base.forEach(function (s) { countByArea[s.area] = (countByArea[s.area] || 0) + 1; });
    var inArea = hit.filter(function (s) { return state.area === 'all' || s.area === state.area; });
    var cType = { spot: 0, act: 0 }, cSt = { todo: 0, done: 0 };
    inArea.filter(matchesSt).forEach(function (s) { cType[isAct(s) ? 'act' : 'spot']++; });
    inArea.filter(matchesType).forEach(function (s) { cSt[stampOf(s) ? 'done' : 'todo']++; });
    renderChips(countByArea, base.length, cType, cSt);

    var list = sorted(base.filter(function (s) { return state.area === 'all' || s.area === state.area; }));
    $('count').textContent = list.length;
    var html = '';
    if (!list.length) {
      html = '<p class="empty">条件に合うスポットが見つかりませんでした。エリア・種類・キーワードを変えてお試しください。</p>';
    } else if (AREA[state.area]) {
      html = block(AREA[state.area].label + '（' + AREA[state.area].town + '）', list.length, list.map(function (s) { return favCard(s, distLine(s)); }).join(''));
    } else if (byDistance()) {
      html = block('現在地から近い順', list.length, list.map(function (s) { return favCard(s, distLine(s)); }).join(''));
    } else {
      AREAS.forEach(function (a) {
        var rows = list.filter(function (s) { return s.area === a.key; });
        if (!rows.length) return;
        html += block(a.label + '（' + a.town + '）', rows.length, rows.map(function (s) { return favCard(s); }).join(''));
      });
    }
    $('results').innerHTML = html;
    updateAllMap(list);
  }

  /* ---------- maps ---------- */
  var hasLeaflet = typeof window.L !== 'undefined';
  var allMap = null, allLayer = null, hereMarker = null, fitted = false;
  var detailMap = null, detailMain = null, detailNear = null, detailCircle = null;
  function tiles() { return L.tileLayer(TILE_URL, { maxZoom: 18, attribution: TILE_ATTR }); }
  function mapFallback(el) { el.innerHTML = '<p class="map-fallback">地図を読み込めませんでした。通信状況をご確認のうえ、ページを再読み込みしてください。</p>'; }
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
    return '<div class="pop-name">' + esc(s.name) + '</div><div class="pop-sub">' + esc(CAT[s.cat].label) + '・' + (st ? 'スタンプ済み' : '+' + pts(s) + 'pt') + '</div>' +
      '<a class="pop-link" href="#/spot/' + esc(s.id) + '">詳しく見る ›</a>';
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
      L.marker([s.lat, s.lng], { icon: spotIcon(s), title: s.name, alt: s.name }).bindPopup(popup(s)).addTo(allLayer);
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
    hereMarker = L.marker([state.here.lat, state.here.lng], { icon: L.divIcon({ className: 'pin-icon', html: '<span class="here-pin"></span>', iconSize: [16, 16], iconAnchor: [8, 8] }), title: '現在地', zIndexOffset: 2000 })
      .bindTooltip('現在地', { direction: 'top', offset: [0, -8] }).addTo(allMap);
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
      L.marker([n.s.lat, n.s.lng], { icon: spotIcon(n.s), title: n.s.name, alt: n.s.name })
        .bindTooltip(esc(n.s.name), { direction: 'top', offset: [0, -8] })
        .on('click', function () { location.hash = '#/spot/' + n.s.id; })
        .addTo(detailNear);
    });
    if (detailMain) detailMain.remove();
    if (detailCircle) detailCircle.remove();
    detailCircle = L.circle([s.lat, s.lng], { radius: radius(s), color: '#C94F3D', weight: 1.5, fillColor: '#C94F3D', fillOpacity: 0.08, interactive: false }).addTo(detailMap);
    detailMain = L.marker([s.lat, s.lng], { icon: L.divIcon({ className: 'pin-icon', html: '<span class="pin main"></span>', iconSize: [32, 32], iconAnchor: [16, 38], popupAnchor: [0, -34] }), title: s.name, alt: s.name, zIndexOffset: 1000 })
      .bindPopup('<div class="pop-name">' + esc(s.name) + '</div><a class="pop-link" href="' + esc(dirUrl(s)) + '" target="_blank" rel="noopener">Googleマップで道順を見る ›</a>')
      .addTo(detailMap);
    detailMap.setView([s.lat, s.lng], 15);
  }

  /* ---------- detail view ---------- */
  function infoRow(label, html) { return '<div class="info-row"><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }
  function stampPanel(s) {
    var st = stampOf(s);
    if (st) {
      return '<div class="stamp-panel done">' + stampMark(s, st, 'mid') +
        '<div><p class="sp-title">スタンプ済み</p><p class="sp-sub">' + esc(fmtDate(st.at, true)) + 'に押しました（+' + pts(s) + 'pt）</p></div></div>';
    }
    return '<div class="stamp-panel">' +
      '<button type="button" class="btn stamp-btn" data-stamp="' + esc(s.id) + '">' + icon('stamp') + 'スタンプを押す（+' + pts(s) + 'pt）</button>' +
      '<p class="sp-sub">' + esc(s.stampSpot || 'スポット') + 'のそば（およそ' + radius(s) + 'm以内）で押せます。</p>' +
      '<p class="stamp-msg" role="status" data-msg="' + esc(s.id) + '"></p>' +
    '</div>';
  }
  function menusHtml(s) {
    if (!s.menus || !s.menus.length) return '';
    return '<ul class="menu-list">' + s.menus.map(function (m) {
      return '<li><b>' + esc(m.name) + '</b>' + (m.price ? '<span>' + esc(m.price) + '</span>' : '') + (m.time ? '<span>' + esc(m.time) + '</span>' : '') + (m.note ? '<small>' + esc(m.note) + '</small>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function renderDetail(s) {
    var c = CAT[s.cat], a = AREA[s.area];
    var url = safeUrl(s.url);
    $('detail-head').innerHTML =
      '<div class="detail-tags"><span class="tag-cat lg"><span class="bubble">' + icon(catIcon(s)) + '</span>' + esc(typeLabel(s)) + '</span><span class="tag-sub">' + esc(c.label) + '</span></div>' +
      '<p style="margin-top:16px"><a class="area-pill" href="#/area/' + esc(s.area) + '">' + icon('pin') + esc(a.label + '（' + a.town + '）') + '</a></p>' +
      '<h1 class="detail-name">' + esc(s.name) + '</h1>' +
      (s.kana ? '<p class="detail-kana">' + esc(s.kana) + '</p>' : '') +
      (FAV ? FAV.big('kanko', s.id) : '') +
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>' + esc(s.addr || s.place) + '</span></li>' +
        (url ? '<li>' + icon('web') + '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(shortUrl(url)) + '</a></li>' : '') +
        (s.tel ? '<li>' + icon('tel') + '<a href="' + esc(telHref(s.tel)) + '">' + esc(s.tel) + '</a></li>' : '') +
        (s.guide ? '<li>' + icon('alert') + '<span>' + esc(s.guide) + '</span></li>' : '') +
        (s.caution ? '<li class="caution">' + icon('alert') + '<span>' + esc(s.caution) + '</span></li>' : '') +
      '</ul>' +
      '<p class="detail-catch"><span class="catch-label">ひとことで言うと</span><strong>' + esc(s.catch) + '</strong></p>' +
      '<p class="detail-lead">' + esc(s.desc) + '</p>' +
      stampPanel(s) +
      '<div class="actions">' +
        '<a class="btn ghost" href="' + esc(dirUrl(s)) + '" target="_blank" rel="noopener">' + icon('route') + '道順を見る</a>' +
        (url ? '<a class="btn ghost" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + (isAct(s) ? '予約・詳細ページ' : '公式ページ') + 'を開く</a>' : '') +
      '</div>';

    var rows =
      infoRow('種類', esc(typeLabel(s) + '（' + c.label + '）')) +
      infoRow('エリア', '<a href="#/area/' + esc(s.area) + '">' + esc(a.label + '（' + a.town + '）') + '</a>') +
      infoRow('所在地', esc(s.addr || s.place) + (s.addrNote ? '<small>' + esc(s.addrNote) + '</small>' : ''));
    if (isAct(s)) {
      rows += infoRow('体験メニュー', menusHtml(s) || '掲載なし') +
        infoRow('営業時間', esc(s.hours || '掲載なし')) +
        infoRow('定休日', esc(s.closed || '掲載なし')) +
        infoRow('予約', s.reserve ? '必要' + (s.reserveNote ? '<small>' + esc(s.reserveNote) + '</small>' : '') : '不要' + (s.reserveNote ? '<small>' + esc(s.reserveNote) + '</small>' : ''));
    } else {
      if (s.hours) rows += infoRow('開いている時間', esc(s.hours));
      if (s.fee) rows += infoRow('料金', esc(s.fee));
    }
    rows += infoRow('楽しみ方', esc(s.tips || '—')) +
      infoRow('気をつけたいこと', s.rules && s.rules.length ? '<ul class="rule-list">' + s.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '特になし') +
      (s.tel ? infoRow('電話番号', '<a href="' + esc(telHref(s.tel)) + '">' + esc(s.tel) + '</a>') : '') +
      infoRow('WEB', url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(shortUrl(url)) + '</a>' : '掲載なし') +
      infoRow('スタンプ', esc(s.stampSpot || 'スポット') + 'から、およそ' + radius(s) + 'm以内で押せます（' + pts(s) + 'pt）' + (s.asOf ? '' : '')) +
      infoRow('地図', '<a href="' + esc(gmaps(s)) + '" target="_blank" rel="noopener">Googleマップで開く</a><small>ピンは' + esc(s.stampSpot || 'スポット') + 'の位置です（目安）</small>') +
      (s.asOf ? infoRow('情報の時点', esc(s.asOf) + '<small>料金や時間は変わることがあります。お出かけ前に公式ページでご確認ください。</small>') : '');
    $('info-grid').innerHTML = rows;

    var cr = (s.creatures || []).map(function (id) { return IK_BY_ID.get(id); }).filter(Boolean);
    $('creatures-sec').hidden = !cr.length;
    $('creatures').innerHTML = cr.map(function (x) {
      var p = IK_PHOTOS[x.id], g = IK_GROUP[x.group] || {};
      return '<a class="mini-card" href="ikimono.html#/ikimono/' + esc(x.id) + '">' +
        '<span class="mini-ph" data-group="' + esc(x.group) + '">' + (p && (safeUrl(p.src) || /^assets\/photos\/iki-[a-z0-9-]+\.jpg$/.test(p.src)) ? '<img class="ph-img" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' : icon(g.icon || 'paw')) + '</span>' +
        '<span class="mini-body"><b>' + esc(x.name) + '</b><small>' + esc(x.catch) + '</small></span></a>';
    }).join('');

    var near = SP.filter(function (x) { return x.id !== s.id; })
      .map(function (x) { return { s: x, d: km(s, x) }; })
      .sort(function (x, y) { return x.d - y.d || byIndex(x.s, y.s); })
      .slice(0, 8);
    $('nearby').innerHTML = near.map(function (n) { return favCard(n.s, '<p class="dist">ここから' + fmtKm(n.d) + '（直線）</p>'); }).join('');
    $('detail-map-note').textContent = '赤い円の中がスタンプを押せる範囲（およそ' + radius(s) + 'm）です。小さな点は近くのスポットで、赤い点はスタンプ済みです。';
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
  function refresh() {
    renderStatus();
    if (view === 'list') { renderList(); renderGuide(); }
    else if (view === 'detail' && current) { showDetail(current, true); }
  }
  function goList(area) {
    var from = view, changed = state.area !== area;
    state.area = area;
    view = 'list';
    current = null;
    show('list');
    var a = AREA[area];
    crumbs(a ? [['観光マップ', '#/'], [a.label]] : [['観光マップ']]);
    document.title = a ? a.label + 'の観光スポット｜' + SITE : SITE;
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
    var a = AREA[s.area];
    crumbs([['観光マップ', '#/'], [a.label, '#/area/' + s.area], [s.name]]);
    document.title = s.name + '｜' + SITE;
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
    if (s) tryStamp(s);
  });
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    var area = b.getAttribute('data-area');
    var target = area === 'all' ? '#/' : '#/area/' + area;
    if (location.hash === target || (!location.hash && target === '#/')) return;
    location.hash = target;
  });
  $('kchips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    if (b.hasAttribute('data-type')) state.type = b.getAttribute('data-type');
    if (b.hasAttribute('data-st')) state.st = b.getAttribute('data-st');
    renderList();
  });
  var timer = null;
  $('q').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    timer = setTimeout(function () { state.q = v; renderList(); }, 120);
  });
  function sortStatus(msg) { var el = $('sort-status'); el.textContent = msg; el.hidden = !msg; }
  function backToArea(msg) { state.sort = 'area'; $('sort').value = 'area'; sortStatus(msg); renderList(); }
  $('sort').value = 'area';
  $('sort').addEventListener('change', function (e) {
    if (e.target.value !== 'distance') { state.sort = 'area'; sortStatus(''); renderList(); return; }
    sortStatus('現在地を確認しています…（位置情報の利用を求められたら「許可」を選んでください）');
    locate(function () {
      if ($('sort').value !== 'distance') return;
      state.sort = 'distance';
      sortStatus('');
      renderList();
      updateMapHere();
      if (guide.status === 'idle') { guide = { status: 'ok', msg: '' }; renderGuide(); }
    }, function (msg) { if ($('sort').value === 'distance') backToArea(msg + '（エリア順で表示しています）'); }, false);
  });
  $('guide-act').addEventListener('change', function () { if (state.here) renderGuide(); });

  var toTop = $('to-top');
  toTop.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', function () { toTop.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  window.addEventListener('hashchange', route);
  // ほかのタブでスタンプを押したときも表示をそろえる
  window.addEventListener('storage', function (e) { if (e.key === KEY) { book = load(); refresh(); } });

  route();
})();
