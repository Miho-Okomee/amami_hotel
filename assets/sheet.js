/* 絞り込みのボタンと、下から出る選ぶ画面（並び替え・エリアなど）
   スタンプ（観光マップ）と生き物図鑑のページで使う。さがす画面（app.js）と同じ見た目・同じ動き */
(function () {
  'use strict';

  // 言葉（ほかの言語にするときはここを訳す。window.AMAMI_TEXT.sheet で上書きできる）
  var T = (window.I18N && window.I18N.T) || function (s, v) { return v ? String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : s; };
  var TEXT = Object.assign({ close: T('閉じる'), closeOf: T('{t}を閉じる'), count: function (n) { return T('{n}件', { n: n }); } }, (window.AMAMI_TEXT || {}).sheet || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) { return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }

  // ［並び替え▼］［エリア▼］のような、押すと選ぶ画面が開くボタン
  function chip(id, ic, text, set, label) {
    return '<button type="button" class="s-chip s-dd' + (set ? ' is-set' : '') + '" id="' + esc(id) + '" aria-haspopup="dialog" aria-label="' + esc(label) + '">' +
      icon(ic) + '<span>' + esc(text) + '</span>' + icon('down', 'icon s-dn') + '</button>';
  }
  // ［観光スポット］のような、押すたびに入り切りするボタン
  function toggle(attr, key, ic, text, on) {
    return '<button type="button" class="s-chip" ' + attr + '="' + esc(key) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + (ic ? icon(ic) : '') + '<span>' + esc(text) + '</span></button>';
  }
  // 選ぶ画面の1行。n は件数（数なら「◯件」、文字ならそのまま。例：生き物図鑑の「5種」）
  function opt(attr, key, title, sub, n, on, ic) {
    return '<li><button type="button" class="sh-opt" ' + attr + '="' + esc(key) + '"' + (on ? ' aria-current="true"' : '') + '>' + (ic ? icon(ic) : '') +
      '<span class="sh-txt">' + esc(title) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
      (n != null ? '<span class="sh-n">' + esc(typeof n === 'string' ? n : TEXT.count(n)) + '</span>' : '') + icon('check', 'icon sh-ck') + '</button></li>';
  }

  var opener = null; // 開いたボタンのid（一覧を描き直しても、閉じたらそこへフォーカスを戻す）
  function closed() {
    document.documentElement.classList.remove('sheet-open');
    var b = opener && document.getElementById(opener);
    if (b) b.focus({ preventScroll: true });
    opener = null;
  }
  function open(dlg, btn) {
    opener = btn && btn.id ? btn.id : null;
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    document.documentElement.classList.add('sheet-open');
    (dlg.querySelector('.sh-opt[aria-current="true"]') || dlg.querySelector('.sh-close')).focus();
  }
  function close(dlg) {
    if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); }
    else { dlg.removeAttribute('open'); closed(); }
  }
  // 選ぶ画面をページの最後に作る。onPick(key, button) は行を押したときに呼ばれる
  function make(id, ic, title, attr, onPick) {
    var html = '<dialog class="sheet" id="' + esc(id) + '" aria-labelledby="' + esc(id) + '-t">' +
      '<div class="sh-grab" aria-hidden="true"></div>' +
      '<div class="sh-head"><h2 class="sh-title" id="' + esc(id) + '-t">' + icon(ic) + esc(title) + '</h2>' +
      '<button type="button" class="sh-close" data-close aria-label="' + esc(TEXT.closeOf.replace('{t}', title)) + '">' + icon('x') + '</button></div>' +
      '<div class="sh-body"><ul class="sh-list" id="' + esc(id) + '-list"></ul></div></dialog>';
    document.body.insertAdjacentHTML('beforeend', html);
    var dlg = document.getElementById(id);
    dlg.addEventListener('close', closed);
    // 外側（暗いところ）や×を押したら閉じる
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-close]')) return close(dlg);
      var b = e.target.closest('[' + attr + ']');
      if (!b) return;
      close(dlg);
      onPick(b.getAttribute(attr), b);
    });
    return {
      el: dlg,
      list: document.getElementById(id + '-list'),
      open: function (rowsHtml, btn) { this.list.innerHTML = rowsHtml; open(dlg, btn); }
    };
  }

  window.AmamiSheet = { chip: chip, toggle: toggle, opt: opt, make: make, open: open, close: close };
})();
