/* さがす画面・観光マップのキーワード検索：ふだん使う言葉（日本語・英語）で引けるようにする言いかえ辞書
   - 1つの行が1つのまとまり。w のどれかの言葉を入れると、t の札（§で始まる。データの種類・ジャンル・設備から付ける）か、
     a の言葉か、入れた言葉そのもののどれかを持つ施設が当たる。a には、データの中に書かれている言い方を入れる。
   - c は、その言葉で探す人がいちばん見たいタブ（泊まる stay／食べる eat／観光 kanko／酒蔵 sake／レンタカー car／買い物 shop）。
     さがす画面では、このタブに当たりがあれば自動でそのタブに移る。null は移らない。
   - ひらがなとカタカナ、全角と半角、大文字と小文字は同じとみなす（「らーめん」＝「ラーメン」）。
   - 言葉を足すときは、同じまとまりの w に足す。新しい札を足すときは cards.js / app.js の hay（検索用の文字）にも付ける */
(function () {
  var G = [
    /* ---------- 観光 ---------- */
    { c: 'kanko', t: ['§cbeach'], a: ['海水浴場', '砂浜', 'ビーチ', '海岸', '海浜'], w: ['ビーチ', '浜辺', '海辺', '砂浜', '白い砂浜', '海水浴', '海水浴場', '泳ぐ', '泳げる', '海で泳ぐ', '海岸', 'beach', 'beaches', 'swim', 'swimming', 'sand'] },
    { c: 'kanko', t: ['§amarine'], a: ['ダイビング', 'シュノーケル', 'スノーケル', 'スノーケリング', 'シュノーケリング', 'サップ', 'パドルボード', 'グラスボート', '半潜水', 'ウミガメ', 'マリンスポーツ', 'snorkel', 'diving'],
      w: ['シュノーケリング', 'シュノーケル', 'スノーケリング', 'スノーケル', 'ダイビング', '体験ダイビング', 'スキューバ', 'スキューバダイビング', 'スクーバ', 'ファンダイビング', 'ライセンス',
        '海あそび', '海遊び', 'マリンスポーツ', 'マリンアクティビティ', 'マリン', 'SUP', 'サップ', 'パドルボード', 'グラスボート', 'ウミガメ', '海亀', 'カメ', '熱帯魚', 'サンゴ', '珊瑚', 'サンゴ礁',
        'snorkel', 'snorkeling', 'snorkelling', 'diving', 'dive', 'scuba', 'turtle', 'turtles', 'coral', 'marine', 'paddleboard'] },
    { c: 'kanko', t: ['§acanoe'], a: ['マングローブ', 'カヌー', 'カヤック', 'canoe', 'kayak', 'mangrove'], w: ['カヌー', 'カヤック', 'シーカヤック', 'マングローブ', 'マングローブカヌー', '川下り', 'リバーツアー', 'canoe', 'kayak', 'kayaking', 'mangrove', 'mangroves'] },
    { c: 'kanko', t: ['§anight'], a: ['ナイトツアー', 'ナイトウォッチング', 'クロウサギ', 'エコツアー', 'ガイドツアー', '野鳥', 'バードウォッチング', 'night tour', 'wildlife'], w: ['ナイトツアー', 'ナイトウォッチング', 'ナイトサファリ', '夜のツアー', '夜の森', '夜の生き物', '夜行性', 'クロウサギ', 'アマミノクロウサギ', '野生動物', '生き物', '生き物観察', '動物', '野鳥', 'バードウォッチング', 'エコツアー', 'ガイドツアー', '自然ガイド',
        'wildlife', 'nighttour', 'night', 'animals', 'animal', 'birdwatching', 'ecotour', 'rabbit'] },
    { c: 'kanko', t: ['§cviewpoint', '§ccape'], a: ['展望', '岬', '灯台', '夕日', '夕陽', '絶景', 'サンセット', 'viewpoint', 'observatory'], w: ['展望台', '展望', '絶景', '景色', '眺め', '見晴らし', 'ビュー', '夕日', '夕陽', 'サンセット', '朝日', '日の出', '岬', '灯台', '写真スポット', 'フォトスポット', '映え', 'インスタ映え', '星空', '星',
        'view', 'views', 'viewpoint', 'lookout', 'observatory', 'scenic', 'sunset', 'sunrise', 'cape', 'lighthouse', 'stars', 'photo'] },
    { c: 'kanko', t: ['§cwaterfall'], a: ['滝', 'waterfall'], w: ['滝', 'waterfall', 'waterfalls', 'falls'] },
    { c: 'kanko', t: ['§cforest', '§cwaterfall'], a: ['森', '林道', '原生林', 'トレッキング', 'ハイキング', '散策', '遊歩道', '世界自然遺産', '金作原', 'forest', 'hiking', 'trekking'], w: ['森', '森林', 'ジャングル', '原生林', 'ハイキング', 'トレッキング', '散策', '散歩', 'ウォーキング', '山', '登山', '自然', '世界遺産', '世界自然遺産', '金作原',
        'hiking', 'hike', 'trekking', 'trek', 'forest', 'jungle', 'nature', 'walk', 'walking', 'trail', 'mountain', 'worldheritage', 'heritage'] },
    { c: 'kanko', t: ['§chistory'], a: ['神社', '寺', '教会', '跡', '碑', 'shrine', 'temple', 'church', 'ruins', 'history'], w: ['歴史', '史跡', '遺跡', '旧跡', '城跡', '戦跡', '神社', 'お寺', '寺', '寺院', '教会', '記念碑', 'パワースポット', '文化', '伝統',
        'history', 'historic', 'historical', 'ruins', 'shrine', 'shrines', 'temple', 'temples', 'church', 'culture', 'traditional'] },
    { c: 'kanko', t: ['§cmuseum', '§cdye'], a: ['資料館', '記念館', '博物館', '美術館', 'ミュージアム', 'ギャラリー', 'museum', 'gallery'], w: ['博物館', '美術館', '資料館', '記念館', 'ミュージアム', 'アート', 'ギャラリー', '田中一村', '一村', '雨の日', '雨', '屋内', '室内',
        'museum', 'museums', 'art', 'gallery', 'indoor', 'rain', 'rainy'] },
    { c: 'kanko', t: ['§cpark', '§cbeach'], a: ['公園', '広場', 'park', 'playground'], w: ['公園', '広場', '遊具', '子ども', '子供', 'こども', 'キッズ', '子連れ', '家族', 'ファミリー', '芝生', 'ピクニック', 'park', 'parks', 'playground', 'kids', 'children', 'family', 'picnic'] },
    { c: 'kanko', t: ['§cvillage'], a: ['集落', '並木', '石垣', 'village'], w: ['集落', '並木', '町並み', '街並み', '石垣', 'サンゴ石垣', 'フクギ', 'ソテツ', '蘇鉄', 'village', 'villages', 'townscape'] },
    { c: 'kanko', t: ['§cdye'], a: ['染', '紬', '織', 'dye', 'weav'], w: ['泥染め', '泥染', '藍染め', '藍染', '染め', '染め物', '染物', '染色', '大島紬', '紬', '織物', '機織り', 'はた織り', '織り', 'ものづくり', '手作り', 'ワークショップ', 'クラフト', '工房',
        'dye', 'dyeing', 'mud', 'indigo', 'tsumugi', 'silk', 'weaving', 'workshop', 'craft', 'crafts'] },
    { c: 'kanko', t: ['§cretreat'], a: ['ヨガ', 'リトリート', '瞑想', 'yoga', 'retreat'], w: ['リトリート', 'ヨガ', '瞑想', 'マインドフルネス', '癒し', 'いやし', 'ウェルネス', 'yoga', 'retreat', 'meditation', 'wellness', 'healing'] },
    { c: 'kanko', t: ['§act'], a: ['体験', 'ツアー', 'experience', 'tour'], w: ['体験', 'アクティビティ', 'ツアー', '遊び', 'あそび', 'レジャー', 'ガイド', 'activity', 'activities', 'tour', 'tours', 'experience', 'experiences', 'leisure', 'guide'] },
    { c: 'kanko', t: ['§kanko'], a: [], w: ['観光', '観光地', '観光スポット', '名所', '見どころ', '見所', 'スポット', 'おすすめ', 'オススメ', '人気', 'sightseeing', 'spot', 'spots', 'attraction', 'attractions', 'things to do', 'thingstodo'] },
    { c: 'kanko', t: [], a: ['釣'], w: ['釣り', 'フィッシング', 'fishing'] },
    { c: 'kanko', t: [], a: ['クジラ', 'ホエール', '鯨'], w: ['ホエールウォッチング', 'クジラ', '鯨', 'whale', 'whales', 'whalewatching'] },
    { c: 'kanko', t: [], a: ['桜'], w: ['桜', '花見', 'お花見', 'さくら', 'cherryblossom', 'cherryblossoms', 'sakura'] },
    { c: 'kanko', t: [], a: ['島唄', '民謡', '八月踊り', '三味線', 'ライブ'], w: ['島唄', '民謡', '三味線', '八月踊り', 'ライブ', '音楽', 'music', 'folksong'] },

    /* ---------- 食べる ---------- */
    { c: 'eat', t: ['§eat'], a: [], w: ['食べる', '食事', 'ごはん', 'ご飯', '飯', 'メシ', 'グルメ', '食べ物', '料理', '飲食', '飲食店', 'レストラン', '外食', 'お腹すいた',
        'food', 'eat', 'eating', 'dining', 'meal', 'meals', 'gourmet', 'restaurant', 'restaurants'] },
    { c: 'eat', t: ['§gcafe'], a: ['カフェ', '喫茶', '珈琲', 'コーヒー', 'スイーツ', 'ケーキ', 'かき氷', 'アイス', 'ジェラート', 'パフェ', 'スムージー', 'ジュース', 'パンケーキ', 'クレープ', 'ソフトクリーム', 'タピオカ', '紅茶', 'デザート', 'cafe', 'coffee'],
      w: ['カフェ', '喫茶', '喫茶店', '珈琲', 'コーヒー', '紅茶', 'ティー', 'スイーツ', 'ケーキ', 'デザート', 'パフェ', 'かき氷', 'カキ氷', 'アイス', 'アイスクリーム', 'ジェラート', 'ソフトクリーム', 'クレープ', 'パンケーキ', 'スムージー', 'ジュース', 'タピオカ', 'おやつ', 'お茶', 'ひと休み', '休憩',
        'cafe', 'cafes', 'coffee', 'tea', 'sweets', 'cake', 'dessert', 'desserts', 'icecream', 'gelato', 'shavedice', 'smoothie', 'juice'] },
    { c: 'eat', t: ['§gbakery'], a: ['パン', 'ベーカリー', 'サンド', 'ベーグル', 'bakery', 'bread'], w: ['パン', 'パン屋', 'ベーカリー', 'サンドイッチ', 'ベーグル', 'bakery', 'bakeries', 'bread', 'sandwich', 'sandwiches', 'bagel'] },
    { c: 'eat', t: ['§gizakaya'], a: ['居酒屋', '酒場', 'スナック', 'ダイニング', '焼酎', 'ビール', '飲み放題', 'izakaya', 'pub'], w: ['居酒屋', '飲み屋', '飲み', '酒場', 'バー', 'パブ', 'スナック', '飲み放題', 'ビール', 'ハイボール', 'お酒', '酒', '飲む', '一杯', '二次会', '夜遊び',
        'bar', 'bars', 'pub', 'pubs', 'izakaya', 'beer', 'drink', 'drinks', 'drinking', 'nightlife', 'alcohol'] },
    { c: 'eat', t: ['§gkyodo'], a: ['鶏飯', '郷土', '島料理', '奄美料理', '黒豚', '島豚', '島唄', '油ぞうめん', '豚骨', '島野菜', 'keihan', 'local food'], w: ['郷土料理', '島料理', '奄美料理', '地元料理', '地元', 'ご当地', '名物', '郷土', '鶏飯', 'けいはん', '油ぞうめん', '油そうめん', 'そうめん', '豚骨', 'ワンフネ', '豚足', '島豚', '黒豚', 'アオサ', '島野菜',
        'localfood', 'local', 'specialty', 'keihan', 'amamifood'] },
    { c: 'eat', t: ['§gshokudo'], a: ['食堂', '定食', '和食', 'うどん', '丼', 'とんかつ', '天ぷら', 'set meal'], w: ['食堂', '定食', '食事処', '和食', '日本料理', 'そば', '蕎麦', 'うどん', '丼', 'どんぶり', 'とんかつ', '天ぷら', '天丼', 'カツ丼', '親子丼',
        'japanesefood', 'japanese', 'setmeal', 'teishoku', 'udon', 'soba', 'tempura'] },
    { c: 'eat', t: ['§grestaurant'], a: ['パスタ', 'ピザ', 'ステーキ', 'ハンバーグ', 'オムライス', 'イタリアン', 'フレンチ', '洋食', '創作', 'ビストロ', 'グリル', 'pasta', 'pizza', 'steak'], w: ['洋食', 'イタリアン', 'フレンチ', 'パスタ', 'ピザ', 'ステーキ', 'ハンバーグ', 'オムライス', 'グリル', 'ビストロ', '創作料理', '創作', 'バイキング', 'ビュッフェ', 'コース', 'おしゃれ', 'デート', '記念日',
        'italian', 'french', 'pasta', 'pizza', 'steak', 'hamburg', 'western', 'bistro', 'buffet', 'fusion'] },
    { c: 'eat', t: ['§gfast'], a: ['テイクアウト', '持ち帰り', '弁当', 'バーガー', 'おにぎり', 'キッチンカー', 'takeout', 'burger'], w: ['軽食', 'ファストフード', 'ハンバーガー', 'バーガー', 'テイクアウト', '持ち帰り', 'お持ち帰り', '弁当', 'お弁当', 'おにぎり', 'ホットドッグ', 'たこ焼き', 'キッチンカー', 'さっと',
        'fastfood', 'burger', 'burgers', 'hamburger', 'takeout', 'takeaway', 'bento', 'snack', 'foodtruck'] },
    { c: 'eat', t: [], a: ['ラーメン', '拉麺', '麺', 'ちゃんぽん', 'つけ麺', 'ramen', 'noodle'], w: ['ラーメン', '拉麺', 'ちゃんぽん', 'つけ麺', '麺', '麺類', 'ramen', 'noodle', 'noodles'] },
    { c: 'eat', t: [], a: ['寿司', '鮨', 'すし', 'sushi'], w: ['寿司', 'すし', '鮨', '回転寿司', 'sushi'] },
    { c: 'eat', t: [], a: ['焼肉', '焼き肉', 'バーベキュー', 'ＢＢＱ', 'ホルモン', '和牛', 'ステーキ', 'yakiniku', 'barbecue'], w: ['焼肉', '焼き肉', 'ホルモン', 'バーベキュー', 'bbq', '肉', '和牛', '牛', 'yakiniku', 'meat', 'beef', 'barbecue'] },
    { c: 'eat', t: [], a: ['海鮮', '魚', '刺身', '鮮魚', '海老', 'エビ', 'マグロ', '夜光貝', 'seafood', 'sashimi'], w: ['海鮮', '魚', '刺身', 'さしみ', '魚料理', '海老', 'エビ', '伊勢海老', 'マグロ', '鮪', '夜光貝', '貝', 'seafood', 'fish', 'sashimi', 'shrimp', 'tuna'] },
    { c: 'eat', t: [], a: ['中華', '餃子', '炒飯', 'チャーハン', '台湾'], w: ['中華', '中華料理', '餃子', 'ぎょうざ', '炒飯', 'チャーハン', '台湾', 'chinese', 'dumpling', 'dumplings', 'friedrice'] },
    { c: 'eat', t: [], a: ['カレー', 'エスニック', '韓国', 'タイ', 'インド', 'ベトナム', 'メキシカン', 'タコス', 'ガパオ'], w: ['カレー', 'エスニック', 'アジア料理', 'タイ料理', '韓国料理', 'インド料理', 'ベトナム料理', 'メキシコ料理', 'タコス', 'ガパオ', 'curry', 'ethnic', 'thai', 'korean', 'indian', 'mexican', 'tacos', 'asian'] },
    { c: 'eat', t: [], a: ['焼き鳥', '焼鳥', 'やきとり', 'チキン', '唐揚', 'からあげ', 'yakitori'], w: ['焼き鳥', '焼鳥', 'やきとり', '鶏', '鶏肉', 'チキン', '唐揚げ', 'からあげ', 'yakitori', 'chicken'] },
    { c: 'eat', t: [], a: ['お好み', '鉄板'], w: ['お好み焼き', '鉄板焼き', '鉄板', 'もんじゃ', 'okonomiyaki', 'teppanyaki'] },
    { c: 'eat', t: ['§lunch'], a: ['ランチ'], w: ['ランチ', '昼ごはん', '昼ご飯', '昼食', 'お昼', 'お昼ごはん', '昼', 'lunch'] },
    { c: 'eat', t: ['§dinner'], a: ['ディナー'], w: ['夜ご飯', '夜ごはん', '夕食', '夕飯', '晩ごはん', '晩ご飯', '晩御飯', 'ディナー', '夜', 'dinner', 'supper', 'evening'] },
    { c: 'eat', t: ['§morning', '§breakfast'], a: ['モーニング', '朝食', '朝ごはん'], w: ['朝ごはん', '朝ご飯', '朝食', 'モーニング', '朝', '早朝', 'breakfast', 'morning'] },
    { c: 'eat', t: ['§late'], a: ['深夜'], w: ['深夜', '夜遅く', '遅くまで', '夜中', '24時間', 'latenight', 'late', 'midnight'] },
    { c: 'eat', t: ['§vege'], a: ['ベジ', 'ヴィーガン', 'ビーガン', '野菜', 'オーガニック'], w: ['ベジタリアン', 'ヴィーガン', 'ビーガン', 'ベジ', '野菜', 'オーガニック', 'ヘルシー', 'vegetarian', 'vegan', 'organic', 'healthy', 'vegetables'] },

    /* ---------- 泊まる ---------- */
    { c: 'stay', t: ['§stay'], a: [], w: ['宿', '宿泊', '泊まる', '泊まり', '泊', '宿泊施設', 'お宿', '一泊', '1泊', 'stay', 'accommodation', 'accommodations', 'lodging', 'hotels', 'inn', 'inns', 'where to stay'] },
    { c: 'stay', t: ['§thotel'], a: ['ホテル', 'リゾート'], w: ['ホテル', 'リゾート', 'リゾートホテル', 'ビジネスホテル', 'hotel', 'resort', 'resorts'] },
    { c: 'stay', t: ['§tryokan'], a: ['旅館'], w: ['旅館', '和室', '和風', 'ryokan'] },
    { c: 'stay', t: ['§tminshuku'], a: ['民宿'], w: ['民宿', 'minshuku'] },
    { c: 'stay', t: ['§tpension'], a: ['ペンション'], w: ['ペンション', 'pension'] },
    { c: 'stay', t: ['§tguesthouse'], a: ['ゲストハウス', 'ドミトリー', 'ホステル', '相部屋', 'guesthouse', 'hostel'], w: ['ゲストハウス', 'ゲスト', 'ホステル', 'ドミトリー', '相部屋', '安宿', 'バックパッカー', '一人旅', 'ひとり旅', 'guesthouse', 'guesthouses', 'hostel', 'hostels', 'dormitory', 'dorm', 'backpacker', 'backpackers', 'solo'] },
    { c: 'stay', t: ['§tvilla', '§thouse'], a: ['一棟', '貸切', 'ヴィラ', '古民家', '貸家', '貸別荘'], w: ['一棟貸し', '一棟', '一棟借り', '貸切', '貸し切り', '貸別荘', '別荘', 'ヴィラ', 'ビラ', '民泊', '古民家', '貸家', '一軒家', 'グループ', '大人数',
        'villa', 'villas', 'vacationrental', 'holidayhome', 'airbnb', 'wholehouse', 'house', 'group'] },
    { c: 'stay', t: ['§tlodge', '§tcamp'], a: ['コテージ', 'ロッジ', 'キャビン', 'バンガロー', 'ログハウス'], w: ['コテージ', 'ロッジ', 'キャビン', 'ログハウス', 'バンガロー', 'cottage', 'cottages', 'lodge', 'cabin', 'cabins', 'bungalow'] },
    { c: 'stay', t: ['§tcamp'], a: ['キャンプ', 'グランピング'], w: ['キャンプ', 'キャンプ場', 'グランピング', 'テント', 'オートキャンプ', 'アウトドア', 'camp', 'camping', 'campsite', 'glamping', 'tent', 'outdoor'] },
    { c: 'stay', t: ['§tcondo'], a: ['コンドミニアム', 'アパート', 'マンスリー', 'ウィークリー', '長期滞在', 'キッチン付'], w: ['コンドミニアム', 'アパート', 'マンション', 'マンスリー', 'ウィークリー', '長期滞在', '長期', 'ワーケーション', '移住', 'お試し移住', 'キッチン', 'キッチン付き', '自炊',
        'condominium', 'condo', 'apartment', 'apartments', 'longstay', 'monthly', 'weekly', 'kitchen', 'workation'] },
    { c: 'stay', t: ['§tsharehouse'], a: ['シェアハウス'], w: ['シェアハウス', 'sharehouse'] },
    { c: 'stay', t: ['§parking'], a: [], w: ['駐車場', '駐車', 'パーキング', '駐車場あり', '無料駐車場', 'parking', 'carpark'] },
    { c: 'stay', t: ['§wifi'], a: [], w: ['wifi', 'wi-fi', 'ワイファイ', 'ネット', 'インターネット', '無線lan', 'internet', 'wlan'] },
    { c: 'stay', t: ['§breakfast'], a: ['朝食付'], w: ['朝食付き', '朝食付', '朝食あり', '朝ごはん付き', 'breakfastincluded'] },
    { c: 'stay', t: [], a: ['温泉', '大浴場', '銭湯', 'サウナ', '露天', '風呂', 'onsen', 'sauna'], w: ['温泉', '大浴場', '銭湯', 'お風呂', '風呂', 'サウナ', '露天風呂', 'onsen', 'hotspring', 'hotsprings', 'bath', 'sauna', 'spa'] },
    { c: 'stay', t: [], a: ['オーシャン', 'ビーチ', 'シーサイド', '海が見', '海の見', '目の前', '海沿い', '海辺', 'ocean'], w: ['オーシャンビュー', '海が見える', '海の見える', '海沿い', '海の近く', 'シーサイド', 'ビーチフロント', 'oceanview', 'seaview', 'seaside', 'beachfront'] },
    { c: 'stay', t: [], a: ['ペット', '犬', 'わんこ'], w: ['ペット', 'ペット可', 'ペット連れ', '犬', 'わんこ', 'ワンちゃん', 'pet', 'pets', 'dog', 'dogs', 'petfriendly'] },
    { c: 'stay', t: [], a: ['ダイバー', 'ダイビング'], w: ['ダイバー', 'ダイバーズ', 'ダイバー民宿', 'divers', 'diver'] },
    { c: 'stay', t: ['§lux'], a: ['リゾート', 'ヴィラ'], w: ['高級', 'ラグジュアリー', '贅沢', 'ハイクラス', '記念日の宿', 'luxury', 'upscale'] },
    { c: null, t: ['§cheap'], a: [], w: ['安い', '格安', '安く', '激安', 'リーズナブル', 'お手頃', '手頃', 'コスパ', '節約', '学生', 'cheap', 'budget', 'affordable', 'inexpensive'] },

    /* ---------- 酒蔵 ---------- */
    { c: 'sake', t: ['§sake'], a: ['焼酎', '酒造'], w: ['酒蔵', '蔵', '蔵元', '焼酎', '黒糖焼酎', '酒造', '酒造所', '蔵見学', '工場見学', '見学', '試飲', '地酒', 'shochu', 'distillery', 'distilleries', 'brewery', 'tasting', 'factorytour'] },

    /* ---------- レンタカー ---------- */
    { c: 'car', t: ['§car'], a: [], w: ['レンタカー', 'レンタル', '車', 'くるま', '自動車', 'ドライブ', '借りる', '運転', 'rentacar', 'rentalcar', 'carrental', 'car', 'cars', 'drive', 'driving', 'rental'] },
    { c: 'car', t: ['§pickup'], a: ['送迎'], w: ['空港送迎', '送迎', '送り迎え', '無料送迎', 'pickup', 'shuttle'] },
    { c: 'car', t: [], a: ['バイク', '原付', 'スクーター', '自転車', 'サイクル'], w: ['バイク', 'レンタバイク', '原付', 'スクーター', '自転車', 'レンタサイクル', 'サイクリング', '電動自転車', 'bike', 'bikes', 'scooter', 'motorbike', 'bicycle', 'cycling', 'ebike'] },

    /* ---------- 買い物 ---------- */
    { c: 'shop', t: ['§shop'], a: [], w: ['買い物', 'ショッピング', '買う', 'お店', '店', 'shopping', 'shop', 'shops', 'store', 'stores', 'buy'] },
    { c: 'shop', t: ['§ssuper'], a: ['スーパー'], w: ['スーパー', 'スーパーマーケット', '食料品', '食品', '買い出し', '日用品', '生活用品', 'supermarket', 'supermarkets', 'grocery', 'groceries'] },
    { c: 'shop', t: [], a: ['コンビニ', 'ローソン', 'ファミリーマート', 'セブン'], w: ['コンビニ', 'コンビニエンスストア', 'ローソン', 'ファミマ', 'ファミリーマート', 'セブン', 'セブンイレブン', 'convenience', 'conveniencestore', 'konbini'] },
    { c: 'shop', t: ['§ssouvenir'], a: ['土産', 'みやげ', '特産', '黒糖'], w: ['お土産', 'おみやげ', '土産', 'みやげ', '特産品', '特産', '名産', '名産品', '黒糖', 'ギフト', 'プレゼント', '民芸品', '工芸品', '雑貨',
        'souvenir', 'souvenirs', 'gift', 'gifts', 'present', 'presents', 'localproducts', 'brownsugar'] },
    { c: 'shop', t: ['§smarket'], a: ['市場', '直売', '道の駅', '産直', '鮮魚'], w: ['市場', '直売所', '直売', '道の駅', '産直', '野菜', '果物', 'フルーツ', 'マンゴー', 'パッションフルーツ', 'たんかん', '鮮魚店', '魚屋', 'market', 'markets', 'farmersmarket', 'fruit', 'fruits', 'mango'] },
    { c: 'shop', t: ['§sfood'], a: ['総菜', '惣菜', '菓子', '餅'], w: ['総菜', '惣菜', 'おかず', 'お菓子', '菓子', '和菓子', '洋菓子', '餅', 'もち', 'deli', 'sweets', 'confectionery'] },
    { c: 'shop', t: [], a: ['ドラッグ', '薬', 'ホームセンター', 'ダイソー'], w: ['ドラッグストア', '薬局', '薬', 'ホームセンター', '100均', '百均', 'ダイソー', 'drugstore', 'pharmacy', 'medicine'] }
  ];

  // 文字をそろえる（全角/半角・大文字/小文字・ひらがな→カタカナ、空白・ハイフンを除く）
  function norm(s) {
    return String(s || '').normalize('NFKC').toLowerCase()
      .replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); })
      .replace(/[\s\-‐‑–—−]/g, '');
  }
  // 札は、ふつうの文字と混ざらないよう私用領域の文字で書く（英語の park が札の parking に当たらないように）
  function tag(k) {
    return '\uE000' + String(k).replace(/^§/, '').replace(/[a-z]/g, function (c) { return String.fromCharCode(0xE001 + c.charCodeAt(0) - 97); }) + '\uE000';
  }
  var INDEX = {}; // そろえた言葉 → まとまりの番号の並び
  G.forEach(function (g, i) {
    g.alt = [];
    g.t.forEach(function (x) { g.alt.push(tag(x)); });
    g.a.forEach(function (x) { var n = norm(x); if (n && g.alt.indexOf(n) < 0) g.alt.push(n); });
    g.w.forEach(function (x) { var n = norm(x); if (!n) return; (INDEX[n] = INDEX[n] || []).push(i); });
  });
  // 1つの言葉 → 当たりとみなす言葉の並び（入れた言葉そのもの＋言いかえ）
  function expand(term) {
    var n = norm(term); if (!n) return null;
    var out = [n];
    (INDEX[n] || []).forEach(function (i) { G[i].alt.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); }); });
    return out;
  }
  // 検索の文 → 言葉ごとの「当たりとみなす言葉の並び」（すべての言葉に当たる施設を出す）
  function terms(q) {
    return String(q || '').normalize('NFKC').split(/\s+/).map(expand).filter(Boolean);
  }
  function matches(hay, ts) {
    for (var i = 0; i < ts.length; i++) {
      var ok = false;
      for (var j = 0; j < ts[i].length; j++) if (hay.indexOf(ts[i][j]) !== -1) { ok = true; break; }
      if (!ok) return false;
    }
    return true;
  }
  // 並べるときの当たりの強さ：入れた言葉そのものか札に当たれば2、言いかえの言葉だけなら1（言葉ごとに足す）
  function score(hay, ts) {
    var sc = 0;
    for (var i = 0; i < ts.length; i++) {
      var best = 0;
      for (var j = 0; j < ts[i].length && best < 2; j++) if (hay.indexOf(ts[i][j]) !== -1) best = j === 0 || ts[i][j].charAt(0) === '\uE000' ? 2 : 1;
      sc += best;
    }
    return sc;
  }
  // その検索でいちばん見たいタブ（言いかえ辞書に載っている言葉のうち、最初のもの）
  function intent(q) {
    var ws = String(q || '').normalize('NFKC').split(/\s+/);
    for (var k = 0; k < ws.length; k++) {
      var list = INDEX[norm(ws[k])] || [];
      for (var i = 0; i < list.length; i++) if (G[list[i]].c) return G[list[i]].c;
    }
    return null;
  }
  window.AmamiSearch = { norm: norm, tag: tag, terms: terms, matches: matches, score: score, intent: intent, groups: G };
})();
