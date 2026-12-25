/* お気に入り一覧ページ：保存したところを、泊まる・食べる・観光・酒蔵・レンタカーに分けて並べる */
(function () {
  'use strict';
  var F = window.AmamiFav;
  var $ = function (id) { return document.getElementById(id); };
  var I18N = window.I18N || { lang: 'ja', T: function (s) { return s; }, has: function () { return false; }, price: function (s) { return s; } };
  var T = I18N.T;
  if (!F) { $('fav-list').innerHTML = '<p class="empty">' + T('お気に入りを読み込めませんでした。ページを再読み込みしてください。') + '</p>'; return; }

  var CAT = [
    { t: 'stay', label: T('泊まる'), icon: 'i-bed', page: './', go: T('宿をさがす') },
    { t: 'eat', label: T('食べる'), icon: 'i-food', page: './#/eat', go: T('お店をさがす') },
    { t: 'kanko', label: T('観光'), icon: 'i-flag', page: './#/kanko', go: T('観光スポットをさがす') },
    { t: 'sake', label: T('酒蔵'), icon: 'i-sake', page: './#/sake', go: T('酒蔵をさがす') },
    { t: 'car', label: T('レンタカー'), icon: 'i-car', page: './#/car', go: T('レンタカーをさがす') },
    { t: 'shop', label: T('買い物'), icon: 'i-bag', page: './#/shop', go: T('買い物のお店をさがす') }
  ];

  // お気に入りには日本語のまま保存してある（名前・説明）。見せるときに今の言葉にする
  // 説明は「郷土料理・奄美市（名瀬）」のように「・」でつないであるので、分けてから1つずつ訳す
  // （「車・バイク」のように「・」を含む言葉もあるので、となり同士をつないだ形も辞書で探す）
  function part(s) {
    if (I18N.has(s)) return T(s);
    var m;
    if ((m = /^(.+)エリア$/.exec(s))) return T('{a}エリア', { a: T(m[1]) });
    if ((m = /^代表銘柄：(.+)$/.exec(s))) return T('代表銘柄：{x}', { x: T(m[1]) });
    if ((m = /^(.+)／2名1泊$/.exec(s))) return T('{p}／2名1泊', { p: I18N.price(m[1]) });
    if ((m = /^(.+)／1泊$/.exec(s))) return T('{p}／1泊', { p: I18N.price(m[1]) });
    return T(s);
  }
  function subText(sub) {
    if (I18N.lang === 'ja' || !sub) return sub;
    var ps = String(sub).split('・'), out = [];
    for (var i = 0; i < ps.length;) {
      var j = ps.length, hit = false;
      for (; j > i + 1; j--) { if (I18N.has(ps.slice(i, j).join('・'))) { hit = true; break; } }
      out.push(part(ps.slice(i, hit ? j : i + 1).join('・')));
      i = hit ? j : i + 1;
    }
    return out.join(T('・'));
  }
  var state = { t: 'all' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id) { return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  // 保存した中身は端末の中のデータなので、使えるものだけ通す
  function safeSrc(u) { return /^https:\/\/[^\s"'<>]+$/.test(u) || /^assets\/photos\/[a-z0-9-]+\.(jpg|png|webp)$/.test(u) ? u : ''; }
  function safeHref(h) { return /^(index|eat|sake|kanko|car|shop)\.html#\/(stay|eat|sake|spot|car|shop)\/[a-z0-9-]+$/.test(h) || /^sake\.html#\/islands\/[a-z]+\/[a-z0-9-]+$/.test(h) ? h : ''; }

  function item(x, c) {
    var src = safeSrc(x.img), href = safeHref(x.href) || c.page;
    return '<li class="fav-item">' +
      '<a class="fi-link" href="' + esc(href) + '">' +
        '<span class="fi-ph" data-t="' + c.t + '">' + icon(c.icon) +
          (src ? '<img class="fi-img' + (x.fit ? ' is-fit' : '') + '" src="' + esc(src) + '" alt="" loading="lazy" decoding="async">' : '') +
        '</span>' +
        '<span class="fi-body"><b class="fi-name">' + esc(T(x.name)) + '</b>' + (x.sub ? '<small class="fi-sub">' + esc(subText(x.sub)) + '</small>' : '') + '</span>' +
      '</a>' + F.btn(x.t, x.id, T(x.name)) +
    '</li>';
  }

  function render() {
    // 外したボタンにあった操作の位置を、描き直したあとも保つ
    var act = document.activeElement, focusAt = -1;
    if (act && act.hasAttribute && act.hasAttribute('data-fav-t') && $('fav-list').contains(act)) {
      focusAt = Array.prototype.indexOf.call($('fav-list').querySelectorAll('[data-fav-t]'), act);
    }

    var items = F.list(), by = {};
    CAT.forEach(function (c) { by[c.t] = []; });
    items.forEach(function (x) { if (by[x.t]) by[x.t].push(x); });
    if (state.t !== 'all' && !by[state.t].length) state.t = 'all';

    var chips = '<button type="button" class="chip" data-t="all" aria-pressed="' + (state.t === 'all') + '">' + T('すべて') + ' ' + items.length + '</button>';
    CAT.forEach(function (c) {
      if (by[c.t].length) chips += '<button type="button" class="chip" data-t="' + c.t + '" aria-pressed="' + (state.t === c.t) + '">' + c.label + ' ' + by[c.t].length + '</button>';
    });
    $('fav-chips').innerHTML = chips;
    $('fav-filters').hidden = !items.length;

    var html = '';
    if (!items.length) {
      html = '<div class="fav-empty">' +
        '<p class="fe-title">' + T('まだお気に入りはありません') + '</p>' +
        '<p>' + T('宿・お店・観光スポット・酒蔵のカードや詳細ページにある♡を押すと、ここに集まります。') + '</p>' +
        '<ul class="fe-links">' + CAT.map(function (c) {
          return '<li><a class="btn ghost" href="' + c.page + '">' + icon(c.icon) + c.go + '</a></li>';
        }).join('') + '</ul></div>';
    } else {
      CAT.forEach(function (c) {
        if (!by[c.t].length || (state.t !== 'all' && state.t !== c.t)) return;
        html += '<section class="area-block fav-block">' +
          '<div class="area-head"><h2>' + icon(c.icon) + c.label + '</h2><span class="n">' + T('{n}件', { n: by[c.t].length }) + '</span></div>' +
          '<ul class="fav-items">' + by[c.t].map(function (x) { return item(x, c); }).join('') + '</ul></section>';
      });
    }
    $('fav-list').innerHTML = html;

    if (focusAt >= 0) {
      var btns = $('fav-list').querySelectorAll('[data-fav-t]');
      var next = btns[Math.min(focusAt, btns.length - 1)] || document.querySelector('.fav-empty a') || document.querySelector('.sec-title');
      if (next) { if (!next.hasAttribute('tabindex') && next.tagName === 'H1') next.setAttribute('tabindex', '-1'); next.focus({ preventScroll: true }); }
    }
  }

  $('fav-chips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.t = b.getAttribute('data-t');
    render();
  });
  // 写真が読み込めないときは、種類の絵に戻す
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('fi-img')) t.remove();
  }, true);

  F.onChange(render);
  render();

})();
