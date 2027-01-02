/* 住所のローマ字（日本語以外の画面で、住所の下に小さく出す）
   市町村と町域（大字）のローマ字は、日本郵便の「郵便番号データ（ローマ字）」（2026年11月9日更新。日本郵便は著作権を主張しない）から
   奄美群島の分だけを抜き出し、長い音（OO・OU・UU）を短く、「…町（ちょう）」を「-cho」にして読みやすくした。
   番地より細かい字（あざ）や建物の名前は、ローマ字にできないので出さない（その分は上の日本語の住所で分かる）。
   日本語以外のときだけ i18n.js が読む */
(function () {
  'use strict';
  var D = {"c":{"与論町":"Yoron-cho, Oshima-gun","伊仙町":"Isen-cho, Oshima-gun","和泊町":"Wadomari-cho, Oshima-gun","喜界町":"Kikai-cho, Oshima-gun","大和村":"Yamato-son, Oshima-gun","天城町":"Amagi-cho, Oshima-gun","奄美市":"Amami-shi","宇検村":"Uken-son, Oshima-gun","徳之島町":"Tokunoshima-cho, Oshima-gun","瀬戸内町":"Setouchi-cho, Oshima-gun","知名町":"China-cho, Oshima-gun","龍郷町":"Tatsugo-cho, Oshima-gun"},"t":{"与論町":{"古里":"Furusato","叶":"Kano","城":"Gusuku","朝戸":"Asato","東区":"Higashiku","立長":"Riccho","茶花":"Chabana","西区":"Nishiku","那間":"Nama"},"伊仙町":{"中山":"Nakayama","伊仙":"Isen","佐弁":"Saben","八重竿":"Yaezao","古里":"Furusato","喜念":"Kinen","小島":"Kojima","崎原":"Sakibaru","木之香":"Kinoko","検福":"Kenbuku","犬田布":"Inutabu","目手久":"Metegu","糸木名":"Itokina","阿三":"Asan","阿権":"Agon","面縄":"Omonawa","馬根":"Bane"},"和泊町":{"上手々知名":"Uetetechina","仁志":"Nishi","伊延":"Inobe","内城":"Uchijiro","出花":"Degi","古里":"Furusato","和":"Wa","和泊":"Wadomari","喜美留":"Kibiru","国頭":"Kunigami","大城":"Ojiro","後蘭":"Goran","手々知名":"Tedechina","根折":"Neori","永嶺":"Nagamine","瀬名":"Sena","玉城":"Tamajiro","畦布":"Azefu","皆川":"Minakawa","西原":"Nishibaru","谷山":"Taniyama"},"喜界町":{"上嘉鉄":"Kamikatetsu","中熊":"Nakaguma","中熊先内":"Nakaguma Sakinai","中里":"Nakasato","中間":"Nakama","伊実久":"Isaneku","伊砂":"Isago","佐手久":"Sadeku","先山":"Sakiyama","嘉鈍":"Kadon","坂嶺":"Sakamine","城久":"Gusuku","塩道":"Shiomichi","大朝戸":"Oasato","小野津":"Onotsu","山田":"Yamada","島中":"Shimanaka","川嶺":"Kawamine","志戸桶":"Shitooke","手久津久":"Tekuzuku","早町":"Somachi","池治":"Ikeji","浦原":"Urahara","湾":"Wan","滝川":"Takigawa","白水":"Shiramizu","羽里":"Hasato","花良治":"Keraji","花良治蒲生":"Keraji Gamo","荒木":"Araki","西目":"Nishime","赤連":"Akaren","長嶺":"Nagamine","阿伝":"Aden"},"大和村":{"今里":"Imazato","名音":"Naon","国直":"Kuninao","大和浜":"Yamatohama","大棚":"Odana","大金久":"Oganeku","志戸勘":"Shidokan","思勝":"Ongachi","戸円":"Toen","津名久":"Tsunagu","湯湾釜":"Yuwangama"},"天城町":{"与名間":"Yonama","兼久":"Kaneku","前野":"Maeno","大津川":"Otsukawa","天城":"Amagi","岡前":"Okazen","平土野":"Hetono","当部":"Tobe","松原":"Matsubara","浅間":"Asama","瀬滝":"Setaki","西阿木名":"Nishiagina"},"奄美市":{"住用町":"Sumiyo-cho","住用町和瀬":"Sumiyo-cho Wase","住用町城":"Sumiyo-cho Gusuku","住用町山間":"Sumiyo-cho Yanma","住用町川内":"Sumiyo-cho Kawauchi","住用町市":"Sumiyo-cho Ichi","住用町役勝":"Sumiyo-cho Yakugachi","住用町摺勝":"Sumiyo-cho Surigachi","住用町東仲間":"Sumiyo-cho Higashinakama","住用町石原":"Sumiyo-cho Ishihara","住用町神屋":"Sumiyo-cho Kamiya","住用町西仲間":"Sumiyo-cho Nishinakama","住用町見里":"Sumiyo-cho Mizato","名瀬":"Naze","名瀬久里町":"Naze Kusato-cho","名瀬井根町":"Naze Ine-cho","名瀬仲勝":"Naze Nakagachi","名瀬仲勝町":"Naze Nakagachi-cho","名瀬伊津部勝":"Naze Itsubugachi","名瀬伊津部町":"Naze Itsubu-cho","名瀬佐大熊町":"Naze Sadaikuma-cho","名瀬入舟町":"Naze Irifune-cho","名瀬古田町":"Naze Furuta-cho","名瀬名瀬勝":"Naze Nazegachi","名瀬和光町":"Naze Wako-cho","名瀬塩浜町":"Naze Shiohama-cho","名瀬大熊":"Naze Daikuma","名瀬大熊町":"Naze Daikuma-cho","名瀬安勝町":"Naze Angachi-cho","名瀬小俣町":"Naze Komata-cho","名瀬小宿":"Naze Koshuku","名瀬小浜町":"Naze Kohama-cho","名瀬小湊":"Naze Kominato","名瀬崎原":"Naze Sakibaru","名瀬平松町":"Naze Hiramatsu-cho","名瀬平田町":"Naze Hirata-cho","名瀬幸町":"Naze Saiwai-cho","名瀬春日町":"Naze Kasuga-cho","名瀬有屋":"Naze Ariya","名瀬有屋町":"Naze Ariya-cho","名瀬有良":"Naze Arira","名瀬朝仁":"Naze Asani","名瀬朝仁新町":"Naze Asanishinmachi","名瀬朝仁町":"Naze Asani-cho","名瀬朝戸":"Naze Asato","名瀬朝日町":"Naze Asahi-cho","名瀬末広町":"Naze Suehiro-cho","名瀬柳町":"Naze Yanagimachi","名瀬根瀬部":"Naze Nesebu","名瀬永田町":"Naze Nagata-cho","名瀬浜里町":"Naze Hamasato-cho","名瀬浦上":"Naze Uragami","名瀬浦上小又":"Naze Uragami Komata","名瀬浦上町":"Naze Uragami-cho","名瀬港町":"Naze Minatomachi","名瀬真名津町":"Naze Manazu-cho","名瀬矢之脇町":"Naze Yanowaki-cho","名瀬知名瀬":"Naze Chinase","名瀬石橋町":"Naze Ishibashi-cho","名瀬芦花部":"Naze Ashikebu","名瀬西仲勝":"Naze Nishinakagachi","名瀬金久町":"Naze Kaneku-cho","名瀬長浜町":"Naze Nagahama-cho","名瀬鳩浜町":"Naze Hatohama-cho","笠利町":"Kasari-cho","笠利町万屋":"Kasari-cho Manya","笠利町中金久":"Kasari-cho Nakaganeku","笠利町佐仁":"Kasari-cho Sani","笠利町和野":"Kasari-cho Wano","笠利町喜瀬":"Kasari-cho Kise","笠利町外金久":"Kasari-cho Sotoganeku","笠利町宇宿":"Kasari-cho Ushuku","笠利町屋仁":"Kasari-cho Yani","笠利町川上":"Kasari-cho Kawakami","笠利町平":"Kasari-cho Taira","笠利町手花部":"Kasari-cho Tekebu","笠利町用":"Kasari-cho Yo","笠利町用安":"Kasari-cho Yoan","笠利町笠利":"Kasari-cho Kasari","笠利町節田":"Kasari-cho Setta","笠利町辺留":"Kasari-cho Beru","笠利町里":"Kasari-cho Sato","笠利町須野":"Kasari-cho Suno"},"宇検村":{"久志":"Kushi","佐念":"Sanen","名柄":"Nagara","宇検":"Uken","屋鈍":"Yadon","平田":"Heda","湯湾":"Yuwan","生勝":"Ikegachi","田検":"Taken","石良":"Ishira","芦検":"Ashiken","部連":"Buren","阿室":"Amuro","須古":"Suko"},"徳之島町":{"下久志":"Shimokushi","亀徳":"Kametoku","亀津":"Kametsu","井之川":"Inokawa","南原":"Minamihara","尾母":"Omo","山":"San","徳和瀬":"Tokuwase","手々":"Tete","旭ケ丘":"Asahigaoka","母間":"Boma","白井":"Shirai","神之嶺":"Kaminomine","花徳":"Kedoku","諸田":"Shoda","轟木":"Todoroki","金見":"Kanami"},"瀬戸内町":{"三浦":"Miura","与路":"Yoro","久慈":"Kuji","久根津":"Kunetsu","伊子茂":"Ikomo","伊須":"Isu","俵":"Hyo","勝浦":"Kachiura","勝能":"Kachiyuki","古仁屋":"Koniya","古仁屋大湊":"Koniya Ominato","古仁屋宮前":"Koniya Miyamae","古仁屋春日":"Koniya Kasuga","古仁屋松江":"Koniya Matsue","古仁屋瀬久井":"Koniya Sekui","古仁屋瀬久井東":"Koniyasekuihigashi","古仁屋瀬久井西":"Koniyasekuinishi","古仁屋船津":"Koniya Funatsu","古仁屋高丘":"Koniya Takaoka","古志":"Koshi","嘉入":"Kanyu","嘉徳":"Katoku","嘉鉄":"Katetsu","実久":"Saneku","小名瀬":"Konase","手安":"Tean","押角":"Oshikaku","於斉":"Osai","木慈":"Kiji","武名":"Takena","池地":"Ikeji","油井":"Yui","清水":"Seisui","渡連":"Doren","瀬武":"Setake","瀬相":"Seso","生間":"Ikenma","知之浦":"Chinoura","秋徳":"Akitoku","管鈍":"Kudadon","節子":"Sekko","篠川":"Shinokawa","網野子":"Aminoko","芝":"Shiba","花天":"Keten","花富":"Kedomi","薩川":"Satsukawa","蘇刈":"Sokaru","西古見":"Nishikomi","西阿室":"Nishiamuro","請阿室":"Ukeamuro","諸数":"Shokazu","諸鈍":"Shodon","野見山":"Nomiyama","阿多地":"Adachi","阿室釜":"Amurogama","阿木名":"Agina","阿鉄":"Atetsu","須子茂":"Sukomo"},"知名町":{"上城":"Kamishiro","上平川":"Kamihirakawa","下城":"Shimojiro","下平川":"Shimohirakawa","久志検":"Gushiken","住吉":"Sumiyoshi","余多":"Amata","大津勘":"Otsukan","屋子母":"Yakomo","屋者":"Yaja","徳時":"Tokudoki","新城":"Shinjo","正名":"Masana","瀬利覚":"Serikaku","田皆":"Tamina","知名":"China","竿津":"Saozu","芦清良":"Ashikiyora","赤嶺":"Akamine","黒貫":"Kuronuki"},"龍郷町":{"中勝":"Nakagachi","久場":"Kuba","円":"En","嘉渡":"Kado","大勝":"Ogachi","安木屋場":"Ankiyaba","屋入":"Yanyu","幾里":"Ikusato","戸口":"Toguchi","浦":"Ura","瀬留":"Sedome","玉里":"Tamazato","秋名":"Akina","芦徳":"Ashitoku","赤尾木":"Akaogi","龍郷":"Tatsugo"}}};
  var CJK = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff々〆ヶ]/;
  function half(s) { return s.replace(/[０-９Ａ-Ｚａ-ｚ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/[－‐―ー−]/g, '-').replace(/　/g, ' '); }
  function longest(map, s) {
    var best = '';
    for (var k in map) if (map.hasOwnProperty(k) && k.length > best.length && s.indexOf(k) === 0) best = k;
    return best;
  }
  // 番地：「580番地」「1番1号」「26-14」→ 580・1-1・26-14。字（あざ）・建物の名前など日本語の所は落とす
  function banchi(s) {
    s = half(s).replace(/(\d)\s*番地?\s*(?=\d)/g, '$1-').replace(/(\d)\s*号/g, '$1').replace(/番地|番/g, '');
    s = s.split(/[（(]/)[0];
    var parts = s.split(/[、,]/).map(function (p) {
      var m = /\d+(?:-\d+)*/.exec(p.replace(/\s+/g, ''));
      return m ? m[0] : '';
    }).filter(Boolean);
    return parts.join(', ');
  }
  function roman(addr) {
    if (!addr) return '';
    var s = half(String(addr)).trim();
    var cut = s.search(/\d\s+\S/);          // 番地のあとの空白から先（建物の名前・階）は使わない
    if (cut >= 0) s = s.slice(0, cut + 1);
    s = s.replace(/\s+/g, '').replace(/^鹿児島県/, '').replace(/^大島郡/, '').replace(/大字|字/g, '');
    var city = longest(D.c, s), rest = city ? s.slice(city.length) : s;
    var T = city ? D.t[city] || {} : null, town = '';
    if (T) town = longest(T, rest);
    if (!town) {                                  // 市町村が書いていない住所（例「笠利町和野374-4」）
      for (var c in D.t) if (D.t.hasOwnProperty(c)) { var k = longest(D.t[c], rest); if (k.length > town.length) { town = k; T = D.t[c]; city = c; } }
    }
    if (!city) return '';
    var left = town ? rest.slice(town.length) : rest;
    var b = banchi(left);
    var out = [(b ? b + ' ' : '') + (town ? T[town] : '')].filter(function (x) { return x.trim(); });
    out.push(D.c[city], 'Kagoshima');
    return out.join(', ').replace(/^\s+/, '');
  }
  window.ADDR_RM = roman;
})();
