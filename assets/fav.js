/* ============================================================
   お気に入り（全ページ共通）
   - ♡を押した宿・お店・観光スポット・酒蔵を、この端末のブラウザ（localStorage）に保存する
   - 保存するのは一覧に出すための名前・説明・写真・リンク先。各ページを開くたびに最新の内容に更新する
   - 画面に出す言葉・読み上げ用の名前は、下の TEXT に全部まとめてある（ほかの言語にするときはここだけ訳す）
   ============================================================ */
(function () {
  'use strict';
  var KEY = 'amami-fav-v1';
  var TYPES = ['stay', 'eat', 'kanko', 'sake', 'car', 'shop'];
  var makers = {};

  /* ---------- 言葉（翻訳するのはここだけ。{name}・{n} はそのまま残す） ---------- */
  var T = (window.I18N && window.I18N.T) || function (s) { return s; };
  var TEXT = {
    btn: T('お気に入り'),                 // ♡ボタン（詳細ページ）の読み上げ用の名前。押してあるかどうかは別に伝わる
    btnOf: T('お気に入り：{name}'),       // ♡ボタン（カードの写真の右上）の読み上げ用の名前
    link: T('お気に入り'),                // メニューの「お気に入り」の読み上げ用の名前（0件のとき）
    linkN: T('お気に入り（{n}件）'),      // 同じく（1件以上のとき）
    added: T('お気に入りに追加しました'),
    removed: T('お気に入りから外しました'),
    failed: T('この端末ではお気に入りを保存できませんでした'),
    undo: T('元に戻す'),
    seeList: T('一覧を見る')
  };
  // ほかの言語のファイルが window.AMAMI_TEXT.fav を用意したら、そちらを使う
  (function (o) { if (o) for (var k in TEXT) if (typeof o[k] === 'string') TEXT[k] = o[k]; })(window.AMAMI_TEXT && window.AMAMI_TEXT.fav);
  function tx(k, v) {
    return TEXT[k].replace(/\{(\w+)\}/g, function (m, n) { return v && v[n] != null ? v[n] : m; });
  }
  var HEART = '<svg class="fav-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.v === 1 && Array.isArray(d.items)) {
        d.items = d.items.filter(function (x) { return x && TYPES.indexOf(x.t) >= 0 && typeof x.id === 'string' && typeof x.name === 'string'; });
        return d;
      }
    } catch (e) { /* 読めないときは空から */ }
    return { v: 1, items: [] };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; }
  }
  var data = load();

  function key(t, id) { return t + ':' + id; }
  function find(t, id) {
    for (var i = 0; i < data.items.length; i++) if (data.items[i].t === t && data.items[i].id === id) return i;
    return -1;
  }
  function has(t, id) { return find(t, id) >= 0; }
  function snap(t, id) {
    var m = makers[t] && makers[t](id);
    if (!m || !m.name) return null;
    return { t: t, id: id, name: String(m.name), sub: String(m.sub || ''), img: String(m.img || ''), fit: !!m.fit, href: String(m.href || '') };
  }

  /* ---------- 画面の更新 ---------- */
  function sync() {
    var n = data.items.length;
    Array.prototype.forEach.call(document.querySelectorAll('[data-fav-t]'), function (b) {
      b.setAttribute('aria-pressed', String(has(b.getAttribute('data-fav-t'), b.getAttribute('data-fav-id'))));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.fav-link'), function (a) {
      var c = a.querySelector('.fav-count');
      if (c) { c.textContent = n > 99 ? '99+' : String(n); c.hidden = !n; }
      a.setAttribute('aria-label', n ? tx('linkN', { n: n }) : tx('link'));
    });
    listeners.forEach(function (fn) { try { fn(); } catch (e) { /* 他の処理は続ける */ } });
  }
  var listeners = [];

  /* ---------- お知らせ（画面の下に少しだけ出す） ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg, action) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'fav-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
      toastEl.addEventListener('click', function (e) {
        var u = e.target.closest('[data-undo]');
        if (u && toastEl._undo) { toastEl._undo(); toastEl._undo = null; hideToast(); }
      });
    }
    // 画面の上に開いている窓（スタンプを押したときの画面など）があれば、その中に出す（窓の後ろに隠れないように）
    var host = document.querySelector('dialog[open]') || document.body;
    if (toastEl.parentNode !== host) host.appendChild(toastEl);
    clearTimeout(toastTimer);
    toastEl._undo = action && action.undo ? action.undo : null;
    toastEl.innerHTML = '<span>' + esc(msg) + '</span>' +
      (action && action.undo ? '<button type="button" class="fav-toast-act" data-undo>' + esc(tx('undo')) + '</button>' : '') +
      (action && action.link ? '<a class="fav-toast-act" href="fav.html">' + esc(tx('seeList')) + '</a>' : '');
    toastEl.classList.add('show');
    toastTimer = setTimeout(hideToast, 4000);
  }
  function hideToast() { if (toastEl) toastEl.classList.remove('show'); }

  /* ---------- 追加・削除 ---------- */
  function add(t, id, at) {
    if (has(t, id)) return true;
    var s = snap(t, id);
    if (!s) return false;
    s.at = Date.now();
    data.items.splice(at == null ? 0 : Math.min(at, data.items.length), 0, s);
    if (!save()) { data.items.splice(data.items.indexOf(s), 1); return false; }
    return true;
  }
  function addItem(item, at) {
    if (has(item.t, item.id)) return;
    data.items.splice(Math.min(at, data.items.length), 0, item);
    save();
  }
  function remove(t, id) {
    var i = find(t, id);
    if (i < 0) return null;
    var item = data.items.splice(i, 1)[0];
    save();
    return { item: item, at: i };
  }
  function toggle(t, id) {
    if (has(t, id)) {
      var r = remove(t, id);
      sync();
      if (r) toast(tx('removed'), { undo: function () { addItem(r.item, r.at); sync(); } });
      return false;
    }
    if (add(t, id)) {
      sync();
      toast(tx('added'), { link: !/fav\.html$/.test(location.pathname) });
      return true;
    }
    toast(tx('failed'));
    return false;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fav-t]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    var on = toggle(b.getAttribute('data-fav-t'), b.getAttribute('data-fav-id'));
    if (on) {
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
    }
  });
  // ほかのタブで変えたときも合わせる
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { data = load(); sync(); }
  });

  /* ---------- 各ページから使う ---------- */
  window.AmamiFav = {
    // maker(id) → { name, sub, img, fit, href }。保存ずみの項目はここで最新の内容に置きかえる
    register: function (t, maker) {
      makers[t] = maker;
      var changed = false;
      data.items.forEach(function (x, i) {
        if (x.t !== t) return;
        var s = snap(t, x.id);
        if (!s) return;
        s.at = x.at;
        if (JSON.stringify(s) !== JSON.stringify(x)) { data.items[i] = s; changed = true; }
      });
      if (changed) save();
    },
    has: has,
    list: function () { return data.items.slice(); },
    remove: function (t, id) { return toggle(t, id); },
    onChange: function (fn) { listeners.push(fn); },
    sync: sync,
    heart: HEART,
    // 画面の下に少しだけ出すお知らせ（シェアのボタンなども使う）
    toast: function (msg) { toast(msg); },
    // カードの写真の右上に重ねる♡
    btn: function (t, id, name) {
      return '<button type="button" class="fav-btn" data-fav-t="' + esc(t) + '" data-fav-id="' + esc(id) + '" aria-pressed="' + has(t, id) + '" aria-label="' + esc(tx('btnOf', { name: name })) + '">' + HEART + '</button>';
    },
    // 詳細ページの［電話する］［ルート］の横に出す♡（文字なし。読み上げ用の名前だけ持つ）
    big: function (t, id) {
      return '<button type="button" class="fav-big" data-fav-t="' + esc(t) + '" data-fav-id="' + esc(id) + '" aria-pressed="' + has(t, id) + '" aria-label="' + esc(tx('btn')) + '">' + HEART + '</button>';
    },
    // リンクになっているカード全体を包み、♡をカードの外側（写真の右上）に重ねる
    wrap: function (cardHtml, t, id, name) {
      return '<div class="fav-wrap">' + cardHtml + this.btn(t, id, name) + '</div>';
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync);
  else sync();
})();
