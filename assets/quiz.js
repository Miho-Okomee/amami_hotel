/* 奄美大島 生き物クイズ — 1回10問（文章の問題7問＋写真の問題3問）、4択、1問ごとに解説 */
(function () {
  'use strict';

  // 言葉の切り替え（assets/i18n.js）。無いときは日本語のまま。答えの比べ合わせは日本語のままで、出すときに訳す
  var I18N = window.I18N || { T: function (s, v) { return v ? String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : s; } };
  var T = I18N.T;
  var SP = window.IKIMONO_DATA.species;
  var PHOTOS = window.IKIMONO_PHOTOS || {};
  var POOL = window.QUIZ_DATA || [];
  var BY_ID = new Map(SP.map(function (s) { return [s.id, s]; }));
  var TOTAL = 10, PHOTO_Q = 3;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function okSrc(u) { return safeUrl(u) || /^assets\/photos\/iki-[a-z0-9-]+\.jpg$/.test(u || ''); }
  function photoOf(id) { var p = PHOTOS[id]; return p && okSrc(p.src) ? p : null; }
  function credit(p) {
    return T('写真：{c}より', { c: esc(T(p.artist || '撮影者不明')) + T('／') +
      (safeUrl(p.page) ? '<a href="' + esc(p.page) + '" target="_blank" rel="noopener">' + esc(T(p.via || 'iNaturalist')) + '</a>' : esc(T(p.via || ''))) +
      (p.license ? T('（{x}）', { x: safeUrl(p.licenseUrl) ? '<a href="' + esc(p.licenseUrl) + '" target="_blank" rel="noopener">' + esc(T(p.license)) + '</a>' : esc(T(p.license)) }) : '') });
  }
  function bookLink(id) { return 'ikimono.html#/ikimono/' + encodeURIComponent(id); }

  /* 写真の問題：同じなかまの生き物から、まちがいの選択肢を選ぶ */
  function photoQuestion(s) {
    var same = shuffle(SP.filter(function (x) { return x.id !== s.id && x.group === s.group; }));
    var other = shuffle(SP.filter(function (x) { return x.id !== s.id && x.group !== s.group; }));
    var wrong = same.concat(other).slice(0, 3).map(function (x) { return x.name; });
    return { q: 'この写真の生き物はどれ？', a: s.name, wrong: wrong, exp: T('{a}。{b}', { a: T(s.catch), b: T(s.point) }), sp: s.id, photo: true };
  }
  function makeRound() {
    var withPhoto = shuffle(SP.filter(function (s) { return photoOf(s.id); })).slice(0, PHOTO_Q);
    var used = new Set(withPhoto.map(function (s) { return s.id; }));
    // 写真の問題と同じ生き物の文章問題は、なるべく避ける
    var text = shuffle(POOL.filter(function (q) { return !used.has(q.sp); }));
    if (text.length < TOTAL - withPhoto.length) text = text.concat(shuffle(POOL.filter(function (q) { return used.has(q.sp); })));
    var qs = text.slice(0, TOTAL - withPhoto.length).concat(withPhoto.map(photoQuestion));
    return shuffle(qs).map(function (q) { return { q: q.q, a: q.a, choices: shuffle([q.a].concat(q.wrong)), exp: q.exp, sp: q.sp, photo: !!q.photo, picked: null }; });
  }

  var round = [], cur = 0, score = 0;

  function renderStart() {
    $('quiz').innerHTML =
      '<div class="quiz-card quiz-start">' +
        '<p class="quiz-lead">' + T('奄美大島にしかいない生き物を中心に、<b>全{n}問</b>を出題します。写真を見て答える問題もあります。答えるたびに解説が出るので、図鑑とあわせて楽しんでください。', { n: TOTAL }) + '</p>' +
        '<p class="quiz-sub">' + T('問題は毎回ランダムに入れかわります。') + '</p>' +
        '<button type="button" class="btn quiz-go" id="quiz-start">' + icon('quiz') + T('クイズをはじめる') + '</button>' +
      '</div>';
    $('quiz-start').addEventListener('click', start);
  }

  function start() {
    round = makeRound(); cur = 0; score = 0;
    renderQuestion();
  }

  function renderQuestion() {
    var q = round[cur], p = q.photo ? photoOf(q.sp) : null;
    $('quiz').innerHTML =
      '<div class="quiz-card">' +
        '<div class="quiz-progress"><span>' + T('第{n}問 ／ 全{t}問', { n: cur + 1, t: round.length }) + '</span><span>' + T('正解 {n}問', { n: score }) + '</span></div>' +
        '<div class="quiz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + round.length + '" aria-valuenow="' + cur + '" aria-label="' + esc(T('進み具合')) + '"><i style="width:' + (cur / round.length * 100) + '%"></i></div>' +
        (p ? '<figure class="quiz-photo"><img src="' + esc(p.src) + '" alt="' + esc(T('問題の生き物の写真')) + '" decoding="async"><figcaption>' + credit(p) + '</figcaption></figure>' : '') +
        '<h2 class="quiz-q" id="quiz-q" tabindex="-1">' + esc(T(q.q)) + '</h2>' +
        '<div class="quiz-choices" role="group" aria-labelledby="quiz-q">' +
          q.choices.map(function (c, i) {
            return '<button type="button" class="quiz-choice" data-i="' + i + '"><span class="qc-no">' + 'ABCD'.charAt(i) + '</span><span>' + esc(T(c)) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="quiz-feedback" id="quiz-feedback" hidden></div>' +
      '</div>';
    var h = $('quiz-q');
    if (cur > 0) { h.focus({ preventScroll: true }); scrollToQuiz(); }
    Array.prototype.forEach.call(document.querySelectorAll('.quiz-choice'), function (b) {
      b.addEventListener('click', function () { answer(+b.getAttribute('data-i')); });
    });
  }

  function scrollToQuiz() {
    var top = $('quiz').getBoundingClientRect().top + window.scrollY - 12;
    if (Math.abs(window.scrollY - top) > 40) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function answer(i) {
    var q = round[cur];
    if (q.picked !== null) return;
    q.picked = q.choices[i];
    var ok = q.picked === q.a;
    if (ok) score++;
    Array.prototype.forEach.call(document.querySelectorAll('.quiz-choice'), function (b) {
      var c = q.choices[+b.getAttribute('data-i')];
      b.disabled = true;
      if (c === q.a) { b.classList.add('is-correct'); b.setAttribute('data-mark', T('正解')); }
      else if (+b.getAttribute('data-i') === i) { b.classList.add('is-wrong'); b.setAttribute('data-mark', T('あなたの答え')); }
    });
    var s = BY_ID.get(q.sp), p = !q.photo && s ? photoOf(s.id) : null;
    var last = cur === round.length - 1;
    var fb = $('quiz-feedback');
    fb.innerHTML =
      '<p class="quiz-judge ' + (ok ? 'ok' : 'ng') + '">' + (ok ? T('正解！') : T('ざんねん…　正解は「{a}」', { a: esc(T(q.a)) })) + '</p>' +
      '<div class="quiz-exp">' +
        (p ? '<img class="quiz-exp-img" src="' + esc(p.src) + '" alt="' + esc(T('{n}の写真', { n: T(s.name) })) + '" loading="lazy" decoding="async">' : '') +
        '<div><p>' + esc(T(q.exp)) + '</p>' +
          (s ? '<p class="quiz-book"><a href="' + bookLink(s.id) + '">' + T('「{n}」を図鑑で見る ›', { n: esc(T(s.name)) }) + '</a></p>' : '') +
          (p ? '<p class="quiz-credit">' + credit(p) + '</p>' : '') +
        '</div>' +
      '</div>' +
      '<button type="button" class="btn quiz-next" id="quiz-next">' + (last ? T('結果を見る') : T('次の問題へ')) + icon('right') + '</button>';
    fb.hidden = false;
    var next = $('quiz-next');
    next.addEventListener('click', function () { if (last) renderResult(); else { cur++; renderQuestion(); } });
    next.focus({ preventScroll: true });
    var r = fb.getBoundingClientRect();
    if (r.bottom > window.innerHeight) window.scrollBy({ top: Math.min(r.top - 80, r.bottom - window.innerHeight + 24), behavior: 'smooth' });
  }

  function message(n, t) {
    var r = n / t;
    if (r === 1) return T('全問正解！　奄美の森の案内人になれそうです。');
    if (r >= 0.8) return T('すばらしい！　奄美の生き物にかなりくわしいですね。');
    if (r >= 0.5) return T('なかなかの物知りです。図鑑で気になる生き物をのぞいてみましょう。');
    return T('知らなかった生き物にたくさん出会えましたね。図鑑を見てから、もう一度挑戦してみてください。');
  }

  function renderResult() {
    $('quiz').innerHTML =
      '<div class="quiz-card quiz-result">' +
        '<p class="quiz-score"><b>' + score + '</b><span>' + T('／{t}問 正解', { t: round.length }) + '</span></p>' +
        '<p class="quiz-lead">' + esc(message(score, round.length)) + '</p>' +
        '<ol class="quiz-review">' +
          round.map(function (q) {
            var ok = q.picked === q.a, s = BY_ID.get(q.sp);
            return '<li class="' + (ok ? 'ok' : 'ng') + '"><span class="rv-mark" aria-label="' + esc(ok ? T('正解') : T('不正解')) + '">' + (ok ? '○' : '×') + '</span>' +
              '<span class="rv-body">' + esc(q.photo ? T('写真の問題') : T(q.q)) +
              (ok ? '<small class="rv-ok">' + T('答え：{a}', { a: esc(T(q.a)) }) + '</small>' : '<small>' + T('正解：{a}（あなたの答え：{b}）', { a: esc(T(q.a)), b: esc(T(q.picked)) }) + '</small>') +
              (s ? '<a href="' + bookLink(s.id) + '">' + T('図鑑で見る ›') + '</a>' : '') + '</span></li>';
          }).join('') +
        '</ol>' +
        '<div class="actions">' +
          '<button type="button" class="btn" id="quiz-retry">' + icon('retry') + T('もう一度挑戦する') + '</button>' +
          '<a class="btn ghost" href="ikimono.html">' + icon('paw') + T('生き物図鑑を見る') + '</a>' +
        '</div>' +
      '</div>';
    $('quiz-retry').addEventListener('click', start);
    scrollToQuiz();
  }


  renderStart();
})();
