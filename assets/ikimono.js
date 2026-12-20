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

  /* ---------- list view ---------- */
  function renderChips(countByGroup, countByTier, total) {
    var html = '<button type="button" class="chip" data-group="all" aria-pressed="' + (state.group === 'all') + '">すべて ' + total + '</button>';
    GROUPS.forEach(function (g) {
      html += '<button type="button" class="chip" data-group="' + g.key + '" aria-pressed="' + (state.group === g.key) + '">' +
        esc(g.label) + ' ' + (countByGroup[g.key] || 0) + '</button>';
    });
    $('chips').innerHTML = html;
    var th = '<button type="button" class="chip genre" data-tier="all" aria-pressed="' + (state.tier === 'all') + '">すむ範囲：すべて</button>';
    D.tiers.forEach(function (t) {
      th += '<button type="button" class="chip genre" data-tier="' + t.key + '" aria-pressed="' + (state.tier === t.key) + '" title="' + esc(t.desc) + '">' +
        esc(t.label) + ' ' + (countByTier[t.key] || 0) + '</button>';
    });
    $('gchips').innerHTML = th;
  }
  function block(title, n, cards, note) {
    return '<section class="area-block">' +
      '<div class="area-head"><h2>' + esc(title) + '</h2><span class="n">' + n + '種</span></div>' +
      (note ? '<p class="block-note">' + esc(note) + '</p>' : '') +
      '<div class="grid">' + cards + '</div></section>';
  }
  function renderList() {
    var terms = queryTerms();
    var hit = SP.filter(function (s) { return matches(s, terms); });
    var byTier = hit.filter(function (s) { return state.tier === 'all' || s.tier === state.tier; });
    var byGroup = hit.filter(function (s) { return state.group === 'all' || s.group === state.group; });
    var cg = {}, ct = {};
    byTier.forEach(function (s) { cg[s.group] = (cg[s.group] || 0) + 1; });
    byGroup.forEach(function (s) { ct[s.tier] = (ct[s.tier] || 0) + 1; });
    renderChips(cg, ct, byTier.length);

    var list = sorted(byTier.filter(function (s) { return state.group === 'all' || s.group === state.group; }));
    $('count').textContent = list.length;
    var tierNote = TIER[state.tier] ? TIER[state.tier].desc + 'です。' : '';

    var html = '';
    if (!list.length) {
      html = '<p class="empty">条件に合う生き物が見つかりませんでした。種類・キーワードを変えてお試しください。</p>';
    } else if (GROUP[state.group] || state.sort === 'kana') {
      html = block(GROUP[state.group] ? GROUP[state.group].label : '五十音順', list.length, list.map(function (s) { return card(s); }).join(''), tierNote);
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
  function goList(group) {
    var from = view, changed = state.group !== group;
    state.group = group;
    view = 'list';
    show('list');
    var g = GROUP[group];
    crumbs(g ? [['生き物図鑑', '#/'], [g.label]] : [['生き物図鑑']]);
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
    var g = GROUP[s.group];
    crumbs([['生き物図鑑', '#/'], [g.label, '#/group/' + s.group], [s.name]]);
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
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    var gk = b.getAttribute('data-group');
    var target = gk === 'all' ? '#/' : '#/group/' + gk;
    if (location.hash === target || (!location.hash && target === '#/')) return;
    location.hash = target;
  });
  $('gchips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.tier = b.getAttribute('data-tier');
    renderList();
  });
  var timer = null;
  $('q').addEventListener('input', function (e) {
    clearTimeout(timer);
    var v = e.target.value;
    timer = setTimeout(function () { state.q = v; renderList(); }, 120);
  });
  $('sort').value = 'book';
  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; renderList(); });

  var toTop = $('to-top');
  toTop.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('scroll', function () { toTop.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  window.addEventListener('hashchange', route);

  route();
})();
