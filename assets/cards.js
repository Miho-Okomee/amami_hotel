/* 宿・お店・観光・酒蔵・レンタカー・買い物のカード — さがす画面の一覧と、各詳細ページの「近くの〜」で同じ形を使う */
(function () {
  'use strict';

  var FAV = window.AmamiFav || null;
  // エリアの短い名前（カードに出す）
  var SHORT = { naze: '名瀬', kasari: '笠利', tatsugo: '龍郷', uken: '宇検', setouchi: '瀬戸内', sumiyou: '住用', yamato: '大和', rito: '加計呂麻ほか' };
  // 写真がないときに出す種類のアイコン
  var IC = { stay: 'bed', eat: 'food', kanko: 'flag', sake: 'sake', car: 'car', shop: 'bag' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) { return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  function norm(s) { return String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  function clip(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  // 写真：外部のアドレスか、このサイトに保存した写真だけ
  function okPhoto(p) { return p && (safeUrl(p.src) || /^assets\/photos\/[a-z0-9-]+\.(jpg|png|webp)$/.test(p.src)) ? p : null; }
  // 電話番号の後ろの注記（「（予約）」や「/」のあとの2つめの番号）は外す
  function telDigits(t) { return String(t || '').replace(/[（(].*$/, '').replace(/\/.*$/, '').replace(/[^0-9+]/g, ''); }
  function telHref(t) { return 'tel:' + telDigits(t); }
  // 観光スポットの電話番号が、その場所ではなく役場・観光協会など「問い合わせ先」につながるもの。
  // [詳しいページで出す名前, カードで出す短い名前, その番号が自分の番号になるスポット（問い合わせ扱いにしない）, 'site'＝その場所を管理する施設]
  var TEL_WHO = {
    '0997721199': ['奄美せとうち観光協会', 'せとうち観光協会'],
    '0997572117': ['大和村 企画観光課', '大和村役場'],
    '0997672218': ['宇検村 企画観光課', '宇検村役場'],
    '0997631111': ['奄美市 笠利総合支所', '笠利総合支所'],
    '0997694512': ['龍郷町 企画観光課', '龍郷町役場'],
    '0997623111': ['龍郷町役場', '龍郷町役場'],
    '0997521111': ['奄美市 紬観光課', '奄美市役所'],
    '0997577215': ['県 大島支庁 総務企画課', '大島支庁'],
    '0997572828': ['まるごと大和村', 'まるごと大和村'],
    '0997638885': ['あやまる岬観光公園', 'あやまる岬観光公園', null, 'site'],
    '0997556000': ['奄美海洋展示館（大浜海浜公園の管理）', '奄美海洋展示館', ['k-naze-1'], 'site']
  };
  var TEL_TEXT = { ask: '問い合わせ', askTo: function (w) { return '問い合わせ（' + w + '）'; }, row: '問い合わせ先', call: '電話する',
    office: function (w) { return 'この場所に直接ではなく、' + w + 'につながります'; }, site: 'この場所を管理している施設につながります' };
  // 観光スポット s の問い合わせ先 { full, short }（その場所に直接つながる番号なら null）
  function telWho(s) {
    var w = s && s.tel && TEL_WHO[telDigits(s.tel)];
    if (!w || (w[2] && w[2].indexOf(s.id) >= 0)) return null;
    return { full: w[0], short: w[1], site: w[3] === 'site' };
  }
  // 「0997-72-1199（奄美せとうち観光協会）」の（）を外した番号だけ
  function telNo(t) { return String(t || '').replace(/[（(].*$/, '').trim(); }
  function fmtKmShort(d) { return d < 0.1 ? 'すぐ近く' : '約' + (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km'; }
  function km(a, b) {
    var R = 6371, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  // Google マップに渡す「施設名＋住所」。名前の（ ）書きは検索の邪魔になるので外す
  function placeQ(it) { return String(it.addrQ || it.name || '').replace(/[（(][^）)]*[）)]/g, ' ').replace(/\s+/g, ' ').trim(); }
  // ［ルート］：施設名＋住所で Google マップの道案内を開く（Google が知っている施設の場所へ。載っていなければ住所へ）
  // こちらで住所から割り出した緯度経度は少しずれることがあるので、道案内のゴールには使わない
  function routeUrl(it) {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(placeQ(it));
  }
  // ［Googleマップ］：施設名＋住所で Google マップの検索を開く。Google に載っている施設なら、その施設のページ
  // （口コミ・営業時間・予約サイトへのリンク）が出る
  function placeUrl(it) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(placeQ(it));
  }
  var ADDR_TEXT = { gmap: 'Googleマップ', gmapAria: '{name}をGoogleマップで開く（口コミ・営業時間・予約）', route: 'ルート', routeAria: '{name}までのルート（Googleマップ）' };
  // 住所のすぐ横に置くボタン2つ：［Googleマップ］［ルート］
  function addrBtns(it, routeHref) {
    return '<span class="addr-btns">' +
      '<a class="rc-btn d-gmap" href="' + esc(placeUrl(it)) + '" target="_blank" rel="noopener" aria-label="' + esc(ADDR_TEXT.gmapAria.replace('{name}', it.name)) + '">' + icon('map') + '<span>' + esc(ADDR_TEXT.gmap).replace(/^Google/, 'Google<wbr>') + '</span></a>' +
      '<a class="rc-btn rc-route d-route" href="' + esc(routeHref || routeUrl(it)) + '" target="_blank" rel="noopener" aria-label="' + esc(ADDR_TEXT.routeAria.replace('{name}', it.name)) + '">' + icon('nav') + esc(ADDR_TEXT.route) + '</a>' +
      '</span>';
  }


  // dist：距離の文言（例「約1.2km」）。なければエリア名だけ
  // opt.meal：'lunch' / 'dinner' を渡すと、お店のカードにその時間帯の営業時間を大きく出す
  // opt.extra：名前の下に足す1行（スタンプの状態など、ページごとの情報）
  function card(it, dist, opt) {
    var p = it.photo;
    var sub = opt && opt.meal && it.subMeal ? it.subMeal(opt.meal) : it.sub;
    var tel = it.tel && telDigits(it.tel).length >= 9;
    var img = p ? '<img class="ph-img' + (p.fit ? ' ph-fit' : '') + '" src="' + esc(p.src) + '" alt="" loading="lazy" decoding="async"' +
      (p.fit ? ' style="background:' + esc(p.bg) + '"' : '') + '>' : '';
    return '<article class="rcard" data-cat="' + it.cat + '">' +
      // 写真を押しても詳しいページへ進めるように（名前のリンクと同じ行き先。読み上げは名前のリンクだけにする）
      '<a class="rc-ph" href="' + esc(it.href) + '" tabindex="-1" aria-hidden="true" data-area="' + esc(it.area) + '"><span class="rc-noph" aria-hidden="true">' + icon(IC[it.cat] || 'pin') + '<span>' + esc(it.ph) + '</span></span>' + img + '</a>' +
      '<div class="rc-body">' +
        '<h3 class="rc-name"><a href="' + esc(it.href) + '">' + esc(it.name) + '</a></h3>' +
        '<p class="rc-meta">' + icon('pin') + (dist ? '<b>' + esc(dist) + '</b><span class="rc-dot" aria-hidden="true">・</span>' : '') + '<span>' + esc(it.place) + '</span></p>' +
        sub +
        (opt && opt.extra ? opt.extra : '') +
        (it.cat === 'stay'
          ? (it.price ? '<p class="rc-price"><b>' + esc(it.price) + '</b><small>／1泊・1名</small>' + (it.priceAsOf ? '<span class="rc-asof">' + esc(it.priceAsOf) + '調べ</span>' : '') + '</p>' : '<p class="rc-price is-none">料金は宿に電話で確認</p>')
          : '') +
      '</div>' +
      '<div class="rc-acts">' +
        (tel
          ? (it.telWho
            ? '<a class="rc-btn rc-tel" href="' + esc(telHref(it.tel)) + '" aria-label="' + esc(it.name) + 'について、' + esc(it.telWho.full) + 'に電話で問い合わせる（' + esc(telNo(it.tel)) + '）">' + icon('tel') + '<span class="rc-telt">' + TEL_TEXT.ask + '<small>' + esc(it.telWho.short) + '</small></span></a>'
            : '<a class="rc-btn rc-tel" href="' + esc(telHref(it.tel)) + '" aria-label="' + esc(it.name) + 'に電話する（' + esc(it.tel) + '）">' + icon('tel') + TEL_TEXT.call + '</a>')
          : '<a class="rc-btn rc-more" href="' + esc(it.href) + '" aria-label="' + esc(it.name) + 'の詳細を見る">' + icon('right') + '詳細を見る</a>') +
        '<a class="rc-btn rc-route" href="' + esc(routeUrl(it)) + '" target="_blank" rel="noopener" aria-label="' + esc(it.name) + 'までのルートをGoogleマップで見る">' + icon('nav') + 'ルート</a>' +
      '</div>' +
      (p ? '<p class="rc-credit">写真：' + esc(p.credit) + '</p>' : '') +
      (FAV ? FAV.btn(it.cat, it.id, it.name) : '') +
    '</article>';
  }
  // 読み込めなかった写真は外して、エリアの色の枠に戻す
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('ph-img')) return;
    var cardEl = t.closest('.rcard');
    if (!cardEl) return;
    var cr = cardEl.querySelector('.rc-credit');
    if (cr) cr.remove();
    t.remove();
  }, true);


  // 食べる：ランチ／夜ご飯の言葉（ほかの言語にするときはここを訳す）
  var MEAL_TEXT = { lunch: 'ランチ', dinner: '夜ご飯', lunchShort: '昼', dinnerShort: '夜', thru: '昼から夜まで通し', holiday: '定休：', unknown: '営業時間はお店へ' };
  var EAT_TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '加計呂麻島' };
  var GENRE_SHORT = { kyodo: '郷土料理', shokudo: '食事処', restaurant: 'レストラン', izakaya: '居酒屋', cafe: 'カフェ', bakery: 'パン', fast: '軽食' };
  function buildEat() {
    var E = window.EAT_DATA, P = window.EAT_PHOTOS || {}, G = {};
    E.genres.forEach(function (g, i) { G[g.key] = { label: g.label, order: i }; });
    function gl(f) { return G[f.genre] ? G[f.genre].label : ''; }
    var items = E.facilities.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'eat', id: f.id, name: f.name, area: f.area, lat: f.lat, lng: f.lng, ord: i,
        gord: G[f.genre] ? G[f.genre].order : 99, genre: f.genre,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: f.area === 'rito' ? '加計呂麻島' : SHORT[f.area], ph: f.area === 'rito' ? '加計呂麻' : SHORT[f.area],
        sub: '<p class="rc-sub">' + (gl(f) ? '<span class="rc-tag">' + esc(GENRE_SHORT[f.genre] || gl(f)) + '</span>' : '') +
          '<span class="rc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(f.hours, 34)) : '営業時間はお店へ') +
          (f.holiday ? '<span class="rc-hol">（定休：' + esc(clip(f.holiday, 12)) + '）</span>' : '') + '</span></span></p>',
        photo: p ? { src: p.src, credit: (p.via || '公式サイト') + 'より', fit: p.fit === 'contain', bg: /^#[0-9a-f]{6}$/i.test(p.bg || '') ? p.bg : '#fff' } : null,
        meal: f.meal || null,
        // ［ランチ］［夜ご飯］を選んでいるときのカードの文字：選んだ時間帯を太く、もう一方と定休日は下に小さく
        subMeal: function (mode) {
          var m = f.meal || {}, mine = m[mode], otherKey = mode === 'lunch' ? 'dinner' : 'lunch', other = m[otherKey];
          var thru = mine && other && mine === other;
          return '<p class="rc-sub">' + (gl(f) ? '<span class="rc-tag">' + esc(GENRE_SHORT[f.genre] || gl(f)) + '</span>' : '') +
            '<span class="rc-meal">' + icon(mode === 'lunch' ? 'sun' : 'moon') + '<span>' +
              (mine ? '<span class="rc-mon"><b class="rc-mb is-' + mode + '">' + esc(MEAL_TEXT[mode]) + '</b>' + esc(mine) + (thru ? '<small>（' + esc(MEAL_TEXT.thru) + '）</small>' : '') + '</span>'
                : '<span class="rc-mon">' + esc(MEAL_TEXT.unknown) + '</span>') +
              (other && !thru ? '<span class="rc-mo">' + esc(MEAL_TEXT[otherKey + 'Short']) + ' ' + esc(other) + '</span>' : '') +
              (f.holiday ? '<span class="rc-mo">' + esc(MEAL_TEXT.holiday) + esc(clip(f.holiday, 14)) + '</span>' : '') +
            '</span></span></p>';
        },
        href: 'eat.html#/eat/' + f.id, mapSub: [gl(f), f.hours ? clip(f.hours, 30) : ''].filter(Boolean).join('・'),
        hay: norm([f.name, f.fullAddr, f.addrNote, f.tel, gl(f), f.island, EAT_TAB[f.area], SHORT[f.area], f.price, f.kw, 'お店 飲食店 食事'].join(' '))
      };
    });
    if (FAV) FAV.register('eat', function (id) {
      var f = E.facilities.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: [gl(f), EAT_TAB[f.area]].filter(Boolean).join('・'), img: p ? p.src : '', fit: !!(p && p.fit === 'contain'), href: 'eat.html#/eat/' + f.id };
    });
    return items;
  }

  // 観光の［種類］：観光スポット7種・体験5種（自然体験は s.acts で 海あそび・カヌー・夜の生き物ガイド に振り分け）
  var KANKO_KINDS = [
    { key: 'sea', grp: 'spot', label: '海・ビーチ', ic: 'waves', cats: ['beach'] },
    { key: 'view', grp: 'spot', label: '絶景・展望台・岬', ic: 'mountain', cats: ['viewpoint', 'cape'] },
    { key: 'green', grp: 'spot', label: '森・滝', ic: 'trees', cats: ['forest', 'waterfall'] },
    { key: 'history', grp: 'spot', label: '歴史・史跡', ic: 'scroll', cats: ['history'] },
    { key: 'museum', grp: 'spot', label: '博物館・美術館', ic: 'landmark', cats: ['museum'] },
    { key: 'village', grp: 'spot', label: '集落・並木', ic: 'houses', cats: ['village'] },
    { key: 'park', grp: 'spot', label: '公園', ic: 'palm', cats: ['park'] },
    { key: 'marine', grp: 'act', label: 'ダイビング・シュノーケル・海あそび', ic: 'fish2', acts: 'marine' },
    { key: 'canoe', grp: 'act', label: 'カヌー・マングローブ', ic: 'boat', acts: 'canoe' },
    { key: 'night', grp: 'act', label: '森・夜の生き物ガイド', ic: 'moon', acts: 'night' },
    { key: 'dye', grp: 'act', label: '染め・織り', ic: 'drop', cats: ['dye'] },
    { key: 'retreat', grp: 'act', label: 'リトリート', ic: 'lotus', cats: ['retreat'] }
  ];
  var KANKO_KIND_TEXT = { title: '種類', all: 'すべての種類', spot: '観光スポット', spotAll: '観光スポットすべて', act: '体験', actAll: '体験すべて' };
  function kankoKinds(s) {
    return KANKO_KINDS.filter(function (k) {
      return k.cats ? k.cats.indexOf(s.cat) >= 0 : (s.acts || []).indexOf(k.acts) >= 0;
    }).map(function (k) { return k.key; });
  }
  function kankoIsAct(s) { return s.cat === 'dye' || s.cat === 'retreat' || s.cat === 'nature'; }
  // kind: 'all' | 'spot' | 'act' | 種類のkey。x は観光データ（s）でも、さがす画面の項目（it）でもよい
  function kankoKindMatch(x, kind) {
    if (!kind || kind === 'all') return true;
    var act = x.cat === 'kanko' ? x.act : kankoIsAct(x);
    if (kind === 'spot') return !act;
    if (kind === 'act') return act;
    var ks = x.cat === 'kanko' ? x.kinds : kankoKinds(x);
    return ks.indexOf(kind) >= 0;
  }
  function kankoKindLabel(kind) {
    if (kind === 'spot') return KANKO_KIND_TEXT.spot;
    if (kind === 'act') return KANKO_KIND_TEXT.act;
    var k = KANKO_KINDS.filter(function (x) { return x.key === kind; })[0];
    return k ? k.label : '';
  }

  // 観光
  function buildKanko() {
    var K = window.KANKO_DATA, P = window.KANKO_PHOTOS || {}, KA = {};
    K.areas.forEach(function (a) { KA[a.key] = a; });
    function isAct(s) { return s.cat === 'dye' || s.cat === 'retreat' || s.cat === 'nature'; }
    function typeLabel(s) { return isAct(s) ? '体験' : '観光スポット'; }
    var items = K.spots.map(function (s, i) {
      var p = okPhoto(P[s.id]), c = K.cats[s.cat] || { label: '' };
      var info = s.fee && s.fee.length <= 14 ? s.fee : s.hours ? clip(s.hours, 26) : s.fee ? clip(s.fee, 26) : '';
      return {
        cat: 'kanko', id: s.id, name: s.name, area: s.area, lat: s.lat, lng: s.lng, ord: i, act: isAct(s), kinds: kankoKinds(s),
        block: s.geoLevel ? s.geoLevel !== 'village' : !s.addrNote, addrQ: s.name + ' ' + (s.addr || s.place || ''), tel: s.tel, telWho: telWho(s),
        place: s.area === 'rito' ? '加計呂麻島' : SHORT[s.area], ph: s.area === 'rito' ? '加計呂麻' : SHORT[s.area],
        sub: '<p class="rc-sub"><span class="rc-tag' + (isAct(s) ? ' is-act' : '') + '">' + esc(c.label) + '</span>' +
          (isAct(s) && s.reserve ? '<span class="rc-note">要予約</span>' : '') +
          (info ? '<span class="rc-hours">' + icon(s.fee && s.fee.length <= 14 ? 'yen' : 'clock') + '<span>' + esc(info) + '</span></span>' : '') + '</p>',
        photo: p ? { src: p.src, credit: p.artist ? p.artist + '／' + (p.license || '') : (p.via || '公式サイト') + 'より' } : null,
        href: 'kanko.html#/spot/' + s.id, mapSub: [c.label, s.place].filter(Boolean).join('・'),
        hay: norm([s.name, s.kana, s.yomi, s.place, s.addr, s.tel, c.label, typeLabel(s), kankoKinds(s).map(kankoKindLabel).join(' '), KA[s.area] && KA[s.area].label, SHORT[s.area], s.kw, s.catch, s.memo, '観光'].join(' '))
      };
    });
    if (FAV) FAV.register('kanko', function (id) {
      var s = K.spots.filter(function (x) { return x.id === id; })[0], p = s && okPhoto(P[s.id]);
      return s && { name: s.name, sub: typeLabel(s) + '・' + KA[s.area].label, img: p ? p.src : '', href: 'kanko.html#/spot/' + s.id };
    });
    return items;
  }

  // 酒蔵
  var SAKE_TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町' };
  function buildSake() {
    var S = window.SAKE_DATA, P = window.SAKE_PHOTOS || {};
    function flagship(f) { return f.brands && f.brands.length ? f.brands[0] : ''; }
    var items = S.facilities.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'sake', id: f.id, name: f.name, area: f.area, lat: f.lat, lng: f.lng, ord: i,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: SHORT[f.area], ph: SHORT[f.area],
        sub: '<p class="rc-sub"><span class="rc-tag">' + esc(f.kind) + '</span>' +
          (flagship(f) ? '<span class="rc-brand">代表銘柄：<b>' + esc(flagship(f)) + '</b>' + (f.brands.length > 1 ? 'ほか' : '') + '</span>' : '') + '</p>' +
          '<p class="rc-sub"><span class="rc-hours">' + icon('clock') + '<span>見学：' + esc(f.tour ? clip(f.tour.short, 24) : '掲載なし') + '</span></span></p>',
        photo: p ? { src: p.src, credit: (p.via || '公式サイト') + 'より', fit: p.fit === 'contain', bg: /^#[0-9a-f]{6}$/i.test(p.bg || '') ? p.bg : '#fff' } : null,
        href: 'sake.html#/sake/' + f.id, mapSub: [f.kind, flagship(f) ? '代表銘柄：' + flagship(f) : ''].filter(Boolean).join('・'),
        hay: norm([f.name, f.kana, f.fullAddr, f.addrNote, f.tel, f.kind, (f.brands || []).join(' '), SAKE_TAB[f.area], SHORT[f.area], f.kw, '酒蔵 焼酎'].join(' '))
      };
    });
    if (FAV) FAV.register('sake', function (id) {
      var f = S.facilities.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: (flagship(f) ? '代表銘柄：' + flagship(f) + '・' : '') + SAKE_TAB[f.area], img: p ? p.src : '', fit: !!(p && p.fit === 'contain'), href: 'sake.html#/sake/' + f.id };
    });
    return items;
  }


  // レンタカー（言葉はここ。ほかの言語にするときはここを訳す）
  var CAR_TEXT = { car: 'レンタカー', bike: 'バイク', both: '車・バイク', pickup: '空港送迎', hoursUnknown: '営業時間はお店へ', holiday: '定休：' };
  var CAR_TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '加計呂麻島' };
  function carKind(f) { return f.kind === 'bike' ? CAR_TEXT.bike : f.kind === 'car+bike' ? CAR_TEXT.both : CAR_TEXT.car; }
  function buildCar() {
    var C = window.CAR_DATA, P = window.CAR_PHOTOS || {};
    var items = C.shops.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'car', id: f.id, name: f.name, area: f.area, lat: f.lat, lng: f.lng, ord: i,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: f.area === 'rito' ? '加計呂麻島' : SHORT[f.area], ph: f.area === 'rito' ? '加計呂麻' : SHORT[f.area],
        tg: { pickup: f.pickup === true },
        sub: '<p class="rc-sub"><span class="rc-tag">' + esc(carKind(f)) + '</span>' +
          (f.pickup === true ? '<span class="rc-note is-pick">' + icon('plane') + esc(CAR_TEXT.pickup) + '</span>' : '') + '</p>' +
          '<p class="rc-sub"><span class="rc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(f.hours, 30)) : esc(CAR_TEXT.hoursUnknown)) +
          (f.holiday ? '<span class="rc-hol">（' + esc(CAR_TEXT.holiday + clip(f.holiday, 12)) + '）</span>' : '') + '</span></span></p>',
        photo: p ? { src: p.src, credit: (p.via || '公式サイト') + 'より' } : null,
        href: 'car.html#/car/' + f.id, mapSub: [carKind(f), f.pickup === true ? CAR_TEXT.pickup : '', f.hours ? clip(f.hours, 24) : ''].filter(Boolean).join('・'),
        hay: norm([f.name, f.company, f.kana, f.fullAddr, f.addrNote, f.tel, carKind(f), f.pickup === true ? '空港送迎 空港' : '', CAR_TAB[f.area], SHORT[f.area], f.kw, 'レンタカー 車 くるま 借りる'].join(' '))
      };
    });
    if (FAV) FAV.register('car', function (id) {
      var f = C.shops.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: carKind(f) + '・' + CAR_TAB[f.area], img: p ? p.src : '', href: 'car.html#/car/' + f.id };
    });
    return items;
  }


  // 買い物（スーパー・お土産・市場など。言葉はここ。ほかの言語にするときはここを訳す）
  var SHOP_TEXT = { hoursUnknown: '営業時間はお店へ', holiday: '定休：', all: 'すべて' };
  var SHOP_KINDS = [
    { key: 'super', label: 'スーパー', ic: 'cart', kw: 'スーパー 食料品 買い出し 日用品' },
    { key: 'souvenir', label: 'お土産', ic: 'gift', kw: 'お土産 おみやげ 土産 特産品' },
    { key: 'market', label: '市場・直売所', ic: 'store', kw: '市場 直売所 産直 道の駅 鮮魚 野菜 果物' },
    { key: 'food', label: '総菜・おやつ', ic: 'cookie', kw: '総菜 惣菜 お弁当 おやつ お菓子 鮮魚 魚屋 テイクアウト 持ち帰り' }
  ];
  var SHOP_KIND = {};
  SHOP_KINDS.forEach(function (k, i) { SHOP_KIND[k.key] = k; k.order = i; });
  var SHOP_TAB = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '加計呂麻島' };
  function shopKind(f) { return (SHOP_KIND[f.kind] || SHOP_KINDS[0]).label; }
  function buildShop() {
    var D = window.SHOP_DATA, P = window.SHOP_PHOTOS || {};
    var items = D.shops.map(function (f, i) {
      var p = okPhoto(P[f.id]), k = SHOP_KIND[f.kind] || SHOP_KINDS[0];
      return {
        cat: 'shop', id: f.id, name: f.name, area: f.area, lat: f.lat, lng: f.lng, ord: i, gord: k.order,
        kind: f.kind, block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: f.area === 'rito' ? '加計呂麻島' : SHORT[f.area], ph: f.area === 'rito' ? '加計呂麻' : SHORT[f.area],
        sub: '<p class="rc-sub"><span class="rc-tag">' + esc(k.label) + '</span>' + (f.items ? '<span class="rc-items">' + esc(clip(f.items, 22)) + '</span>' : '') + '</p>' +
          '<p class="rc-sub"><span class="rc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(f.hours, 30)) : esc(SHOP_TEXT.hoursUnknown)) +
          (f.holiday ? '<span class="rc-hol">（' + esc(SHOP_TEXT.holiday + clip(f.holiday, 12)) + '）</span>' : '') + '</span></span></p>',
        photo: p ? { src: p.src, credit: p.artist ? p.artist + '／' + (p.license || '') : (p.via || '公式サイト') + 'より' } : null,
        href: 'shop.html#/shop/' + f.id, mapSub: [k.label, f.hours ? clip(f.hours, 24) : ''].filter(Boolean).join('・'),
        hay: norm([f.name, f.company, f.kana, f.fullAddr, f.addrNote, f.tel, k.label, k.kw, f.items, SHOP_TAB[f.area], SHORT[f.area], f.kw, '買い物 お店 ショッピング'].join(' '))
      };
    });
    if (FAV) FAV.register('shop', function (id) {
      var f = D.shops.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: shopKind(f) + '・' + SHOP_TAB[f.area], img: p ? p.src : '', href: 'shop.html#/shop/' + f.id };
    });
    return items;
  }

  // 近い順に n 件（自分は外す）。カードの「ここから約◯km」用
  function nearest(items, f, n) {
    return items.filter(function (it) { return it.id !== f.id; })
      .map(function (it) { return { it: it, d: km(f, it) }; })
      .sort(function (x, y) { return x.d - y.d || x.it.ord - y.it.ord; })
      .slice(0, n);
  }
  function nearCards(items, f, n) {
    return nearest(items, f, n).map(function (x) { return card(x.it, 'ここから' + fmtKmShort(x.d)); }).join('');
  }

  /* ---------- お店・宿・施設のInstagram・Facebook（公式の埋め込み） ---------- */
  // 写真がなく、Instagram・Facebookのページがわかっているところは、Instagram・Facebook公式の「埋め込み」でそのページを出す。
  // 写真はInstagram・Facebookに置いたままで、このサイトには写さない。読み込むのは詳細ページを開いたときだけ
  var SNS_TEXT = {
    who: { eat: 'お店', stay: '宿', kanko: '施設', shop: 'お店', car: 'お店' },
    igCap: function (w) { return '写真がまだ無いため、' + w + 'のInstagramを表示しています（Instagramの埋め込み機能）'; },
    fbCap: function (w) { return '写真がまだ無いため、' + w + 'のFacebookページを表示しています（Facebookの埋め込み機能）'; },
    igLink: function (w, h) { return w + 'のInstagram（@' + h + '）を見る'; },
    fbLink: function (w) { return w + 'のFacebookを見る'; },
    fbTitle: function (n) { return n + 'のFacebookページ'; },
    label: { ig: 'Instagram', fb: 'Facebook' }
  };
  function snsOf(u) {
    var m;
    u = u || '';
    if ((m = /^https:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?$/.exec(u))) return { kind: 'ig', handle: m[1], url: 'https://www.instagram.com/' + m[1] + '/' };
    if ((m = /^https:\/\/(?:www\.)?facebook\.com\/([A-Za-z0-9.\-]{1,80})\/?$/.exec(u))) return { kind: 'fb', url: 'https://www.facebook.com/' + m[1] + '/' };
    return null;
  }
  function snsLink(url, label) {
    return '<a class="sns-link" href="' + esc(url) + '" target="_blank" rel="noopener">' + icon('ext') + '<span>' + esc(label) + '</span></a>';
  }
  var igScript = null;
  function processIg() {
    if (window.instgrm && window.instgrm.Embeds) { window.instgrm.Embeds.process(); return; }
    if (igScript) return;
    igScript = document.createElement('script'); igScript.async = true; igScript.src = 'https://www.instagram.com/embed.js';
    igScript.onload = function () { if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process(); };
    document.body.appendChild(igScript);
  }
  // WEB欄とは別に sns 欄を持つところ：［Instagram］［Facebook］のリンク（WEB欄と同じなら出さない）
  function snsExtra(f) {
    var x = snsOf(f.sns), u = snsOf(f.url);
    return x && !(u && u.url === x.url) ? x : null;
  }
  function snsFact(x) {
    return x ? '<li>' + icon('ext') + '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(SNS_TEXT.label[x.kind]) + '</a></li>' : '';
  }
  function snsInfo(x, infoRow) {
    return x ? infoRow(SNS_TEXT.label[x.kind], '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.kind === 'ig' ? '@' + x.handle : SNS_TEXT.label.fb) + '</a>') : '';
  }
  // kind: eat / stay / kanko / shop / car（説明の「お店・宿・施設」を変える）
  function showSns(fig, name, sns, kind) {
    var w = SNS_TEXT.who[kind] || SNS_TEXT.who.eat;
    fig.hidden = false;
    if (sns.kind === 'ig') {
      fig.innerHTML = '<div class="sns-embed"><blockquote class="instagram-media" data-instgrm-permalink="' + esc(sns.url) + '?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14">' +
        snsLink(sns.url, SNS_TEXT.igLink(w, sns.handle)) + '</blockquote></div>' +
        '<figcaption>' + esc(SNS_TEXT.igCap(w)) + '</figcaption>';
      processIg();
      return;
    }
    var px = Math.max(180, Math.min(500, Math.round(fig.getBoundingClientRect().width) || 340));
    var src = 'https://www.facebook.com/plugins/page.php?href=' + encodeURIComponent(sns.url) +
      '&tabs=timeline&width=' + px + '&height=500&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false';
    fig.innerHTML = '<div class="sns-embed"><iframe class="sns-fb" src="' + esc(src) + '" width="' + px + '" height="500" scrolling="no" frameborder="0" allow="encrypted-media" loading="lazy" title="' + esc(SNS_TEXT.fbTitle(name)) + '"></iframe></div>' +
      '<div class="sns-foot">' + snsLink(sns.url, SNS_TEXT.fbLink(w)) + '</div>' +
      '<figcaption>' + esc(SNS_TEXT.fbCap(w)) + '</figcaption>';
  }

  window.AmamiCard = {
    card: card, telWho: telWho, telNo: telNo, TEL_TEXT: TEL_TEXT, routeUrl: routeUrl, placeUrl: placeUrl, addrBtns: addrBtns, ADDR_TEXT: ADDR_TEXT, telHref: telHref, telDigits: telDigits, nearest: nearest, nearCards: nearCards,
    build: { eat: buildEat, kanko: buildKanko, sake: buildSake, car: buildCar, shop: buildShop },
    SHOP_TEXT: SHOP_TEXT, SHOP_KINDS: SHOP_KINDS, SHOP_KIND: SHOP_KIND, SHOP_TAB: SHOP_TAB, shopKind: shopKind,
    CAR_TEXT: CAR_TEXT, CAR_TAB: CAR_TAB, carKind: carKind,
    MEAL_TEXT: MEAL_TEXT,
    SNS_TEXT: SNS_TEXT, snsOf: snsOf, showSns: showSns, snsExtra: snsExtra, snsFact: snsFact, snsInfo: snsInfo,
    GENRE_SHORT: GENRE_SHORT,
    KANKO_KINDS: KANKO_KINDS, KANKO_KIND_TEXT: KANKO_KIND_TEXT, kankoKinds: kankoKinds, kankoKindMatch: kankoKindMatch, kankoKindLabel: kankoKindLabel
  };
})();
