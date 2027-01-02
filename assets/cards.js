/* 宿・お店・観光・酒蔵・レンタカー・買い物のカード — さがす画面の一覧と、各詳細ページの「近くの〜」で同じ形を使う */
(function () {
  'use strict';

  var FAV = window.AmamiFav || null;
  // 言葉：T('日本語') で今の言葉に（assets/i18n.js）。tx は「訳があるときだけ」訳を返す（検索用に足す）
  var I18N = window.I18N || { lang: 'ja', T: function (s) { return s; }, has: function () { return false; }, orig: function () { return ''; }, date: function (s) { return s; } };
  var T = I18N.T;
  var TC = I18N.TC || function (c, x, v) { return T(x, v); };
  function tx(s) { return I18N.has(s) ? T(s) : ''; }
  // エリアの短い名前（カードに出す）
  var SHORT = { naze: T('名瀬'), kasari: T('笠利'), tatsugo: T('龍郷'), uken: T('宇検'), setouchi: T('瀬戸内'), sumiyou: T('住用'), yamato: T('大和'), rito: T('加計呂麻ほか') };
  // 写真がないときに出す種類のアイコン
  var IC = { stay: 'bed', eat: 'food', kanko: 'flag', sake: 'sake', car: 'car', shop: 'bag' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) { return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  // 検索用の文字：search-words.js があれば、そちらと同じそろえ方（ひらがな＝カタカナなど）にする
  var SRCH = window.AmamiSearch || null;
  function norm(s) { return SRCH ? SRCH.norm(s) : String(s || '').normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—−]/g, ''); }
  // 検索用の札（search-words.js の言いかえ辞書がこの札で当てる。辞書がないページでは付けない）
  function tags(list) { return SRCH ? list.filter(Boolean).map(SRCH.tag).join('') : ''; }
  // 営業時間の文から、朝早く開く（8時台まで）・夜遅くまで（0時すぎ）を読む
  function hourTags(h) {
    h = String(h || '').normalize('NFKC'); var out = [], m, re1 = /(\d{1,2}):(\d{2})\s*[〜~～\-]/g, re2 = /[〜~～\-]\s*(翌)?\s*(\d{1,2}):\d{2}/g;
    while ((m = re1.exec(h))) if (+m[1] <= 8) { out.push('morning'); break; }
    while ((m = re2.exec(h))) if (m[1] || +m[2] >= 24 || +m[2] <= 4) { out.push('late'); break; }
    return out;
  }
  // 長い文を n 文字で切る（英語などは1文字が細いので、日本語の約1.8倍まで出す）
  function clip(s, n) { s = String(s || ''); if (I18N.lang !== 'ja') n = Math.round(n * (I18N.clip || 1.8)); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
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
    '0997556000': ['奄美海洋展示館（大浜海浜公園の管理）', '奄美海洋展示館', ['k-naze-1'], 'site'],
    '0997692111': ['奄美市 住用総合支所', '住用総合支所'],
    '0997572111': ['大和村役場', '大和村役場']
  };
  var TEL_TEXT = { ask: T('問い合わせ'), askTo: function (w) { return T('問い合わせ（{w}）', { w: w }); }, row: T('問合先'), call: T('電話する'),
    office: function (w) { return T('この場所に直接ではなく、{w}につながります', { w: w }); }, site: T('この場所を管理している施設につながります') };
  // 観光スポット s の問い合わせ先 { full, short }（その場所に直接つながる番号なら null）
  // s.telWho = [詳しい名前, 短い名前] があれば、番号の表より先に使う（市役所の代表番号でも、つながる課がスポットごとに違うとき）
  function telWho(s) {
    var w = s && s.tel && (s.telWho || TEL_WHO[telDigits(s.tel)]);
    if (!w || (w[2] && w[2].indexOf(s.id) >= 0)) return null;
    return { full: T(w[0]), short: T(w[1]), site: w[3] === 'site' };
  }
  // 「0997-72-1199（奄美せとうち観光協会）」の（）を外した番号だけ
  function telNo(t) { return String(t || '').replace(/[（(].*$/, '').trim(); }
  function fmtKmShort(d) { return d < 0.1 ? T('すぐ近く') : T('約{d}km', { d: d < 10 ? d.toFixed(1) : Math.round(d) }); }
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
  var ADDR_TEXT = { gmap: T('Googleマップ'), gmapAria: T('{name}をGoogleマップで開く（口コミ・営業時間・予約）'), route: T('ルート'), routeAria: T('{name}までのルート（Googleマップ）') };
  // 住所：日本語の住所をそのまま出し、日本語以外の画面ではその下にローマ字を小さく出す（assets/addr-roman.js）
  function addrHtml(s) {
    var rm = I18N.addrRm ? I18N.addrRm(s) : '';
    return '<span' + I18N.ja + '>' + esc(s) + '</span>' + (rm ? '<small class="addr-rm" lang="en" translate="no">' + esc(rm) + '</small>' : '');
  }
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
        // 英語などの画面では、名前の下に日本語の名前も小さく（看板・お店の人に見せられるように）
        (it.nameJa ? '<p class="rc-ja" lang="ja">' + esc(it.nameJa) + '</p>' : '') +
        '<p class="rc-meta">' + icon('pin') + (dist ? '<b>' + esc(dist) + '</b><span class="rc-dot" aria-hidden="true">' + T('・') + '</span>' : '') + '<span>' + esc(it.place) + '</span>' + (it.metaTag || '') + '</p>' +
        sub +
        (opt && opt.extra ? opt.extra : '') +
        (it.cat === 'stay'
          ? (it.price ? '<p class="rc-price"><b>' + esc(it.price) + '</b><small>' + T('／2名1泊') + '</small>' + (it.meal ? '<span class="rc-meal">' + T(it.meal === 'two' ? '2食付き' : it.meal === 'three' ? '3食付き' : '朝食付き') + '</span>' : '') + (it.priceAsOf ? '<span class="rc-asof">' + T('{d}調べ', { d: esc(I18N.date(it.priceAsOf)) }) + '</span>' : '') + '</p>' : '<p class="rc-price is-none">' + T('料金は宿に電話で確認') + '</p>')
          : '') +
      '</div>' +
      '<div class="rc-acts">' +
        (tel
          ? (it.telWho
            ? '<a class="rc-btn rc-tel" href="' + esc(telHref(it.tel)) + '" aria-label="' + T('{name}について、{who}に電話で問い合わせる（{tel}）', { name: esc(it.name), who: esc(it.telWho.full), tel: esc(telNo(it.tel)) }) + '">' + icon('tel') + '<span class="rc-telt">' + esc(TEL_TEXT.ask) + '<small>' + esc(it.telWho.short) + '</small></span></a>'
            : '<a class="rc-btn rc-tel" href="' + esc(telHref(it.tel)) + '" aria-label="' + T('{name}に電話する（{tel}）', { name: esc(it.name), tel: esc(T(it.tel)) }) + '">' + icon('tel') + esc(TEL_TEXT.call) + '</a>')
          : '<a class="rc-btn rc-more" href="' + esc(it.href) + '" aria-label="' + T('{name}の詳細を見る', { name: esc(it.name) }) + '">' + icon('right') + T('詳細を見る') + '</a>') +
        '<a class="rc-btn rc-route" href="' + esc(routeUrl(it)) + '" target="_blank" rel="noopener" aria-label="' + T('{name}までのルートをGoogleマップで見る', { name: esc(it.name) }) + '">' + icon('nav') + T('ルート') + '</a>' +
      '</div>' +
      (p ? '<p class="rc-credit">' + T('写真：{c}', { c: esc(p.credit) }) + '</p>' : '') +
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
  var MEAL_TEXT = { lunch: T('ランチ'), dinner: T('夜ご飯'), lunchShort: T('昼'), dinnerShort: T('夜'), thru: T('昼から夜まで通し'), holiday: T('定休：'), unknown: T('営業時間はお店へ') };
  // お気に入りに保存する説明は日本語のまま（お気に入りのページで、その時の言葉に置きかえて出す）
  var TAB_JA = { naze: '奄美市（名瀬）', sumiyou: '奄美市（住用）', kasari: '奄美市（笠利）', tatsugo: '龍郷町', yamato: '大和村', uken: '宇検村', setouchi: '瀬戸内町（本島）', rito: '加計呂麻島' };
  var EAT_TAB = { naze: T('奄美市（名瀬）'), sumiyou: T('奄美市（住用）'), kasari: T('奄美市（笠利）'), tatsugo: T('龍郷町'), yamato: T('大和村'), uken: T('宇検村'), setouchi: T('瀬戸内町（本島）'), rito: T('加計呂麻島') };
  var GENRE_SHORT = { kyodo: T('郷土料理'), shokudo: T('食事処'), restaurant: T('レストラン'), izakaya: T('居酒屋'), cafe: T('カフェ'), bakery: T('パン'), fast: T('軽食') };
  // 写真の出どころ（「公式サイトより」など）
  function credit(p) { return p.artist ? T(p.artist) + T('／') + T(p.license || '') : T('{v}より', { v: TC('credit', p.via || '公式サイト') }); }
  var SEP = T('・');
  function buildEat() {
    var E = window.EAT_DATA, P = window.EAT_PHOTOS || {}, G = {};
    E.genres.forEach(function (g, i) { G[g.key] = { label: g.label, order: i }; });
    function gl(f) { return G[f.genre] ? T(G[f.genre].label) : ''; }
    var items = E.facilities.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'eat', id: f.id, name: T(f.name), nameJa: I18N.orig(f.name), area: f.area, lat: f.lat, lng: f.lng, ord: i,
        gord: G[f.genre] ? G[f.genre].order : 99, genre: f.genre,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: f.area === 'rito' ? T('加計呂麻島') : SHORT[f.area], ph: f.area === 'rito' ? T('加計呂麻') : SHORT[f.area],
        sub: '<p class="rc-sub">' + (gl(f) ? '<span class="rc-tag">' + esc(GENRE_SHORT[f.genre] || gl(f)) + '</span>' : '') +
          '<span class="rc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(T(f.hours), 34)) : T('営業時間はお店へ')) +
          (f.holiday ? '<span class="rc-hol">' + T('（定休：{h}）', { h: esc(clip(T(f.holiday), 12)) }) + '</span>' : '') + '</span></span></p>',
        photo: p ? { src: p.src, credit: credit(p), fit: p.fit === 'contain', bg: /^#[0-9a-f]{6}$/i.test(p.bg || '') ? p.bg : '#fff' } : null,
        meal: f.meal || null,
        // ［ランチ］［夜ご飯］を選んでいるときのカードの文字：選んだ時間帯を太く、もう一方と定休日は下に小さく
        subMeal: function (mode) {
          var m = f.meal || {}, mine = m[mode], otherKey = mode === 'lunch' ? 'dinner' : 'lunch', other = m[otherKey];
          var thru = mine && other && mine === other;
          return '<p class="rc-sub">' + (gl(f) ? '<span class="rc-tag">' + esc(GENRE_SHORT[f.genre] || gl(f)) + '</span>' : '') +
            '<span class="rc-meal">' + icon(mode === 'lunch' ? 'sun' : 'moon') + '<span>' +
              (mine ? '<span class="rc-mon"><b class="rc-mb is-' + mode + '">' + esc(MEAL_TEXT[mode]) + '</b>' + esc(T(mine)) + (thru ? '<small>' + T('（{x}）', { x: esc(MEAL_TEXT.thru) }) + '</small>' : '') + '</span>'
                : '<span class="rc-mon">' + esc(MEAL_TEXT.unknown) + '</span>') +
              (other && !thru ? '<span class="rc-mo">' + esc(MEAL_TEXT[otherKey + 'Short']) + ' ' + esc(T(other)) + '</span>' : '') +
              (f.holiday ? '<span class="rc-mo">' + esc(MEAL_TEXT.holiday) + esc(clip(T(f.holiday), 14)) + '</span>' : '') +
            '</span></span></p>';
        },
        href: 'eat.html#/eat/' + f.id, mapSub: [gl(f), f.hours ? clip(T(f.hours), 30) : ''].filter(Boolean).join(SEP),
        hay: norm([f.name, tx(f.name), f.fullAddr, f.addrNote, f.tel, gl(f), f.island, EAT_TAB[f.area], SHORT[f.area], f.price, tx(f.price), f.kw, T('お店 飲食店 食事'),
          tags(['eat', 'g' + f.genre, f.meal && f.meal.lunch && 'lunch', f.meal && f.meal.dinner && 'dinner'].concat(hourTags(f.hours)))].join(' '))
      };
    });
    if (FAV) FAV.register('eat', function (id) {
      var f = E.facilities.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: [G[f.genre] ? G[f.genre].label : '', TAB_JA[f.area]].filter(Boolean).join('・'), img: p ? p.src : '', fit: !!(p && p.fit === 'contain'), href: 'eat.html#/eat/' + f.id };
    });
    return items;
  }

  // 観光の［種類］：観光スポット8種・体験5種（自然体験は s.acts で 海あそび・カヌー・夜の生き物ガイド に振り分け）
  var KANKO_KINDS = [
    { key: 'sea', grp: 'spot', label: T('海・ビーチ'), ic: 'waves', cats: ['beach'] },
    { key: 'view', grp: 'spot', label: T('絶景・展望台・岬'), ic: 'mountain', cats: ['viewpoint', 'cape'] },
    { key: 'green', grp: 'spot', label: T('森・滝'), ic: 'trees', cats: ['forest', 'waterfall'] },
    { key: 'history', grp: 'spot', label: T('歴史・史跡'), ic: 'scroll', cats: ['history'] },
    { key: 'museum', grp: 'spot', label: T('博物館・美術館'), ic: 'landmark', cats: ['museum'] },
    { key: 'village', grp: 'spot', label: T('集落・並木'), ic: 'houses', cats: ['village'] },
    { key: 'park', grp: 'spot', label: T('公園'), ic: 'palm', cats: ['park'] },
    { key: 'local', grp: 'spot', label: T('特産品・工場'), ic: 'store', cats: ['factory'] },
    { key: 'marine', grp: 'act', label: T('ダイビング・シュノーケル・海あそび'), ic: 'fish2', acts: 'marine' },
    { key: 'canoe', grp: 'act', label: T('カヌー・マングローブ'), ic: 'boat', acts: 'canoe' },
    { key: 'night', grp: 'act', label: T('森・夜の生き物ガイド'), ic: 'moon', acts: 'night' },
    { key: 'dye', grp: 'act', label: T('染め・織り'), ic: 'drop', cats: ['dye'] },
    { key: 'retreat', grp: 'act', label: T('リトリート'), ic: 'lotus', cats: ['retreat'] }
  ];
  var KANKO_KIND_TEXT = { title: T('種類'), all: T('すべての種類'), spot: T('観光スポット'), spotAll: T('観光スポットすべて'), act: T('体験'), actAll: T('体験すべて') };
  function kankoKinds(s) {
    return KANKO_KINDS.filter(function (k) {
      return k.cats ? k.cats.indexOf(s.cat) >= 0 : (s.acts || []).indexOf(k.acts) >= 0;
    }).map(function (k) { return k.key; });
  }
  function kankoIsAct(s) { return s.cat === 'dye' || s.cat === 'retreat' || s.cat === 'nature'; }
  function kankoTags(s) { return tags(['kanko', 'c' + s.cat, kankoIsAct(s) && 'act'].concat((s.acts || []).map(function (a) { return 'a' + a; }))); }
  // 観光の種類の名前（日本語のまま。表示するときに T() で訳す）。自然体験は中身（いちばん初めの体験）で出す
  var NATURE_LABEL = { marine: 'ダイビング・シュノーケル・海あそび', canoe: 'カヌー・マングローブ', night: '森・夜の生き物ガイド' };
  function kankoCatLabel(s) {
    if (s.cat === 'nature' && s.acts && NATURE_LABEL[s.acts[0]]) return NATURE_LABEL[s.acts[0]];
    var c = (window.KANKO_DATA && window.KANKO_DATA.cats[s.cat]) || { label: '' };
    return c.label;
  }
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
    function typeLabel(s) { return isAct(s) ? T('体験') : T('観光スポット'); }
    var items = K.spots.map(function (s, i) {
      var p = okPhoto(P[s.id]), c = { label: kankoCatLabel(s) }, c0 = K.cats[s.cat] || { label: '' };
      var info = s.fee && s.fee.length <= 14 ? T(s.fee) : s.hours ? clip(T(s.hours), 26) : s.fee ? clip(T(s.fee), 26) : '';
      return {
        cat: 'kanko', id: s.id, name: T(s.name), nameJa: I18N.orig(s.name), area: s.area, lat: s.lat, lng: s.lng, ord: i, act: isAct(s), kinds: kankoKinds(s),
        block: s.geoLevel ? s.geoLevel !== 'village' : !s.addrNote, addrQ: s.name + ' ' + (s.addr || s.place || ''), tel: s.tel, telWho: telWho(s),
        place: s.area === 'rito' ? T('加計呂麻島') : SHORT[s.area], ph: s.area === 'rito' ? T('加計呂麻') : SHORT[s.area],
        sub: '<p class="rc-sub"><span class="rc-tag' + (isAct(s) ? ' is-act' : '') + '">' + esc(T(c.label)) + '</span>' +
          (isAct(s) && s.reserve ? '<span class="rc-note">' + T('要予約') + '</span>' : '') +
          (info ? '<span class="rc-hours">' + icon(s.fee && s.fee.length <= 14 ? 'yen' : 'clock') + '<span>' + esc(info) + '</span></span>' : '') + '</p>',
        photo: p ? { src: p.src, credit: credit(p) } : null,
        href: 'kanko.html#/spot/' + s.id, mapSub: [T(c.label), T(s.place)].filter(Boolean).join(SEP),
        hay: norm([s.name, tx(s.name), s.kana, s.yomi, s.place, tx(s.place), s.addr, s.tel, T(c.label), T(c0.label), typeLabel(s), kankoKinds(s).map(kankoKindLabel).join(' '), KA[s.area] && T(KA[s.area].label), SHORT[s.area], s.kw, s.catch, tx(s.catch), s.memo, s.desc, tx(s.desc), s.tips, s.fee, tx(s.fee), (s.menus || []).map(function (m) { return m.name + ' ' + tx(m.name); }).join(' '), T('観光'), kankoTags(s)].join(' '))
      };
    });
    if (FAV) FAV.register('kanko', function (id) {
      var s = K.spots.filter(function (x) { return x.id === id; })[0], p = s && okPhoto(P[s.id]);
      return s && { name: s.name, sub: (isAct(s) ? '体験' : '観光スポット') + '・' + KA[s.area].label, img: p ? p.src : '', href: 'kanko.html#/spot/' + s.id };
    });
    return items;
  }

  // 酒蔵
  var SAKE_TAB = { naze: T('奄美市（名瀬）'), sumiyou: T('奄美市（住用）'), kasari: T('奄美市（笠利）'), tatsugo: T('龍郷町'), yamato: T('大和村'), uken: T('宇検村'), setouchi: T('瀬戸内町') };
  function buildSake() {
    var S = window.SAKE_DATA, P = window.SAKE_PHOTOS || {};
    function flagship(f) { return f.brands && f.brands.length ? f.brands[0] : ''; }
    var items = S.facilities.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'sake', id: f.id, name: T(f.name), nameJa: I18N.orig(f.name), area: f.area, lat: f.lat, lng: f.lng, ord: i,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: SHORT[f.area], ph: SHORT[f.area],
        sub: '<p class="rc-sub"><span class="rc-tag">' + esc(T(f.kind)) + '</span>' +
          (flagship(f) ? '<span class="rc-brand">' + T('代表銘柄：{b}{more}', { b: '<b>' + esc(T(flagship(f))) + '</b>', more: f.brands.length > 1 ? T('ほか') : '' }) + '</span>' : '') + '</p>' +
          '<p class="rc-sub"><span class="rc-hours">' + icon('clock') + '<span>' + T('見学：{t}', { t: esc(f.tour ? clip(T(f.tour.short), 24) : T('掲載なし')) }) + '</span></span></p>',
        photo: p ? { src: p.src, credit: credit(p), fit: p.fit === 'contain', bg: /^#[0-9a-f]{6}$/i.test(p.bg || '') ? p.bg : '#fff' } : null,
        href: 'sake.html#/sake/' + f.id, mapSub: [T(f.kind), flagship(f) ? T('代表銘柄：{b}{more}', { b: T(flagship(f)), more: '' }) : ''].filter(Boolean).join(SEP),
        hay: norm([f.name, tx(f.name), f.kana, f.fullAddr, f.addrNote, f.tel, f.kind, tx(f.kind), (f.brands || []).join(' '), (f.brands || []).map(tx).join(' '), SAKE_TAB[f.area], SHORT[f.area], f.kw, T('酒蔵 焼酎'), f.tour && f.tour.short, f.shop && (f.shop.text || f.shop.short || ''), tags(['sake'])].join(' '))
      };
    });
    if (FAV) FAV.register('sake', function (id) {
      var f = S.facilities.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      // ほかの島の蔵（id が x- で始まる）は、酒蔵のページ（sake.js）がデータを読んだあとに用意する
      if (!f) return window.AmamiCard && window.AmamiCard.isleFav ? window.AmamiCard.isleFav(id) : null;
      return { name: f.name, sub: (flagship(f) ? '代表銘柄：' + flagship(f) + '・' : '') + (f.area === 'setouchi' ? '瀬戸内町' : TAB_JA[f.area]), img: p ? p.src : '', fit: !!(p && p.fit === 'contain'), href: 'sake.html#/sake/' + f.id };
    });
    return items;
  }


  // レンタカー（言葉はここ。ほかの言語にするときはここを訳す）
  var CAR_TEXT = { car: T('レンタカー'), bike: T('バイク'), both: T('車・バイク'), pickup: T('空港送迎'), hoursUnknown: T('営業時間はお店へ'), holiday: T('定休：') };
  var CAR_TAB = { naze: T('奄美市（名瀬）'), sumiyou: T('奄美市（住用）'), kasari: T('奄美市（笠利）'), tatsugo: T('龍郷町'), yamato: T('大和村'), uken: T('宇検村'), setouchi: T('瀬戸内町（本島）'), rito: T('加計呂麻島') };
  function carKind(f) { return f.kind === 'bike' ? CAR_TEXT.bike : f.kind === 'car+bike' ? CAR_TEXT.both : CAR_TEXT.car; }
  function buildCar() {
    var C = window.CAR_DATA, P = window.CAR_PHOTOS || {};
    var items = C.shops.map(function (f, i) {
      var p = okPhoto(P[f.id]);
      return {
        cat: 'car', id: f.id, name: T(f.name), nameJa: I18N.orig(f.name), area: f.area, lat: f.lat, lng: f.lng, ord: i,
        block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: f.area === 'rito' ? T('加計呂麻島') : SHORT[f.area], ph: f.area === 'rito' ? T('加計呂麻') : SHORT[f.area],
        tg: { pickup: f.pickup === true },
        sub: '<p class="rc-sub"><span class="rc-tag">' + esc(carKind(f)) + '</span>' +
          (f.pickup === true ? '<span class="rc-note is-pick">' + icon('plane') + esc(CAR_TEXT.pickup) + '</span>' : '') + '</p>' +
          '<p class="rc-sub"><span class="rc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(T(f.hours), 30)) : esc(CAR_TEXT.hoursUnknown)) +
          (f.holiday ? '<span class="rc-hol">' + T('（{x}）', { x: esc(CAR_TEXT.holiday + clip(T(f.holiday), 12)) }) + '</span>' : '') + '</span></span></p>',
        photo: p ? { src: p.src, credit: credit(p) } : null,
        href: 'car.html#/car/' + f.id, mapSub: [carKind(f), f.pickup === true ? CAR_TEXT.pickup : '', f.hours ? clip(T(f.hours), 24) : ''].filter(Boolean).join(SEP),
        hay: norm([f.name, tx(f.name), f.company, tx(f.company), f.kana, f.fullAddr, f.addrNote, f.tel, carKind(f), f.pickup === true ? T('空港送迎 空港') : '', CAR_TAB[f.area], SHORT[f.area], f.kw, T('レンタカー 車 くるま 借りる'), f.note, tags(['car', f.pickup === true && 'pickup'])].join(' '))
      };
    });
    if (FAV) FAV.register('car', function (id) {
      var f = C.shops.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: (f.kind === 'bike' ? 'バイク' : f.kind === 'car+bike' ? '車・バイク' : 'レンタカー') + '・' + TAB_JA[f.area], img: p ? p.src : '', href: 'car.html#/car/' + f.id };
    });
    return items;
  }


  // 買い物（スーパー・お土産・市場など。言葉はここ。ほかの言語にするときはここを訳す）
  var SHOP_TEXT = { hoursUnknown: T('営業時間はお店へ'), holiday: T('定休：'), all: T('すべて') };
  var SHOP_KINDS = [
    { key: 'super', ja: 'スーパー', label: T('スーパー'), ic: 'cart', kw: T('スーパー 食料品 買い出し 日用品') },
    { key: 'souvenir', ja: 'お土産', label: T('お土産'), ic: 'gift', kw: T('お土産 おみやげ 土産 特産品') },
    { key: 'market', ja: '市場・直売所', label: T('市場・直売所'), ic: 'store', kw: T('市場 直売所 産直 道の駅 鮮魚 野菜 果物') },
    { key: 'food', ja: '総菜・おやつ', label: T('総菜・おやつ'), ic: 'cookie', kw: T('総菜 惣菜 お弁当 おやつ お菓子 鮮魚 魚屋 テイクアウト 持ち帰り') }
  ];
  var SHOP_KIND = {};
  SHOP_KINDS.forEach(function (k, i) { SHOP_KIND[k.key] = k; k.order = i; });
  var SHOP_TAB = { naze: T('奄美市（名瀬）'), sumiyou: T('奄美市（住用）'), kasari: T('奄美市（笠利）'), tatsugo: T('龍郷町'), yamato: T('大和村'), uken: T('宇検村'), setouchi: T('瀬戸内町（本島）'), rito: T('加計呂麻島') };
  function shopKind(f) { return (SHOP_KIND[f.kind] || SHOP_KINDS[0]).label; }
  function buildShop() {
    var D = window.SHOP_DATA, P = window.SHOP_PHOTOS || {};
    var items = D.shops.map(function (f, i) {
      var p = okPhoto(P[f.id]), k = SHOP_KIND[f.kind] || SHOP_KINDS[0];
      return {
        cat: 'shop', id: f.id, name: T(f.name), nameJa: I18N.orig(f.name), area: f.area, lat: f.lat, lng: f.lng, ord: i, gord: k.order,
        kind: f.kind, block: f.geoLevel === 'block', addrQ: f.name + ' ' + f.fullAddr, tel: f.tel,
        place: f.area === 'rito' ? T('加計呂麻島') : SHORT[f.area], ph: f.area === 'rito' ? T('加計呂麻') : SHORT[f.area],
        sub: '<p class="rc-sub"><span class="rc-tag">' + esc(k.label) + '</span>' + (f.items ? '<span class="rc-items">' + esc(clip(T(f.items), 22)) + '</span>' : '') + '</p>' +
          '<p class="rc-sub"><span class="rc-hours">' + icon('clock') + '<span>' + (f.hours ? esc(clip(T(f.hours), 30)) : esc(SHOP_TEXT.hoursUnknown)) +
          (f.holiday ? '<span class="rc-hol">' + T('（{x}）', { x: esc(SHOP_TEXT.holiday + clip(T(f.holiday), 12)) }) + '</span>' : '') + '</span></span></p>',
        photo: p ? { src: p.src, credit: credit(p) } : null,
        href: 'shop.html#/shop/' + f.id, mapSub: [k.label, f.hours ? clip(T(f.hours), 24) : ''].filter(Boolean).join(SEP),
        hay: norm([f.name, tx(f.name), f.company, tx(f.company), f.kana, f.fullAddr, f.addrNote, f.tel, k.label, k.kw, f.items, tx(f.items), SHOP_TAB[f.area], SHORT[f.area], f.kw, T('買い物 お店 ショッピング'), f.note, tags(['shop', 's' + f.kind])].join(' '))
      };
    });
    if (FAV) FAV.register('shop', function (id) {
      var f = D.shops.filter(function (x) { return x.id === id; })[0], p = f && okPhoto(P[f.id]);
      return f && { name: f.name, sub: (SHOP_KIND[f.kind] || SHOP_KINDS[0]).ja + '・' + TAB_JA[f.area], img: p ? p.src : '', href: 'shop.html#/shop/' + f.id };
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
    return nearest(items, f, n).map(function (x) { return card(x.it, T('ここから{d}', { d: fmtKmShort(x.d) })); }).join('');
  }

  /* ---------- お店・宿・施設のInstagram・Facebook（公式の埋め込み） ---------- */
  // 写真がなく、Instagram・Facebookのページがわかっているところは、Instagram・Facebook公式の「埋め込み」でそのページを出す。
  // 写真はInstagram・Facebookに置いたままで、このサイトには写さない。読み込むのは詳細ページを開いたときだけ
  var SNS_TEXT = {
    // 英語などでは「そのお店の」「その宿の」のように、1つのところを指す言い方にする（場所|日本語 の訳を先に使う）
    who: { eat: TC('sns-eat', 'お店'), stay: TC('sns', '宿'), kanko: TC('sns', '施設'), shop: TC('sns-shop', 'お店'), car: TC('sns-shop', 'お店') },
    igCap: function (w) { return T('写真がまだ無いため、{w}のInstagramを表示しています（Instagramの埋め込み機能）', { w: w }); },
    fbCap: function (w) { return T('写真がまだ無いため、{w}のFacebookページを表示しています（Facebookの埋め込み機能）', { w: w }); },
    igLink: function (w, h) { return T('{w}のInstagram（@{h}）を見る', { w: w, h: h }); },
    fbLink: function (w) { return T('{w}のFacebookを見る', { w: w }); },
    fbTitle: function (n) { return T('{n}のFacebookページ', { n: T(n) }); },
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
    card: card, telWho: telWho, telNo: telNo, TEL_TEXT: TEL_TEXT, routeUrl: routeUrl, placeUrl: placeUrl, addrBtns: addrBtns, addrHtml: addrHtml, ADDR_TEXT: ADDR_TEXT, telHref: telHref, telDigits: telDigits, nearest: nearest, nearCards: nearCards,
    build: { eat: buildEat, kanko: buildKanko, sake: buildSake, car: buildCar, shop: buildShop },
    SHOP_TEXT: SHOP_TEXT, SHOP_KINDS: SHOP_KINDS, SHOP_KIND: SHOP_KIND, SHOP_TAB: SHOP_TAB, shopKind: shopKind,
    CAR_TEXT: CAR_TEXT, CAR_TAB: CAR_TAB, carKind: carKind,
    MEAL_TEXT: MEAL_TEXT,
    SNS_TEXT: SNS_TEXT, snsOf: snsOf, showSns: showSns, snsExtra: snsExtra, snsFact: snsFact, snsInfo: snsInfo,
    GENRE_SHORT: GENRE_SHORT, SHORT: SHORT,
    KANKO_KINDS: KANKO_KINDS, KANKO_KIND_TEXT: KANKO_KIND_TEXT, kankoKinds: kankoKinds, kankoKindMatch: kankoKindMatch, kankoKindLabel: kankoKindLabel, kankoCatLabel: kankoCatLabel, kankoTags: kankoTags, tags: tags
  };
})();
