/* ============================================================
   画面の言葉の切り替え（日本語・English ほか全20言語）— 全ページ共通。<head> の中で一番先に読む
   - 言葉は「日本語の文」をそのまま見出しにした辞書（assets/i18n/<言語>-*.js）で置きかえる。
     辞書に無い文は日本語のまま出す（日本語のときは辞書を読まない＝今までと同じ画面）
   - 英語と日本語以外の言葉では、英語の辞書を先に読み、その上にその言葉の辞書を重ねる。
     その言葉の辞書に無い文（宿・お店・観光地などの名前はわざと入れていない）は英語で出る
   - JSからは  T('一覧にもどる')  /  T('{n}件', { n: 12 })  のように使う（{…} は差しこむ値）
   - HTMLに直接書いた文字（見出し・ボタン・読み上げ用の名前など）は、ページを読み終えたときにまとめて置きかえる
   - ほかの言語を足すときは、LANGS に1行足して assets/i18n/<言語>-*.js を作る。右から左に書く言語は dir: 'rtl'
   ============================================================ */
(function () {
  'use strict';
  var LANGS = {
    // name：一覧に出すその言葉での名前／code：一覧の左の短い印／intl：日付の書き方に使う言葉の指定／clip：説明を短く切るときの長さの倍率（日本語を1として）
    // 並びは日本語・英語のあと、2025年に日本へ来た人の多い順（国ごとの数を、その国のおもな言葉にまとめた。JNTO の訪日外客数）
    ja: { name: '日本語', code: 'JP', dir: 'ltr', clip: 1 },
    en: { name: 'English', code: 'EN', dir: 'ltr', clip: 1.8 },
    ko: { name: '한국어', code: 'KO', dir: 'ltr', clip: 1.2 },
    'zh-Hant': { name: '繁體中文', code: 'ZH', dir: 'ltr', clip: 1 },
    'zh-Hans': { name: '简体中文', code: 'ZH', dir: 'ltr', clip: 1 },
    th: { name: 'ไทย', code: 'TH', dir: 'ltr', intl: 'th-TH-u-ca-gregory', clip: 1.6 },
    fil: { name: 'Filipino', code: 'FIL', dir: 'ltr', clip: 2 },
    vi: { name: 'Tiếng Việt', code: 'VI', dir: 'ltr', clip: 1.9 },
    fr: { name: 'Français', code: 'FR', dir: 'ltr', clip: 2 },
    id: { name: 'Bahasa Indonesia', code: 'ID', dir: 'ltr', clip: 2 },
    ms: { name: 'Bahasa Melayu', code: 'MS', dir: 'ltr', clip: 2 },
    de: { name: 'Deutsch', code: 'DE', dir: 'ltr', clip: 2 },
    es: { name: 'Español', code: 'ES', dir: 'ltr', clip: 2 },
    hi: { name: 'हिन्दी', code: 'HI', dir: 'ltr', clip: 1.8 },
    it: { name: 'Italiano', code: 'IT', dir: 'ltr', clip: 2 },
    ru: { name: 'Русский', code: 'RU', dir: 'ltr', clip: 1.9 },
    nl: { name: 'Nederlands', code: 'NL', dir: 'ltr', clip: 2 },
    pt: { name: 'Português', code: 'PT', dir: 'ltr', intl: 'pt-BR', clip: 2 },
    tr: { name: 'Türkçe', code: 'TR', dir: 'ltr', clip: 1.9 },
    pl: { name: 'Polski', code: 'PL', dir: 'ltr', clip: 2 }
  };
  var ORDER = Object.keys(LANGS);
  var KEY = 'amami-lang';
  var own = Object.prototype.hasOwnProperty;

  // 端末の言語（例 'en-US' 'zh-TW' 'pt-BR'）を、この20言語のどれかにする。合わないときは ''
  function fromDevice(tag) {
    var t = String(tag || '').replace(/_/g, '-').toLowerCase(), b = t.split('-')[0];
    if (b === 'zh') return /hant|-tw|-hk|-mo/.test(t) ? 'zh-Hant' : 'zh-Hans';
    if (b === 'tl') return 'fil';            // フィリピン語の古い書き方
    if (b === 'in') return 'id';             // インドネシア語の古い書き方
    return LANGS[b] ? b : '';
  }
  // アプリの中で開いたか（Capacitor が先に用意する）。サイトは検索で日本語のページとして見つけてもらうため、今までどおり日本語で開く
  function inApp() {
    var C = window.Capacitor;
    try { return !!(C && C.isNativePlatform && C.isNativePlatform()); } catch (e) { return false; }
  }
  function pick() {
    var m = /[?&]lang=([A-Za-z-]{2,8})(?:&|$)/.exec(location.search);
    if (m && LANGS[m[1]]) { try { localStorage.setItem(KEY, m[1]); } catch (e) { /* 保存できなくても表示はする */ } return m[1]; }
    try { var s = localStorage.getItem(KEY); if (s && LANGS[s]) return s; } catch (e) { /* 読めないときは日本語 */ }
    // アプリで、まだ言語を選んでいないときは、スマホの言語に合わせる（選ぶまでは保存しない＝スマホの言語を変えればついてくる）。
    // 20言語のどれでもなく日本語でもないときは、英語で開く
    if (APP) {
      var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
      for (var i = 0; i < list.length; i++) { var l = fromDevice(list[i]); if (l) return l; }
      return /^ja/i.test(list[0] || '') ? 'ja' : 'en';
    }
    return 'ja';
  }
  var APP = inApp();
  var lang = pick();
  var DICT = {};

  // 文を今の言葉にする。v があれば {名前} を値で置きかえる（値はそのまま入る：HTMLに入れる値は呼ぶ側で esc しておく）
  // 時刻だけの書き（「17:00〜21:00」「11:00〜15:00／18:00〜22:00」）は、辞書に無くても記号だけ置きかえる
  function timeOnly(s) {
    s = String(s);
    if (!/^[\d:\s〜～~／\/、,]+$/.test(s) || !/\d:\d/.test(s)) return s;
    return s.replace(/\s*[〜～~]\s*/g, '–').replace(/\s*[／\/]\s*/g, ' / ').replace(/\s*、\s*/g, ', ');
  }
  function T(s, v) {
    if (s == null) return '';
    var r = lang === 'ja' ? s : own.call(DICT, s) ? DICT[s] : timeOnly(s);
    if (v) r = String(r).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; });
    return r;
  }
  // 同じ日本語でも場所によって訳を変えたいとき：辞書の「場所|日本語」を先に見る（例 TC('count', '{n}件', …)）
  function TC(ctx, s, v) {
    if (lang !== 'ja' && own.call(DICT, ctx + '|' + s)) return T(ctx + '|' + s, v);
    return T(s, v);
  }
  // 辞書に訳があるか
  function has(s) { return lang !== 'ja' && s != null && own.call(DICT, s); }
  // 名前の下に小さく出す日本語（日本語の画面・訳の無い名前では出さない）
  function orig(s) { return has(s) && DICT[s] !== s ? s : ''; }
  // 「2026年12月」「2023年4月4日」を今の言葉の書き方に（文の中にあっても置きかえる）
  // 英語は「Dec 2026」「Apr 4, 2023」。ほかの言葉は、ブラウザが持っているその言葉の書き方（Intl）を使う
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var fmtYM = null, fmtYMD = null;
  function localDate(y, mo, d) {
    if (fmtYM === null) {
      try {
        var loc = LANGS[lang].intl || lang;
        fmtYM = new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'short', timeZone: 'UTC' });
        fmtYMD = new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
      } catch (e) { fmtYM = fmtYMD = false; }
    }
    if (!fmtYM) return MON[mo - 1] + (d ? ' ' + d + ',' : '') + ' ' + y;
    return (d ? fmtYMD : fmtYM).format(new Date(Date.UTC(+y, mo - 1, d ? +d : 1)));
  }
  function date(s) {
    if (s == null || lang === 'ja') return s == null ? '' : s;
    return String(s).replace(/(\d{4})年(\d{1,2})月(?:(\d{1,2})日)?/g, function (m, y, mo, d) {
      if (lang !== 'en') return localDate(y, mo, d);
      return MON[mo - 1] + (d ? ' ' + d + ',' : '') + ' ' + y;
    });
  }
  // 料金「¥4,950〜」→ 英語などでは「from ¥4,950」
  function price(s) {
    if (s == null) return '';
    if (lang === 'ja') return s;
    var m = /^(.*?)〜$/.exec(String(s));
    return m ? T('{p}〜', { p: m[1] }) : String(s);
  }
  // 日本語のまま見せる所に付ける印（日本語の画面では何も付けない）。例: '<span' + I18N.ja + '>' + esc(住所) + '</span>'
  var jaAttr = lang === 'ja' ? '' : ' lang="ja"';
  // 辞書を足す（assets/i18n/<言語>-*.js から呼ぶ）
  // 住所のローマ字（日本語のとき・ローマ字にできないときは ''）
  function addrRm(s) { return lang !== 'ja' && typeof window.ADDR_RM === 'function' ? window.ADDR_RM(s) : ''; }
  function add(o) { for (var k in o) if (own.call(o, k) && typeof o[k] === 'string') DICT[k] = o[k]; }

  // 辞書ファイルの場所。packs は 'ui' 'stay' 'eat' 'kanko' 'sake' 'car' 'shop' など
  var me = document.currentScript;
  var ver = me && /[?&]v=([\w.-]+)/.exec(me.src);
  var base = me ? me.src.replace(/i18n\.js(?:\?.*)?$/, '') : 'assets/';
  // 英語と日本語以外は、英語の辞書を先に読み、その言葉の辞書をあとから重ねる（あとから読んだほうが勝つ）
  var chain = lang === 'ja' ? [] : lang === 'en' ? ['en'] : ['en', lang];
  function packUrls(p) { return chain.map(function (l) { return base + 'i18n/' + l + '-' + p + '.js' + (ver ? '?v=' + ver[1] : ''); }); }
  function packFiles(p) { return chain.map(function (l) { return 'i18n/' + l + '-' + p + '.js'; }); }

  document.documentElement.lang = lang;
  document.documentElement.dir = LANGS[lang].dir;
  if (lang !== 'ja') {
    var packs = ((me && me.getAttribute('data-packs')) || 'ui').split(/\s+/).filter(Boolean);
    // ページを読みながら同じサイトの辞書ファイルを読む（このあとのスクリプトより先に辞書がそろう）
    packs.forEach(function (p) { packUrls(p).forEach(function (u) { document.write('<script src="' + u + '"><\/script>'); }); });
    // 住所のローマ字の表（言語によらず1つ）。住所の下に小さく出す
    document.write('<script src="' + base + 'addr-roman.js' + (ver ? '?v=' + ver[1] : '') + '"><\/script>');
  }

  /* ---------- HTMLに直接書いた文字を置きかえる ---------- */
  var ATTRS = ['aria-label', 'title', 'placeholder', 'alt', 'content'];
  function translateDom(root) {
    if (lang === 'ja' || !root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var p = t.parentNode;
      // 日本語のまま見せる所（名前の下の日本語・住所など lang="ja" を付けた所）はそのまま
      if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || (p.closest && p.closest('[lang="ja"]'))) return;
      var s = t.nodeValue, k = s.trim();
      // data-i18n-ctx="tab" の中は「tab|日本語」の訳を先に使う（狭いタブには短い言葉を）
      var cx = p.closest && p.closest('[data-i18n-ctx]'), ck = cx ? cx.getAttribute('data-i18n-ctx') + '|' + k : '';
      if (k && ck && has(ck)) t.nodeValue = s.replace(k, DICT[ck]);
      else if (k && has(k)) t.nodeValue = s.replace(k, DICT[k]);
    });
    Array.prototype.forEach.call(root.querySelectorAll ? root.querySelectorAll('[aria-label],[title],[placeholder],[alt],meta[name="description"]') : [], function (el) {
      if (el.closest('[lang="ja"]')) return;
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && has(v.trim())) el.setAttribute(a, DICT[v.trim()]);
      });
    });
  }

  /* ---------- 上の帯の言葉ボタン（🌐だけ。押すと言葉の一覧が縦に開き、選ぶと切りかわる。一覧は短い印とその言葉での名前） ---------- */
  function setLang(l) {
    if (!LANGS[l]) return;
    var saved = false;
    try { localStorage.setItem(KEY, l); saved = localStorage.getItem(KEY) === l; } catch (e) { /* 保存できない端末は ?lang= で切りかえる */ }
    var u = new URL(location.href);
    if (saved) u.searchParams.delete('lang'); else u.searchParams.set('lang', l);
    if (u.href === location.href) location.reload(); else location.href = u.href;
  }
  function addSwitch() {
    var head = document.querySelector('.ah-in');
    if (!head || head.querySelector('.ah-lang')) return;
    var box = document.createElement('div'), label = '言語 / Language';
    box.className = 'ah-lang';
    box.innerHTML =
      '<button type="button" class="ah-lang-btn" aria-haspopup="true" aria-expanded="false" aria-controls="ah-lang-menu" aria-label="' + label + '" title="' + label + '">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-web"/></svg></button>' +
      '<ul class="ah-lang-menu" id="ah-lang-menu" hidden>' +
        ORDER.map(function (l) {
          // 見た目は「KO 한국어」のように短い印と名前。読み上げはその言葉での名前
          return '<li><button type="button" class="ah-lang-opt" data-lang="' + l + '" lang="' + l + '" aria-label="' + LANGS[l].name + '"' + (l === lang ? ' aria-current="true"' : '') + '>' +
            '<span class="ah-lang-t"><span class="ah-lang-code">' + LANGS[l].code + '</span><span class="ah-lang-name">' + LANGS[l].name + '</span></span>' +
            (l === lang ? '<svg class="ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' : '') + '</button></li>';
        }).join('') +
      '</ul>';
    var btn = box.querySelector('.ah-lang-btn'), menu = box.querySelector('.ah-lang-menu');
    var opts = Array.prototype.slice.call(box.querySelectorAll('.ah-lang-opt'));
    function openMenu(focus) {
      menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
      if (focus) (box.querySelector('.ah-lang-opt[aria-current]') || opts[0]).focus();
    }
    function closeMenu(back) {
      if (menu.hidden) return;
      menu.hidden = true; btn.setAttribute('aria-expanded', 'false');
      if (back) btn.focus();
    }
    btn.addEventListener('click', function (e) { if (menu.hidden) openMenu(e.detail === 0); else closeMenu(); });
    opts.forEach(function (o) {
      o.addEventListener('click', function () {
        var l = o.getAttribute('data-lang');
        if (l === lang) closeMenu(true); else setLang(l);
      });
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(true); return; }
      if (menu.hidden || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
      e.preventDefault();
      var i = opts.indexOf(document.activeElement), n = opts.length;
      opts[(i + (e.key === 'ArrowDown' ? 1 : n - 1) + (i < 0 ? 1 : 0)) % n].focus();
    });
    // 一覧の外を押したら閉じる
    document.addEventListener('pointerdown', function (e) { if (!box.contains(e.target)) closeMenu(); });
    box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) closeMenu(); });
    // メニュー（さがす・お気に入り・スタンプ・生き物）の右に置く。スマホではメニューが画面の下なので、上の帯の右はしに出る
    var nav = head.querySelector('.ah-nav');
    head.insertBefore(box, nav ? nav.nextSibling : null);
  }

  // まだ訳していないページ（data-ja-only）では、上の帯の下に「日本語だけです」と出す
  function jaOnlyNote() {
    var head = document.querySelector('.ah-in');
    var bar = head && head.parentNode;
    if (!bar || !me || !me.hasAttribute('data-ja-only') || document.querySelector('.ja-only-note')) return;
    var n = document.createElement('p');
    n.className = 'ja-only-note'; n.setAttribute('role', 'note');
    n.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-web"/></svg>' + T('このページは、いまは日本語だけです。');
    bar.parentNode.insertBefore(n, bar.nextSibling);
  }
  // アプリの中では、data-app-text を付けた所の文をアプリ向けの文（日本語）にしてから訳す（例「ブラウザに保存」→「アプリに保存」）
  function appText(root) {
    if (!APP || !root || !root.querySelectorAll) return;
    Array.prototype.forEach.call(root.querySelectorAll('[data-app-text]'), function (el) { el.textContent = el.getAttribute('data-app-text'); });
  }
  function onReady() {
    appText(document.body);
    if (lang !== 'ja') {
      jaOnlyNote();
      translateDom(document.body);
      if (has(document.title)) document.title = DICT[document.title];
      var md = document.querySelector('meta[name="description"]');
      if (md && has(md.content)) md.content = DICT[md.content];
    }
    addSwitch();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady);
  else onReady();

  window.I18N = { lang: lang, langs: LANGS, clip: LANGS[lang].clip || 1.8, T: T, TC: TC, has: has, orig: orig, date: date, price: price, ja: jaAttr, inApp: APP, addrRm: addrRm, add: add, packFiles: packFiles, translateDom: translateDom, setLang: setLang };
  window.T = T;
})();
