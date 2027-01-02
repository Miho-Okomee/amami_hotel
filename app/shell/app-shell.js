/* アプリのときだけ読む（サイトには入れない）：広告の帯を画面のいちばん上に出し、その高さの分だけ画面を下げる */
(function () {
  'use strict';
  var Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;
  var root = document.documentElement;
  root.classList.add('in-app');
  function ready(fn) { if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); }
  var AdMob = Cap.Plugins && Cap.Plugins.AdMob;
  var CFG = window.AMAMI_APP || {};
  // 広告と画面のあいだの帯（px）。「広告」と書いて、アプリのボタンと見分けがつくようにする。押し間違いを防ぐすき間も兼ねる
  var GAP = 20;
  var T = (window.I18N && window.I18N.T) || function (s) { return s; };
  var HKEY = 'amami-ad-h', SKEY = 'amami-ad-shown';
  function store(k, v) { try { sessionStorage.setItem(k, String(v)); } catch (e) { /* 保存できなくてもよい */ } }
  function load(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function setH(px) {
    px = Math.max(0, Math.round(+px || 0));
    root.style.setProperty('--ad-h', px + 'px');
    root.style.setProperty('--ad-gap', px ? GAP + 'px' : '0px');
    ready(function () {
      document.body.classList.add('in-app'); document.body.classList.toggle('has-ad', !!px);
      document.body.setAttribute('data-ad-label', T('広告'));
    });
    store(HKEY, px);
  }
  // 同意を選び直す入口（同意が要る国の人にだけ出す）。上の帯の🌐のメニューのいちばん下に「広告の設定」を足す
  var PKEY = 'amami-ad-privacy';
  function storeLocal(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) { /* なし */ } }
  function whenDom(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else setTimeout(fn, 0); }
  function addPrivacyButton() {
    whenDom(function () {
      if (!AdMob || document.getElementById('ad-privacy')) return;
      var menu = document.getElementById('ah-lang-menu'), btn = document.querySelector('.ah-lang-btn');
      var b = document.createElement('button');
      b.id = 'ad-privacy'; b.type = 'button';
      b.textContent = T('広告の設定');
      b.addEventListener('click', function () {
        if (menu) { menu.hidden = true; if (btn) btn.setAttribute('aria-expanded', 'false'); }
        AdMob.showPrivacyOptionsForm().catch(function () { /* なし */ });
      });
      if (menu) {
        b.className = 'ah-lang-opt';
        var li = document.createElement('li'); li.className = 'ad-priv-li'; li.appendChild(b); menu.appendChild(li);
      } else {
        // 🌐 がないページのときだけ、ページのいちばん下に置く
        b.className = 'ad-priv-foot';
        (document.querySelector('main') || document.body).appendChild(b);
      }
    });
  }
  try { if (localStorage.getItem(PKEY)) addPrivacyButton(); } catch (e) { /* なし */ }
  // 広告の帯は画面の外側（アプリの部品）にあるので、ページを移っても残る。前のページで分かった高さをすぐ使う
  setH(load(HKEY));
  if (!AdMob) return;
  AdMob.addListener('bannerAdSizeChanged', function (s) { setH(s && s.height); });
  AdMob.addListener('bannerAdFailedToLoad', function () { setH(0); });
  if (load(SKEY)) return;            // 広告はこのアプリを開いているあいだ1回だけ出す
  store(SKEY, 1);
  // 広告のオン・オフ：公開中のサイトの app/remote-config.json の "ads" が false なら広告を出さない。
  // 読めないとき（電波がないなど）は、アプリに入れてある設定（CFG.ads、ふだんは true）に従う
  var REMOTE = CFG.remoteConfig;
  var ctl = typeof AbortController === 'function' ? new AbortController() : null;
  var timer = ctl ? setTimeout(function () { ctl.abort(); }, 4000) : 0;
  (REMOTE ? fetch(REMOTE + '?t=' + Date.now(), { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }) : Promise.resolve(null))
  .then(function (rc) {
    clearTimeout(timer);
    var on = rc && typeof rc.ads === 'boolean' ? rc.ads : CFG.ads !== false;
    if (!on) { setH(0); return; }
    return showAds();
  });
  function showAds() { return AdMob.initialize({ initializeForTesting: !!CFG.testing }).then(function () {
    // ヨーロッパなどで必要な「広告の同意」の画面（いらない国では出ない）
    return AdMob.requestConsentInfo().then(function (c) {
      if (c && c.isConsentFormAvailable && c.status === 'REQUIRED') return AdMob.showConsentForm().then(function () { return AdMob.requestConsentInfo(); });
      return c;
    }).catch(function () { return null; /* 同意の画面が出せなくても続ける */ });
  }).then(function (c) {
    if (c && c.privacyOptionsRequirementStatus === 'REQUIRED') { storeLocal(PKEY, 1); addPrivacyButton(); }
    if (c && c.canRequestAds === false) { setH(0); return; }
    return AdMob.showBanner({ adId: CFG.testing ? CFG.testBannerId : CFG.bannerId, adSize: 'ADAPTIVE_BANNER', position: 'TOP_CENTER', margin: 0, isTesting: !!CFG.testing });
  }).catch(function () { setH(0); try { sessionStorage.removeItem(SKEY); } catch (e) { /* なし */ } }); }
})();
