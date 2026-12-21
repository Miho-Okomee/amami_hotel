/* 下のメニューと「もどる」— さがす画面へ戻るとき、前の条件（タブ・エリア・キーワード）と位置のまま戻す */
(function () {
  'use strict';

  var SKEY = 'amami-search-v1';     // さがす画面が、ほかのページへ移るときに条件を保存する場所（app.js）
  var FLAG = 'amami-search-back';   // 「前の条件のまま戻して」の合図

  // さがす画面の、前の条件（1時間以内のものだけ）
  function saved() {
    try {
      var s = JSON.parse(sessionStorage.getItem(SKEY));
      return s && typeof s.hash === 'string' && Date.now() - s.t < 3600000 ? s : null;
    } catch (e) { return null; }
  }
  // このページを、さがす画面から開いたか
  function fromSearch() {
    try {
      if (!document.referrer) return false;
      var r = new URL(document.referrer);
      return r.origin === location.origin && /\/(index\.html)?$/.test(r.pathname);
    } catch (e) { return false; }
  }
  // さがす画面へのアドレス。前の条件が残っていればその一覧、なければ fallback（例 '#/eat'）
  function searchHref(fallback) {
    var s = saved();
    return './' + (s ? s.hash : (fallback || ''));
  }
  // data-search を付けたリンクを押したら、さがす画面で前の条件を戻してもらう
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-search]');
    if (!a) return;
    try { sessionStorage.setItem(FLAG, '1'); } catch (err) { /* 保存できなくてもよい */ }
  }, true);
  // 下のメニューの［さがす］は、前の条件の一覧へ
  function syncNav() {
    [].forEach.call(document.querySelectorAll('a[data-search="nav"]'), function (a) { a.setAttribute('href', searchHref('')); });
  }
  syncNav();
  window.addEventListener('pageshow', syncNav);

  window.AmamiNav = { saved: saved, fromSearch: fromSearch, searchHref: searchHref };
})();
