/* ============================================================
   スタンプを押したときの演出と効果音（観光マップ）
   - 演出は3つ：打ち上げ花火 / 花吹雪 / 奄美の波。押すたびにどれかが出る（Mihoさん案：毎回ちがう演出）
   - レベルアップのときは金色が増え、短いファンファーレが鳴る
   - 音はブラウザの中で作る（よそから借りた音源は使わない）。音を消す設定は端末に保存
   - 「動きを減らす」設定の端末では演出を出さない
   使い方：
     AmamiStampFx.pick()                  … 今回の演出を選ぶ
     AmamiStampFx.stampDelay(kind)        … スタンプの印を出すまで待つ秒数（波は引いてから出す）
     AmamiStampFx.play(host, kind, opts)  … host（スタンプの画面 <dialog>）の上で演出と音。opts.levelUp
     AmamiStampFx.unlock()                … ［スタンプを押す］を押した瞬間に呼ぶ（スマホは押した操作の中でないと音が出せない）
     AmamiStampFx.soundBtn()              … 音のオン・オフのボタン（HTML）
   ============================================================ */
(function () {
  'use strict';
  var COLORS = ['#C94F3D', '#E99A32', '#E5BF48', '#24809a', '#f2849e'];
  var GOLD = ['#E5BF48', '#f5c842', '#c99a1c', '#ffe08a'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function canvasOn(host) {
    var old = host.querySelector('.fx-canvas');
    if (old) old.remove();
    var c = document.createElement('canvas');
    c.className = 'fx-canvas';
    c.setAttribute('aria-hidden', 'true');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    host.appendChild(c);
    var ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    return { c: c, ctx: ctx, W: W, H: H };
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // step(t, ctx, k)：t は始まってからのミリ秒、k は前の絵からの時間（60コマ/秒を1とする）
  function run(cv, step, ms) {
    var t0 = performance.now(), last = t0;
    function frame(now) {
      var t = now - t0, k = Math.min((now - last) / 16.67, 3);
      last = now;
      if (!cv.c.isConnected) return;
      cv.ctx.clearRect(0, 0, cv.W, cv.H);
      var more = step(t, cv.ctx, k);
      if (t < ms || more) requestAnimationFrame(frame);
      else cv.c.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ① 打ち上げ花火：画面のあちこちで花火がパッと開く */
  function fireworks(cv, lv) {
    var W = cv.W, H = cv.H, rockets = [], sparks = [];
    var spots = [[0.5, 0.13], [0.2, 0.24], [0.8, 0.2], [0.18, 0.8], [0.82, 0.76], [0.5, 0.9], [0.32, 0.1], [0.7, 0.86]];
    var n = lv ? 8 : 5, R = Math.min(W, H) * (lv ? 0.2 : 0.17);
    for (var i = 0; i < n; i++) {
      var s = spots[i];
      rockets.push({ x: W * s[0], y0: H * s[1] + H * 0.22, ty: H * s[1], y: 0, at: i * (lv ? 200 : 260), up: 260, done: false,
        col: lv && i % 2 ? pick(GOLD) : COLORS[i % COLORS.length] });
    }
    function burst(r) {
      var cnt = lv ? 64 : 52;
      for (var k = 0; k < cnt; k++) {
        var a = (Math.PI * 2 * k) / cnt + rnd(-0.03, 0.03);
        sparks.push({ x0: r.x, y0: r.ty, a: a, r: R * rnd(0.82, 1), born: r.at + r.up, life: rnd(900, 1200), col: Math.random() < 0.18 ? '#ffffff' : r.col });
      }
      sparks.push({ flash: true, x0: r.x, y0: r.ty, born: r.at + r.up, life: 260 });
    }
    run(cv, function (t, ctx) {
      ctx.lineCap = 'round';
      rockets.forEach(function (r) {
        if (r.done || t < r.at) return;
        var p = Math.min(1, (t - r.at) / r.up), e = 1 - Math.pow(1 - p, 2);
        var y = r.y0 + (r.ty - r.y0) * e;
        ctx.strokeStyle = 'rgba(255,236,190,.95)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(r.x, y); ctx.lineTo(r.x, y + 26); ctx.stroke();
        if (p >= 1) { r.done = true; burst(r); }
      });
      sparks.forEach(function (sp) {
        var age = t - sp.born;
        if (age < 0 || age > sp.life) return;
        var q = age / sp.life;
        if (sp.flash) {
          var g = ctx.createRadialGradient(sp.x0, sp.y0, 0, sp.x0, sp.y0, 70);
          g.addColorStop(0, 'rgba(255,255,255,' + (0.9 * (1 - q)) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sp.x0, sp.y0, 70, 0, 7); ctx.fill();
          return;
        }
        var d = sp.r * (1 - Math.pow(1 - Math.min(1, q * 1.6), 3));   // 一気に広がって止まる
        var fall = 60 * q * q;                                        // ゆっくり垂れる
        var x = sp.x0 + Math.cos(sp.a) * d, y = sp.y0 + Math.sin(sp.a) * d + fall;
        var tail = Math.max(6, 26 * (1 - q));
        ctx.globalAlpha = 1 - Math.pow(q, 2);
        ctx.strokeStyle = sp.col; ctx.lineWidth = 3.6;
        ctx.beginPath(); ctx.moveTo(x - Math.cos(sp.a) * tail, y - Math.sin(sp.a) * tail - 4 * q); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 7); ctx.fill();
      });
      ctx.globalAlpha = 1;
      return t < rockets[rockets.length - 1].at + 1600;
    }, 1500);
  }

  /* ② 花吹雪（ハイビスカスの花びら＋紙吹雪） */
  function petal(ctx, s, col) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.9, -s * 0.8, s * 0.7, s * 0.6, 0, s);
    ctx.bezierCurveTo(-s * 0.7, s * 0.6, -s * 0.9, -s * 0.8, 0, -s);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fillRect(-0.6, -s * 0.7, 1.2, s * 1.2);
  }
  function petals(cv, lv) {
    var W = cv.W, H = cv.H, bits = [], n = lv ? 110 : 80;
    for (var i = 0; i < n; i++) {
      var isPetal = Math.random() < 0.55;
      bits.push({
        x: rnd(0, W), y: rnd(-H * 0.6, -10), vy: rnd(1.8, 3.6) * H / 760, sway: rnd(0.6, 1.8), ph: rnd(0, 6.3),
        rot: rnd(0, 6.3), vr: rnd(-0.08, 0.08), s: isPetal ? rnd(7, 12) : rnd(4, 7), petal: isPetal,
        col: isPetal ? pick(['#C94F3D', '#e2615a', '#f2849e', '#d9435a']) : (lv && Math.random() < 0.6 ? pick(GOLD) : pick(COLORS))
      });
    }
    run(cv, function (t, ctx, k) {
      var fade = t > 2600 ? Math.max(0, 1 - (t - 2600) / 600) : 1;
      bits.forEach(function (b) {
        b.y += b.vy * k; b.ph += 0.05 * k; b.x += Math.sin(b.ph) * b.sway * k; b.rot += b.vr * k;
        ctx.save(); ctx.globalAlpha = fade; ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        if (b.petal) petal(ctx, b.s, b.col);
        else { ctx.scale(1, Math.abs(Math.cos(b.ph * 1.7)) + 0.2); ctx.fillStyle = b.col; ctx.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * 0.66); }
        ctx.restore();
      });
      return false;
    }, 3200);
  }

  /* ③ 奄美の波（波が寄せて引くと、スタンプが残っている） */
  function wave(cv, lv) {
    var W = cv.W, H = cv.H, bubbles = [];
    function level(t) {
      if (t < 650) { var a = t / 650; return 1 - (1 - Math.pow(1 - a, 3)) * 1.08; }   // 寄せる
      if (t < 1500) { var b = (t - 650) / 850; return -0.08 + Math.pow(b, 1.6) * 1.12; } // 引く
      return 2;
    }
    function edge(ctx, top, t, amp, k, off) {
      ctx.beginPath(); ctx.moveTo(0, H);
      for (var x = 0; x <= W + 10; x += 10) ctx.lineTo(x, top + Math.sin(x / k + t / 180 + off) * amp + Math.sin(x / (k * 0.45) - t / 260) * amp * 0.35);
      ctx.lineTo(W, H); ctx.closePath();
    }
    run(cv, function (t, ctx, k) {
      var lvl = level(t);
      if (lvl < 1.2) {
        var top = H * lvl;
        var g = ctx.createLinearGradient(0, top, 0, H);
        g.addColorStop(0, 'rgba(127,208,220,.96)'); g.addColorStop(0.35, 'rgba(36,128,154,.97)'); g.addColorStop(1, 'rgba(26,90,122,.98)');
        edge(ctx, top - 6, t, 16, 90, 1.3); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();   // 白い波の縁
        edge(ctx, top + 4, t, 14, 90, 0); ctx.fillStyle = g; ctx.fill();
        if (t > 650 && Math.random() < 0.7) {
          for (var i = 0; i < 2; i++) bubbles.push({ x: rnd(0, W), y: top + rnd(-8, 30), r: rnd(2, 5), life: 1, vy: -rnd(0.2, 0.8), gold: lv && Math.random() < 0.5 });
        }
      }
      bubbles.forEach(function (b) {
        b.y += b.vy * k; b.life -= 0.02 * k;
        if (b.life <= 0) return;
        ctx.globalAlpha = b.life;
        if (b.gold) { ctx.fillStyle = pick(GOLD); ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.8, 0, 7); ctx.fill(); }
        else { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.stroke(); }
      });
      ctx.globalAlpha = 1;
      bubbles = bubbles.filter(function (b) { return b.life > 0; });
      return bubbles.length > 0;
    }, 1600);
  }

  /* ---------- 効果音（Web Audio でその場で作る） ---------- */
  var T = (window.I18N && window.I18N.T) || function (s) { return s; };
  var SOUND_KEY = 'amami-stamp-sound-v1';
  var TEXT = { on: T('効果音：オン'), off: T('効果音：オフ') };
  var AC = window.AudioContext || window.webkitAudioContext;
  var ac = null, master = null, noiseBuf = null;
  function soundOn() { try { return localStorage.getItem(SOUND_KEY) !== 'off'; } catch (e) { return true; } }
  function setSound(on) { try { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); } catch (e) { /* 保存できない端末 */ } }
  function unlock() {
    if (!AC || !soundOn()) return;
    try {
      // iPhone：マナーモードのときは鳴らさない（端末の設定に従う）
      if (navigator.audioSession) navigator.audioSession.type = 'ambient';
      if (!ac) {
        ac = new AC();
        master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination);
        noiseBuf = ac.createBuffer(1, ac.sampleRate * 1.5, ac.sampleRate);
        var d = noiseBuf.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { ac = null; }
  }
  function env(g, t, a, peak, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  function tone(t, f0, f1, dur, peak, type) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, 0.005, peak, dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(t, dur, peak, type, f, q, a) {
    var s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf;
    fl.type = type; fl.frequency.value = f; fl.Q.value = q || 1;
    env(g, t, a || 0.004, peak, dur);
    s.connect(fl); fl.connect(g); g.connect(master);
    s.start(t); s.stop(t + (a || 0.004) + dur + 0.05);
    return fl;
  }
  // 琉球音階（ド・ミ・ファ・ソ・シ）
  var RYUKYU = [523.25, 659.25, 698.46, 783.99, 987.77, 1046.5, 1318.5, 1396.9, 1568, 1975.5];
  var SFX = {
    // 押印の「ポン」
    stamp: function (t) {
      tone(t, 190, 70, 0.16, 0.7);
      noise(t, 0.04, 0.35, 'bandpass', 1400, 0.8);
    },
    // 花火：「ドン」と「パラパラ」（打ち上げのたびに、最初の4発まで）
    fireworks: function (t, lv) {
      var n = Math.min(lv ? 8 : 5, 4), step = lv ? 0.2 : 0.26;
      for (var i = 0; i < n; i++) {
        var b = t + i * step + 0.26;
        tone(b, 110, 38, 0.45, 0.55);
        noise(b, 0.3, 0.25, 'lowpass', 500, 0.7);
        for (var k = 0; k < 9; k++) noise(b + 0.12 + Math.random() * 0.55, 0.03, 0.1 + Math.random() * 0.08, 'highpass', 2500, 0.7);
      }
    },
    // 花吹雪：琉球音階の「シャラン」
    petals: function (t, lv) {
      var notes = lv ? [0, 1, 2, 3, 4, 5, 6, 8] : [0, 1, 3, 4, 5, 6];
      notes.forEach(function (n, i) {
        tone(t + i * 0.07, RYUKYU[n], RYUKYU[n], 0.9, 0.18, 'triangle');
        tone(t + i * 0.07, RYUKYU[n] * 2, RYUKYU[n] * 2, 0.5, 0.05, 'sine');
      });
    },
    // 波：「ザブン」（寄せて、引く）
    wave: function (t) {
      var s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = noiseBuf; s.loop = true;
      fl.type = 'lowpass'; fl.Q.value = 0.8;
      fl.frequency.setValueAtTime(250, t);
      fl.frequency.exponentialRampToValueAtTime(2400, t + 0.6);
      fl.frequency.exponentialRampToValueAtTime(350, t + 1.6);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.6, t + 0.55);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.9);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
      s.connect(fl); fl.connect(g); g.connect(master);
      s.start(t); s.stop(t + 1.8);
    },
    // レベルアップ：短いファンファーレ（琉球音階）
    levelUp: function (t) {
      [0, 1, 3, 5].forEach(function (n, i) { tone(t + i * 0.11, RYUKYU[n], RYUKYU[n], i === 3 ? 0.7 : 0.18, 0.22, 'square'); });
      tone(t + 0.33, RYUKYU[7], RYUKYU[7], 0.7, 0.08, 'sine');
    }
  };
  function playSound(kind, lv) {
    if (!soundOn()) return;
    unlock();
    if (!ac || ac.state !== 'running') return;
    try {
      var t = ac.currentTime + 0.03;
      // スタンプの印が落ちる瞬間に「ポン」（波は引いてから）
      SFX.stamp(t + (kind === 'wave' && !reduce ? 0.75 : 0) + 0.2);
      if (!reduce && SFX[kind]) SFX[kind](t, lv);
      if (lv) SFX.levelUp(t + (kind === 'wave' ? 1.3 : 0.75));
    } catch (e) { /* 音が出せない端末は何もしない */ }
  }
  var VOL_ON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.4 18.4a9 9 0 0 0 0-12.8"/></svg>';
  var VOL_OFF = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
  function soundBtnHtml() {
    var on = soundOn();
    return '<button type="button" class="sd-sound" data-sound-toggle aria-pressed="' + on + '" aria-label="' + (on ? TEXT.on : TEXT.off) + '" title="' + (on ? TEXT.on : TEXT.off) + '">' + (on ? VOL_ON : VOL_OFF) + '</button>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-sound-toggle]');
    if (!b) return;
    var on = !soundOn();
    setSound(on);
    if (on) { unlock(); if (ac && ac.state === 'running') SFX.stamp(ac.currentTime + 0.02); }
    b.outerHTML = soundBtnHtml();
    var nb = document.querySelector('[data-sound-toggle]');
    if (nb) nb.focus();
  });

  var KINDS = { fireworks: fireworks, petals: petals, wave: wave };
  var ORDER = ['fireworks', 'petals', 'wave'], lastKind = null;
  window.AmamiStampFx = {
    reduce: reduce,
    // 今回の演出：3つからどれか（前回と同じものは続けて出さない）
    pick: function () {
      var c = ORDER.filter(function (k) { return k !== lastKind; });
      lastKind = c[Math.floor(Math.random() * c.length)];
      return lastKind;
    },
    /* 波は、波が引いてからスタンプを出す（スタンプの動きを遅らせる秒数） */
    stampDelay: function (kind) { return kind === 'wave' && !reduce ? 0.75 : 0; },
    unlock: unlock,
    soundBtn: soundBtnHtml,
    play: function (host, kind, opts) {
      var lv = !!(opts && opts.levelUp);
      playSound(kind, lv);
      if (reduce || !KINDS[kind] || !host) return;
      KINDS[kind](canvasOn(host), lv);
    }
  };
})();
