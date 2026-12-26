/* ============================================================
   友だちにシェア — 詳しいページの［シェア］ボタン（全ページ共通）
   - スマホ：端末の共有の画面（LINE・メールなど）を開く
   - アプリ：アプリの共有の部品（@capacitor/share）で同じ画面を開く。送るのは公開中のサイトのリンク
   - パソコン、または共有の画面が無いとき：ページのリンクをコピーして、画面の下に「コピーしました」と出す
   - 英語などの画面で送ると、リンクにその言葉（?lang=）も付く（受け取った人も同じ言葉で開く）
   - スタンプを押したときの画面：文字つきの［友だちにシェア］（「○○でスタンプを押しました！」と、そのスポットのページ）
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 言葉（翻訳するのはここだけ） ---------- */
  var T = (window.I18N && window.I18N.T) || function (s) { return s; };
  var TEXT = {
    btn: T('友だちにシェア'),                       // ボタンの読み上げ用の名前（見た目はアイコンだけ）
    copied: T('リンクをコピーしました'),
    failed: T('リンクをコピーできませんでした'),
    site: T('奄美大好き')                          // 送る文の後ろに付けるサイトの名前（アプリと同じ名前）
  };
  var ICON = '<svg class="share-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isApp() { var C = window.Capacitor; return !!(C && C.isNativePlatform && C.isNativePlatform()); }
  // 送るリンク：今のページ（#/eat/○○ まで）。hash を渡すと、そのページ（#/spot/○○ など）。アプリの中では、公開中のサイトの同じページ
  function pageUrl(hash) {
    var lang = window.I18N && window.I18N.lang !== 'ja' ? '?lang=' + encodeURIComponent(window.I18N.lang) : '';
    var base;
    if (isApp()) {
      var site = (window.AMAMI_APP || {}).siteUrl;
      if (!site) return '';
      var file = location.pathname.split('/').pop() || 'index.html';
      base = site.replace(/\/?$/, '/') + (file === 'index.html' ? '' : file);
    } else {
      base = location.origin + location.pathname;
    }
    return base + lang + (hash || location.hash);
  }
  function toast(msg) { if (window.AmamiFav && window.AmamiFav.toast) window.AmamiFav.toast(msg); }

  function copy(url) {
    if (!url) { toast(TEXT.failed); return; }
    function legacy() {
      var ta = document.createElement('textarea'), ok = false;
      ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      toast(ok ? TEXT.copied : TEXT.failed);
    }
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { toast(TEXT.copied); }, legacy);
    } else legacy();
  }

  // name：送る文に入れる名前。msg があれば、その文をそのまま送る
  function share(name, msg, hash) {
    var url = pageUrl(hash);
    var text = msg ? msg + ' | ' + TEXT.site : name ? name + ' | ' + TEXT.site : TEXT.site;
    var P = isApp() && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
    if (P) {
      P.share({ title: text, text: text, url: url || undefined, dialogTitle: TEXT.btn }).catch(function () { /* 閉じただけ */ });
      return;
    }
    // 指で操作する端末（スマホ・タブレット）は共有の画面。パソコンはリンクのコピー
    var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (touch && navigator.share) {
      navigator.share({ title: text, text: text, url: url }).catch(function (e) {
        if (!e || e.name !== 'AbortError') copy(url);
      });
      return;
    }
    copy(url);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-share]');
    if (!b) return;
    e.preventDefault();
    share(b.getAttribute('data-share'), b.getAttribute('data-share-text'), b.getAttribute('data-share-hash'));
  });

  window.AmamiShare = {
    // 詳しいページの［電話する］♡ の横に出すボタン（name は送る文に入れる名前）
    btn: function (name) {
      return '<button type="button" class="share-btn" data-share="' + esc(name) + '" aria-label="' + esc(TEXT.btn) + '" title="' + esc(TEXT.btn) + '">' + ICON + '</button>';
    },
    // 文字つきのボタン（スタンプを押したときの画面）。msg は送る文、hash は送るページ（#/spot/○○）
    textBtn: function (msg, hash) {
      return '<button type="button" class="btn ghost share-txt" data-share="" data-share-text="' + esc(msg) + '" data-share-hash="' + esc(hash || '') + '">' + ICON + esc(TEXT.btn) + '</button>';
    }
  };
})();
