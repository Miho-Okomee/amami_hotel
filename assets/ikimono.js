/* 奄美大島 生き物図鑑 — 画面の組み立て（一覧・詳細） */
(function () {
  'use strict';

  // 言葉の切り替え（assets/i18n.js）。無いときは日本語のまま
  var I18N = window.I18N || { lang: 'ja', T: function (s, v) { return v ? String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : s; }, orig: function () { return ''; }, date: function (s) { return s; }, ja: '' };
  var T = I18N.T;
  var TC = I18N.TC || function (c, x, v) { return T(x, v); };
  var EN = I18N.lang !== 'ja';
  var D = window.IKIMONO_DATA;
  var SP = D.species;
  var PHOTOS = window.IKIMONO_PHOTOS || {};
  var GROUPS = D.groups.filter(function (g) { return SP.some(function (s) { return s.group === g.key; }); });
  var GROUP = {}, TIER = {};
  GROUPS.forEach(function (g) { GROUP[g.key] = g; });
  D.tiers.forEach(function (t) { TIER[t.key] = t; });
  var BY_ID = new Map(SP.map(function (s) { return [s.id, s]; }));
  var INDEX = new Map(SP.map(function (s, i) { return [s.id, i]; }));
  var SITE = T('奄美大島 生き物図鑑');

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) { return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−・（）()]/g, ''); }
  function kata2hira(s) { return String(s || '').replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }

  var HAY = new Map(SP.map(function (s) {
    var g = GROUP[s.group], t = TIER[s.tier];
    var f = [s.name, s.en, s.sci, g.label, t.label, s.dist, s.size, (s.protect || []).join(' '), s.catch, s.look, s.life, s.point, s.see, s.kw];
    // 英語などの画面では、訳した文でもさがせるようにする
    var tr = EN ? [s.name, s.sci, g.label, t.label, s.dist, s.size, s.catch, s.look, s.life, s.point, s.see].concat(s.protect || []).map(function (x) { return T(x); }) : [];
    var txt = f.concat(kata2hira(s.name), tr).join(' ');
    return [s.id, norm(txt)];
  }));

  /* ---------- state ---------- */
  var state = { group: 'all', tier: 'all', q: '', sort: 'book' };
  var view = null;
  var listScrollY = 0;

  function queryTerms() { return state.q.normalize('NFKC').split(/\s+/).map(function (w) { return norm(kata2hira(w)); }).filter(Boolean); }
  function matches(s, terms) {
    var h = HAY.get(s.id), hk = kata2hira(h);
    for (var i = 0; i < terms.length; i++) if (h.indexOf(terms[i]) === -1 && hk.indexOf(terms[i]) === -1) return false;
    return true;
  }
  var collator = new Intl.Collator(EN ? I18N.lang : 'ja');
  function sorted(list) {
    // 日本語は五十音順、英語などは訳した名前のABC順
    if (state.sort === 'kana') return list.slice().sort(function (a, b) { return EN ? collator.compare(T(a.name), T(b.name)) : collator.compare(kata2hira(a.name), kata2hira(b.name)); });
    return list.slice().sort(function (a, b) { return INDEX.get(a.id) - INDEX.get(b.id); });
  }

  /* ---------- photos ---------- */
  function okSrc(u) { return safeUrl(u) || /^assets\/photos\/iki-[a-z0-9-]+\.jpg$/.test(u || ''); }
  function photoOf(s) { var p = PHOTOS[s.id]; return p && okSrc(p.src) ? p : null; }
  function cardPhoto(s) {
    var p = photoOf(s);
    return p ? '<img class="ph-img cv-photo" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cv-credit">' + T('写真：{c}より', { c: esc(T(p.via || 'iNaturalist')) }) + '</span>' : '';
  }
  function renderDetailPhoto(s) {
    var fig = $('detail-photo'), p = photoOf(s);
    if (!p) {
      fig.innerHTML = '<div class="no-photo" data-group="' + esc(s.group) + '">' + icon(GROUP[s.group].icon) + '<span>' + T('写真は準備中です') + '</span></div>';
      fig.hidden = false;
      return;
    }
    var page = safeUrl(p.page), lic = safeUrl(p.licenseUrl);
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + esc(T('{n}の写真', { n: T(s.name) })) + '" decoding="async">' +
      '<figcaption>' + T('写真：{c}より', { c: esc(T(p.artist || '撮影者不明')) + T('／') +
        (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(T(p.via || 'iNaturalist')) + '</a>' : esc(T(p.via || ''))) +
        (p.license ? T('（{x}）', { x: lic ? '<a href="' + esc(lic) + '" target="_blank" rel="noopener">' + esc(T(p.license)) + '</a>' : esc(T(p.license)) }) : '') }) +
        (p.note ? '<br>' + esc(T(p.note)) : '') +
      '</figcaption>';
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
  function protectShort(s) { return s.protect && s.protect.length ? (s.protect.length > 1 ? T('{x}ほか', { x: T(s.protect[0]) }) : T(s.protect[0])) : T('保護の指定：なし'); }
  function card(s, extra) {
    var g = GROUP[s.group], t = TIER[s.tier];
    return '<a class="card" href="#/ikimono/' + esc(s.id) + '">' +
      '<div class="cv" data-group="' + esc(s.group) + '" aria-hidden="true">' +
        '<span class="cv-en">' + esc(g.en) + '</span><span class="cv-ja"' + I18N.ja + '>' + esc(g.label) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(s) +
        '<span class="cv-no">No.' + (INDEX.get(s.id) + 1) + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="tags"><span class="tag-cat">' + icon(g.icon) + esc(T(g.label)) + '</span><span class="tag-area tier-' + esc(s.tier) + '">' + esc(T(t.label)) + '</span></p>' +
        '<h3 class="card-name">' + esc(T(s.name)) + '</h3>' +
        (I18N.orig(s.name) ? '<p class="rc-ja" lang="ja">' + esc(s.name) + '</p>' : '') +
        '<p class="card-sci">' + esc(T(s.sci)) + '</p>' +
        '<p class="card-catch">' + esc(T(s.catch)) + '</p>' +
        (extra || '') +
        '<p class="card-addr">' + icon('pin') + '<span>' + esc(T(s.dist)) + '</span></p>' +
        '<div class="card-meta"><span class="card-protect">' + icon('shield') + '<span>' + esc(protectShort(s)) + '</span></span></div>' +
      '</div></a>';
  }

  /* ---------- list view（さがす画面と同じ形：キーワード・［図鑑の順▼］［分類▼］［すむ範囲▼］と件数） ---------- */
  // 言葉（ほかの言語にするときはここを訳す。window.AMAMI_TEXT.ikimono で上書きできる）
  var TEXT = Object.assign({
    sort: T('並び順'), sortBook: T('図鑑の順'), sortKana: T('五十音順'), sortBookLong: T('図鑑の順（分類ごと）'), sortKanaLong: T('五十音順（あいうえお順）'),
    group: T('分類'), allGroups: T('すべての分類'), tier: T('すむ範囲'), allTiers: T('すべての範囲'),
    count: TC('count', '種'), unit: function (n) { return T('{n}種', { n: n }); },
    empty: T('条件に合う生き物が見つかりませんでした。分類・すむ範囲・キーワードを変えてお試しください。')
  }, (window.AMAMI_TEXT || {}).ikimono || {});
  var SH = window.AmamiSheet;

  function hitByQuery() { var terms = queryTerms(); return SP.filter(function (s) { return matches(s, terms); }); }
  function inGroup(s) { return state.group === 'all' || s.group === state.group; }
  function inTier(s) { return state.tier === 'all' || s.tier === state.tier; }

  function renderChips() {
    var kana = state.sort === 'kana', g = GROUP[state.group], t = TIER[state.tier];
    var html = SH.chip('i-sort-btn', 'sort', kana ? TEXT.sortKana : TEXT.sortBook, kana, T('{k}：{v}', { k: TEXT.sort, v: kana ? TEXT.sortKanaLong : TEXT.sortBookLong })) +
      SH.chip('i-group-btn', g ? g.icon : 'paw', g ? T(g.label) : TEXT.group, !!g, T('{k}：{v}', { k: TEXT.group, v: g ? T(g.label) : TEXT.allGroups })) +
      SH.chip('i-tier-btn', 'pin', t ? T(t.label) : TEXT.tier, !!t, T('{k}：{v}', { k: TEXT.tier, v: t ? T(t.label) : TEXT.allTiers }));
    var box = $('s-chips'), ae = document.activeElement, sel = ae && box.contains(ae) && ae.id ? '#' + ae.id : null;
    box.innerHTML = html;
    var again = sel && box.querySelector(sel);
    if (again) again.focus({ preventScroll: true });
  }
  function renderCount(n) {
    var parts = [];
    if (GROUP[state.group]) parts.push(T(GROUP[state.group].label));
    if (TIER[state.tier]) parts.push(T(TIER[state.tier].label));
    parts.push(state.sort === 'kana' ? TEXT.sortKana : TEXT.sortBook);
    $('s-count').innerHTML = '<b>' + n + '</b>' + esc(TEXT.count) + '<span>' + esc(T('・') + parts.join(T('・'))) + '</span>';
  }
  function block(title, n, cards, note) {
    return '<section class="area-block">' +
      '<div class="area-head"><h2>' + esc(title) + '</h2><span class="n">' + esc(TEXT.unit(n)) + '</span></div>' +
      (note ? '<p class="block-note">' + esc(note) + '</p>' : '') +
      '<div class="grid">' + cards + '</div></section>';
  }
  function renderList() {
    var list = sorted(hitByQuery().filter(function (s) { return inGroup(s) && inTier(s); }));
    renderChips();
    renderCount(list.length);
    var tierNote = TIER[state.tier] ? T('{d}です。', { d: T(TIER[state.tier].desc) }) : '';

    var html = '';
    if (!list.length) {
      html = '<p class="empty">' + esc(TEXT.empty) + '</p>';
    } else if (GROUP[state.group] || state.sort === 'kana') {
      html = (tierNote ? '<p class="block-note lead">' + esc(tierNote) + '</p>' : '') +
        '<div class="grid">' + list.map(function (s) { return card(s); }).join('') + '</div>';
    } else {
      GROUPS.forEach(function (g) {
        var rows = list.filter(function (s) { return s.group === g.key; });
        if (!rows.length) return;
        html += block(T(g.label), rows.length, rows.map(function (s) { return card(s); }).join(''));
      });
      if (tierNote) html = '<p class="block-note lead">' + esc(tierNote) + '</p>' + html;
    }
    $('results').innerHTML = html;
  }

  /* ---------- detail view ---------- */
  function infoRow(label, html) { return '<div class="info-row"><dt>' + label + '</dt><dd>' + html + '</dd></div>'; }
  // 観光マップで「このあたりで出会えるかも」としているスポット
  function spotsRow(s) {
    var K = window.KANKO_DATA;
    if (!K) return '';
    var list = K.spots.filter(function (x) { return (x.creatures || []).indexOf(s.id) !== -1; });
    if (!list.length) return '';
    return infoRow(T('観光マップ'), list.map(function (x) { return '<a href="kanko.html#/spot/' + esc(x.id) + '">' + esc(T(x.name)) + '</a>'; }).join(T('、')) +
      '<small>' + T('{a}スタンプラリーもできます。', { a: T(s.id === 'habu' ? 'このあたりでも見かけることがあります。草むらに入らず、足もとに気をつけて歩いてください。' : (list.length === 1 && list[0].cat === 'museum' ? '施設の中で、すぐそばから観察できます。' : 'このあたりで出会えるかもしれないスポットです。')) }) + '</small>');
  }
  function renderDetail(s) {
    var g = GROUP[s.group], t = TIER[s.tier];
    $('detail-head').innerHTML =
      '<div class="detail-tags"><span class="tag-cat lg"><span class="bubble">' + icon(g.icon) + '</span>' + esc(T(g.label)) + '</span><span class="tag-sub">' + esc(T(t.label)) + '</span></div>' +
      '<p style="margin-top:16px"><a class="area-pill" href="#/group/' + esc(s.group) + '">' + icon(g.icon) + T('{g}の一覧', { g: esc(T(g.label)) }) + '</a></p>' +
      '<h1 class="detail-name">' + esc(T(s.name)) + '</h1>' +
      (I18N.orig(s.name) ? '<p class="detail-ja" lang="ja">' + esc(s.name) + '</p>' : '') +
      // 英語などの画面では名前がもう英語なので、学名だけ
      '<p class="detail-kana"><i>' + esc(T(s.sci)) + '</i>' + (s.en && !EN ? '　' + esc(s.en) : '') + '</p>' +
      (window.AmamiShare ? '<div class="d-acts">' + AmamiShare.btn(T(s.name)) + '</div>' : '') +
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>' + T('すんでいる所：{d}', { d: esc(T(s.dist)) }) + '</span></li>' +
        '<li>' + icon('shield') + '<span>' + (s.protect && s.protect.length ? esc(s.protect.map(function (x) { return T(x); }).join(T('・'))) : T('保護の指定：なし')) + '</span></li>' +
      '</ul>' +
      // 日本語の画面では、ひとことを1行に収める（文字数に合わせて字を小さくする。--n は字数）
      '<p class="detail-catch"><span class="catch-label">' + T('ひとことで言うと') + '</span><strong style="--n:' + Array.from(T(s.catch)).length + '">' + esc(T(s.catch)) + '</strong></p>' +
      '<p class="detail-lead">' + esc(T(s.look)) + '</p>' +
      '<div class="actions">' +
        '<a class="btn" href="quiz.html">' + icon('quiz') + T('生き物クイズに挑戦') + '</a>' +
        '<a class="btn ghost" href="#/group/' + esc(s.group) + '">' + icon(g.icon) + T('{g}をもっと見る', { g: esc(T(g.label)) }) + '</a>' +
      '</div>';

    $('info-grid').innerHTML =
      infoRow(T('なかま'), esc(T(g.label))) +
      infoRow(T('すむ範囲'), esc(T(t.label)) + '<small>' + esc(T(t.desc)) + '</small>') +
      infoRow(T('すんでいる所'), esc(T(s.dist))) +
      infoRow(T('大きさ'), esc(T(s.size))) +
      infoRow(T('見た目'), esc(T(s.look))) +
      infoRow(T('暮らし'), esc(T(s.life))) +
      infoRow(T('豆知識'), esc(T(s.point))) +
      infoRow(T('出会うには'), esc(T(s.see))) +
      spotsRow(s) +
      infoRow(T('保護の指定'), (s.protect && s.protect.length ? esc(s.protect.map(function (x) { return T(x); }).join(T('、'))) : TC('none', 'なし')) +
        '<small>' + esc(T('{d}時点。国内希少野生動植物種は、とったり売り買いしたりすることが法律で原則禁止されています。', { d: I18N.date(D.asOf) })) + '</small>') +
      infoRow(T('学名'), '<i>' + esc(T(s.sci)) + '</i>');

    var same = SP.filter(function (x) { return x.id !== s.id && x.group === s.group; });
    if (same.length < 3) same = same.concat(SP.filter(function (x) { return x.id !== s.id && x.group !== s.group && x.tier === s.tier; })).slice(0, 8);
    $('same-title').textContent = SP.some(function (x) { return x.id !== s.id && x.group === s.group; }) ? T('同じなかまの生き物') : T('ほかの生き物');
    $('nearby').innerHTML = same.map(function (x) { return card(x); }).join('');
  }

  /* ---------- 図鑑にもどる ---------- */
  var lastListHash = '#/';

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
  function goList(group) {
    var from = view, changed = state.group !== group;
    state.group = group;
    view = 'list';
    show('list');
    var g = GROUP[group];
    lastListHash = g ? '#/group/' + group : '#/';
    document.title = g ? T(g.label) + T('｜') + SITE : SITE;
    renderList();
    if (from === 'detail' && !changed) window.scrollTo(0, listScrollY);
    else if (from === 'detail') window.scrollTo(0, 0);
    else if (changed && from === 'list') scrollToFilters();
  }
  function goDetail(s) {
    if (view === 'list') listScrollY = window.scrollY;
    view = 'detail';
    show('detail');
    $('back-link').setAttribute('href', lastListHash);
    $('back-t').textContent = T('図鑑にもどる');
    document.title = T(s.name) + T('｜') + SITE;
    renderDetail(s);
    renderDetailPhoto(s);
    window.scrollTo(0, 0);
  }
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    var m = h.match(/^\/ikimono\/([a-z]+)\/?$/);
    if (m && BY_ID.has(m[1])) return goDetail(BY_ID.get(m[1]));
    m = h.match(/^\/group\/([a-z]+)\/?$/);
    goList(m && GROUP[m[1]] ? m[1] : 'all');
  }

  /* ---------- events ---------- */
  function countWhere(f) { return TEXT.unit(hitByQuery().filter(f).length); }
  var sortSheet = SH.make('i-sort-sheet', 'sort', TEXT.sort, 'data-sort', function (v) {
    if (state.sort === v) return;
    state.sort = v;
    renderList();
  });
  var groupSheet = SH.make('i-group-sheet', 'paw', TEXT.group, 'data-group', function (k) {
    var target = k === 'all' ? '#/' : '#/group/' + k;
    if (location.hash === target || (!location.hash && target === '#/')) return;
    location.hash = target;
  });
  var tierSheet = SH.make('i-tier-sheet', 'pin', TEXT.tier, 'data-tier', function (k) {
    if (state.tier === k) return;
    state.tier = k;
    renderList();
    scrollToFilters();
  });
  $('s-chips').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'i-sort-btn') {
      return sortSheet.open(SH.opt('data-sort', 'book', TEXT.sortBookLong, '', null, state.sort !== 'kana', 'sort') +
        SH.opt('data-sort', 'kana', TEXT.sortKanaLong, '', null, state.sort === 'kana', 'sort'), b);
    }
    if (b.id === 'i-group-btn') {
      return groupSheet.open(SH.opt('data-group', 'all', TEXT.allGroups, '', countWhere(inTier), state.group === 'all', 'paw') +
        GROUPS.map(function (g) {
          return SH.opt('data-group', g.key, T(g.label), '', countWhere(function (s) { return s.group === g.key && inTier(s); }), state.group === g.key, g.icon);
        }).join(''), b);
    }
    if (b.id === 'i-tier-btn') {
      return tierSheet.open(SH.opt('data-tier', 'all', TEXT.allTiers, '', countWhere(inGroup), state.tier === 'all', 'pin') +
        D.tiers.map(function (t) {
          return SH.opt('data-tier', t.key, T(t.label), T(t.desc), countWhere(function (s) { return s.tier === t.key && inGroup(s); }), state.tier === t.key);
        }).join(''), b);
    }
  });
  var timer = null;
  $('q').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    timer = setTimeout(function () { state.q = v; renderList(); }, 120);
  });

  window.addEventListener('hashchange', route);

  route();
})();
