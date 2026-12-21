/* 奄美大島 生き物図鑑 — 画面の組み立て（一覧・詳細） */
(function () {
  'use strict';

  var D = window.IKIMONO_DATA;
  var SP = D.species;
  var PHOTOS = window.IKIMONO_PHOTOS || {};
  var GROUPS = D.groups.filter(function (g) { return SP.some(function (s) { return s.group === g.key; }); });
  var GROUP = {}, TIER = {};
  GROUPS.forEach(function (g) { GROUP[g.key] = g; });
  D.tiers.forEach(function (t) { TIER[t.key] = t; });
  var BY_ID = new Map(SP.map(function (s) { return [s.id, s]; }));
  var INDEX = new Map(SP.map(function (s, i) { return [s.id, i]; }));
  var SITE = '奄美大島 生き物図鑑';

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
    var txt = [s.name, kata2hira(s.name), s.en, s.sci, g.label, t.label, s.dist, s.size, (s.protect || []).join(' '), s.catch, s.look, s.life, s.point, s.see, s.kw].join(' ');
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
  var collator = new Intl.Collator('ja');
  function sorted(list) {
    if (state.sort === 'kana') return list.slice().sort(function (a, b) { return collator.compare(kata2hira(a.name), kata2hira(b.name)); });
    return list.slice().sort(function (a, b) { return INDEX.get(a.id) - INDEX.get(b.id); });
  }

  /* ---------- photos ---------- */
  function okSrc(u) { return safeUrl(u) || /^assets\/photos\/iki-[a-z0-9-]+\.jpg$/.test(u || ''); }
  function photoOf(s) { var p = PHOTOS[s.id]; return p && okSrc(p.src) ? p : null; }
  function cardPhoto(s) {
    var p = photoOf(s);
    return p ? '<img class="ph-img cv-photo" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cv-credit">写真：' + esc(p.via || 'iNaturalist') + 'より</span>' : '';
  }
  function renderDetailPhoto(s) {
    var fig = $('detail-photo'), p = photoOf(s);
    if (!p) {
      fig.innerHTML = '<div class="no-photo" data-group="' + esc(s.group) + '">' + icon(GROUP[s.group].icon) + '<span>写真は準備中です</span></div>';
      fig.hidden = false;
      return;
    }
    var page = safeUrl(p.page), lic = safeUrl(p.licenseUrl);
    fig.innerHTML = '<img class="ph-img" src="' + esc(p.src) + '" alt="' + esc(s.name + 'の写真') + '" decoding="async">' +
      '<figcaption>写真：' + esc(p.artist || '撮影者不明') + '／' +
        (page ? '<a href="' + esc(page) + '" target="_blank" rel="noopener">' + esc(p.via || 'iNaturalist') + '</a>' : esc(p.via || '')) +
        (p.license ? '（' + (lic ? '<a href="' + esc(lic) + '" target="_blank" rel="noopener">' + esc(p.license) + '</a>' : esc(p.license)) + '）' : '') + 'より' +
        (p.note ? '<br>' + esc(p.note) : '') +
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
  function protectShort(s) { return s.protect && s.protect.length ? s.protect[0] + (s.protect.length > 1 ? 'ほか' : '') : '保護の指定：なし'; }
  function card(s, extra) {
    var g = GROUP[s.group], t = TIER[s.tier];
    return '<a class="card" href="#/ikimono/' + esc(s.id) + '">' +
      '<div class="cv" data-group="' + esc(s.group) + '" aria-hidden="true">' +
        '<span class="cv-en">' + esc(g.en) + '</span><span class="cv-ja">' + esc(g.label) + '</span>' +
        '<svg class="wave" viewBox="0 0 120 12" stroke-width="1.4"><use href="#i-wave"/></svg>' +
        cardPhoto(s) +
        '<span class="cv-no">No.' + (INDEX.get(s.id) + 1) + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="tags"><span class="tag-cat">' + icon(g.icon) + esc(g.label) + '</span><span class="tag-area tier-' + esc(s.tier) + '">' + esc(t.label) + '</span></p>' +
        '<h3 class="card-name">' + esc(s.name) + '</h3>' +
        '<p class="card-sci">' + esc(s.sci) + '</p>' +
        '<p class="card-catch">' + esc(s.catch) + '</p>' +
        (extra || '') +
        '<p class="card-addr">' + icon('pin') + '<span>' + esc(s.dist) + '</span></p>' +
        '<div class="card-meta"><span class="card-protect">' + icon('shield') + '<span>' + esc(protectShort(s)) + '</span></span></div>' +
      '</div></a>';
  }

  /* ---------- list view（さがす画面と同じ形：キーワード・［図鑑の順▼］［分類▼］［すむ範囲▼］と件数） ---------- */
  // 言葉（ほかの言語にするときはここを訳す。window.AMAMI_TEXT.ikimono で上書きできる）
  var TEXT = Object.assign({
    sort: '並び順', sortBook: '図鑑の順', sortKana: '五十音順', sortBookLong: '図鑑の順（分類ごと）', sortKanaLong: '五十音順（あいうえお順）',
    group: '分類', allGroups: 'すべての分類', tier: 'すむ範囲', allTiers: 'すべての範囲',
    count: '種', unit: function (n) { return n + '種'; },
    empty: '条件に合う生き物が見つかりませんでした。分類・すむ範囲・キーワードを変えてお試しください。'
  }, (window.AMAMI_TEXT || {}).ikimono || {});
  var SH = window.AmamiSheet;

  function hitByQuery() { var terms = queryTerms(); return SP.filter(function (s) { return matches(s, terms); }); }
  function inGroup(s) { return state.group === 'all' || s.group === state.group; }
  function inTier(s) { return state.tier === 'all' || s.tier === state.tier; }

  function renderChips() {
    var kana = state.sort === 'kana', g = GROUP[state.group], t = TIER[state.tier];
    var html = SH.chip('i-sort-btn', 'sort', kana ? TEXT.sortKana : TEXT.sortBook, kana, TEXT.sort + '：' + (kana ? TEXT.sortKanaLong : TEXT.sortBookLong)) +
      SH.chip('i-group-btn', g ? g.icon : 'paw', g ? g.label : TEXT.group, !!g, TEXT.group + '：' + (g ? g.label : TEXT.allGroups)) +
      SH.chip('i-tier-btn', 'pin', t ? t.label : TEXT.tier, !!t, TEXT.tier + '：' + (t ? t.label : TEXT.allTiers));
    var box = $('s-chips'), ae = document.activeElement, sel = ae && box.contains(ae) && ae.id ? '#' + ae.id : null;
    box.innerHTML = html;
    var again = sel && box.querySelector(sel);
    if (again) again.focus({ preventScroll: true });
  }
  function renderCount(n) {
    var parts = [];
    if (GROUP[state.group]) parts.push(GROUP[state.group].label);
    if (TIER[state.tier]) parts.push(TIER[state.tier].label);
    parts.push(state.sort === 'kana' ? TEXT.sortKana : TEXT.sortBook);
    $('s-count').innerHTML = '<b>' + n + '</b>' + esc(TEXT.count) + '<span>・' + esc(parts.join('・')) + '</span>';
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
    var tierNote = TIER[state.tier] ? TIER[state.tier].desc + 'です。' : '';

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
        html += block(g.label, rows.length, rows.map(function (s) { return card(s); }).join(''));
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
    return infoRow('観光マップ', list.map(function (x) { return '<a href="kanko.html#/spot/' + esc(x.id) + '">' + esc(x.name) + '</a>'; }).join('、') +
      '<small>' + (s.id === 'habu' ? 'このあたりでも見かけることがあります。草むらに入らず、足もとに気をつけて歩いてください。' : (list.length === 1 && list[0].cat === 'museum' ? '施設の中で、すぐそばから観察できます。' : 'このあたりで出会えるかもしれないスポットです。')) + 'スタンプラリーもできます。</small>');
  }
  function renderDetail(s) {
    var g = GROUP[s.group], t = TIER[s.tier];
    $('detail-head').innerHTML =
      '<div class="detail-tags"><span class="tag-cat lg"><span class="bubble">' + icon(g.icon) + '</span>' + esc(g.label) + '</span><span class="tag-sub">' + esc(t.label) + '</span></div>' +
      '<p style="margin-top:16px"><a class="area-pill" href="#/group/' + esc(s.group) + '">' + icon(g.icon) + esc(g.label) + 'の一覧</a></p>' +
      '<h1 class="detail-name">' + esc(s.name) + '</h1>' +
      '<p class="detail-kana"><i>' + esc(s.sci) + '</i>' + (s.en ? '　' + esc(s.en) : '') + '</p>' +
      '<ul class="detail-facts">' +
        '<li>' + icon('pin') + '<span>すんでいる所：' + esc(s.dist) + '</span></li>' +
        '<li>' + icon('shield') + '<span>' + (s.protect && s.protect.length ? esc(s.protect.join('・')) : '保護の指定：なし') + '</span></li>' +
      '</ul>' +
      '<p class="detail-catch"><span class="catch-label">ひとことで言うと</span><strong>' + esc(s.catch) + '</strong></p>' +
      '<p class="detail-lead">' + esc(s.look) + '</p>' +
      '<div class="actions">' +
        '<a class="btn" href="quiz.html">' + icon('quiz') + '生き物クイズに挑戦</a>' +
        '<a class="btn ghost" href="#/group/' + esc(s.group) + '">' + icon(g.icon) + esc(g.label) + 'をもっと見る</a>' +
      '</div>';

    $('info-grid').innerHTML =
      infoRow('なかま', esc(g.label)) +
      infoRow('すむ範囲', esc(t.label) + '<small>' + esc(t.desc) + '</small>') +
      infoRow('すんでいる所', esc(s.dist)) +
      infoRow('大きさ', esc(s.size)) +
      infoRow('見た目', esc(s.look)) +
      infoRow('暮らし', esc(s.life)) +
      infoRow('豆知識', esc(s.point)) +
      infoRow('出会うには', esc(s.see)) +
      spotsRow(s) +
      infoRow('保護の指定', (s.protect && s.protect.length ? esc(s.protect.join('、')) : 'なし') +
        '<small>' + esc(D.asOf) + '時点。国内希少野生動植物種は、とったり売り買いしたりすることが法律で原則禁止されています。</small>') +
      infoRow('学名', '<i>' + esc(s.sci) + '</i>');

    var same = SP.filter(function (x) { return x.id !== s.id && x.group === s.group; });
    if (same.length < 3) same = same.concat(SP.filter(function (x) { return x.id !== s.id && x.group !== s.group && x.tier === s.tier; })).slice(0, 8);
    $('same-title').textContent = SP.some(function (x) { return x.id !== s.id && x.group === s.group; }) ? '同じなかまの生き物' : 'ほかの生き物';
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
    document.title = g ? g.label + '｜' + SITE : SITE;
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
    $('back-t').textContent = '図鑑にもどる';
    document.title = s.name + '｜' + SITE;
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
          return SH.opt('data-group', g.key, g.label, '', countWhere(function (s) { return s.group === g.key && inTier(s); }), state.group === g.key, g.icon);
        }).join(''), b);
    }
    if (b.id === 'i-tier-btn') {
      return tierSheet.open(SH.opt('data-tier', 'all', TEXT.allTiers, '', countWhere(inGroup), state.tier === 'all', 'pin') +
        D.tiers.map(function (t) {
          return SH.opt('data-tier', t.key, t.label, t.desc, countWhere(function (s) { return s.tier === t.key && inGroup(s); }), state.tier === t.key);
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
