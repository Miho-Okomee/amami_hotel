/* 奄美大島 飲食店データ（2026年12月20日調査）
   出典：お店の公式サイト・公式SNS／食べログ／ホットペッパーグルメ／奄美せとうち観光協会／まるごと大和村／鹿児島県「かごしま食の健康応援店」「和牛日本一鹿児島応援店」／かごしまの旅／九州の道の駅
   meal：ランチ（lunch）・夜ご飯（dinner）に営業している時間。片方だけのお店は片方だけ、同じ時間なら昼から夜まで通し。meal がないお店は営業時間が分からないお店
   名瀬の居酒屋（naze-46〜）：2026年12月に追加。候補は鹿児島県「飲食店第三者認証」の認証店一覧（2023年5月時点）と飲食店の掲載サイトから集め、2025〜2026年に営業している様子を2か所以上で確かめたお店だけを載せる（店名・住所・電話・営業時間などの事実のみ。文章・写真は使わない）
   名瀬の居酒屋（naze-74〜）：2026年12月に追加。食べログの奄美市の居酒屋一覧（名瀬120件）のうち、まだ載っていなかったお店。各店のページで閉店・移転・休業の印がないことを確かめ、店名・住所・電話・営業時間・定休日の事実だけを載せる（src: tabelog。文章・写真は使わない）
   全エリアの洗い直し（naze-155〜・kasari-13〜・sumiyou-5〜・tatsugo-13〜・yamato-10・uken-2〜・setouchi-18〜・rito-13〜）：2026年12月に追加。食べログの奄美市・龍郷町・大和村・宇検村・瀬戸内町の全ジャンルの一覧（奄美市577件など）を1ページずつ見て、まだ載っていなかったお店を各店のページで確認。閉店・移転・休業の印があるお店、情報が少なく営業しているか分からないお店（電話番号がない、営業時間も日付つきの口コミもない、前の店の古い掲載らしい など）は載せない（店名・住所・電話・営業時間・定休日の事実のみ。文章・写真は使わない）
   hoursSrc：営業時間をあとから調べたお店の出典（2026年12月に、お店・ホテル・チェーンの公式サイトや県のページなどで確認）
   lat/lng は国土地理院の住所検索APIで住所から割り出した目安。geoLevel: block=番地付近 / village=集落の中心あたり / town=町の中心あたり */
window.EAT_DATA = {
 "surveyDate": "2026年12月20日",
 "areas": [
  {
   "key": "naze",
   "label": "奄美市（名瀬）",
   "desc": "屋仁川（やんご）通りを中心に、居酒屋や郷土料理の店が集まる島いちばんの繁華街。"
  },
  {
   "key": "sumiyou",
   "label": "奄美市（住用）",
   "desc": "マングローブ原生林の玄関口。道の駅の三太郎の里などで食事ができます。"
  },
  {
   "key": "kasari",
   "label": "奄美市（笠利）",
   "desc": "奄美空港のある北部。海の見えるカフェや鶏飯の店があります。"
  },
  {
   "key": "tatsugo",
   "label": "龍郷町",
   "desc": "鶏飯の店や、海沿いのカフェ・レストランが点在するエリア。"
  },
  {
   "key": "yamato",
   "label": "大和村",
   "desc": "国直海岸や大和浜など、海辺のカフェ・食堂がある村。"
  },
  {
   "key": "uken",
   "label": "宇検村",
   "desc": "焼内湾に面した静かな村。"
  },
  {
   "key": "setouchi",
   "label": "瀬戸内町（大島本島）",
   "desc": "古仁屋の町なかに食堂・居酒屋・カフェが集まる南部エリア。"
  },
  {
   "key": "rito",
   "label": "瀬戸内町（加計呂麻島）",
   "desc": "古仁屋からフェリーで渡る加計呂麻島の、集落の小さなカフェや食事処。予約制や季節営業の店もあります。"
  }
 ],
 "genres": [
  {
   "key": "kyodo",
   "label": "郷土料理"
  },
  {
   "key": "shokudo",
   "label": "食事処・定食"
  },
  {
   "key": "restaurant",
   "label": "レストラン"
  },
  {
   "key": "izakaya",
   "label": "居酒屋"
  },
  {
   "key": "cafe",
   "label": "カフェ・スイーツ"
  },
  {
   "key": "bakery",
   "label": "パン"
  },
  {
   "key": "fast",
   "label": "ファミレス・軽食"
  }
 ],
 "sources": {
  "sw": {
   "name": "奄美せとうち観光協会",
   "url": "https://www.setouchi-welcome.com/eat"
  },
  "ym": {
   "name": "まるごと大和村",
   "url": "https://amami.org/sightseeing-restaurant"
  },
  "ouen": {
   "name": "鹿児島県「かごしま食の健康応援店」大島地区",
   "url": "https://www.pref.kagoshima.jp/ae06/kenko-fukushi/kenko-iryo/kenko/eiyo/ouenten/ooshima.html"
  },
  "wagyu": {
   "name": "鹿児島県「和牛日本一鹿児島応援店」大島地域",
   "url": "https://www.pref.kagoshima.jp/ag07/wagyu-o.html"
  },
  "kk": {
   "name": "鹿児島県観光サイト かごしまの旅",
   "url": "https://www.kagoshima-kankou.com/guide"
  },
  "michi": {
   "name": "九州の道の駅（国土交通省 九州地方整備局）",
   "url": "https://www.qsr.mlit.go.jp/n-michi/"
  },
  "ninsho": {
   "name": "鹿児島県「飲食店第三者認証」認証店一覧（2023年5月時点）＋2026年12月の営業確認",
   "url": "https://www.pref.kagoshima.jp/ae06/inshokutendaisanshaninshou.html"
  },
  "web": {
   "name": "飲食店の掲載サイト（2026年12月に営業を確認）",
   "url": null
  },
  "tabelog": {
   "name": "食べログ（奄美市・龍郷町・大和村・宇検村・瀬戸内町のお店の一覧と各店のページ。2026年12月に確認）",
   "url": "https://tabelog.com/en/kagoshima/A4605/A460502/rstLst/"
  },
  "hotpepper": {
   "name": "ホットペッパーグルメ",
   "url": "https://www.hotpepper.jp/"
  },
  "own": {
   "name": "お店の公式サイト・公式SNS"
  },
  "pubassoc": {
   "name": "鹿児島県社交飲食業生活衛生同業組合",
   "url": "https://www.kagoshima-pub.or.jp/"
  }
 },
 "facilities": [
  {
   "id": "naze-1",
   "area": "naze",
   "num": 1,
   "name": "創作料理ルーツ名瀬店ー奄美食材×琉球猪ー",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町2-1 1階",
   "fullAddr": "鹿児島県奄美市名瀬入舟町2-1 1階",
   "addrNote": null,
   "tel": "090-4274-2894",
   "hours": "月・水・木・日 17:00〜23:00／金・土 17:00〜翌0:00",
   "holiday": "火曜",
   "meal": {
    "dinner": "17:00〜23:00（金・土は翌0:00まで）"
   },
   "price": null,
   "kw": "魚",
   "url": "https://www.instagram.com/roots_naze/",
   "linkType": "instagram",
   "src": [
    "hotpepper"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ004723519/",
   "asOf": "2026年12月",
   "lat": 28.381483,
   "lng": 129.49379,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "ホットペッパーグルメ",
    "url": "https://www.hotpepper.jp/strJ004723519/"
   }
  },
  {
   "id": "naze-2",
   "area": "naze",
   "num": 2,
   "name": "奄美Diningはるかぜ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-8 益島ビル1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-8 益島ビル1F",
   "addrNote": null,
   "tel": "090-8737-4567",
   "hours": "18:00~24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": "郷土料理 島唄",
   "url": "https://www.instagram.com/amami_dining_harukaze_41/",
   "linkType": "instagram",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46019407/",
   "asOf": null,
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-3",
   "area": "naze",
   "num": 3,
   "name": "吞みんちゅ水産",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町9-2",
   "fullAddr": "鹿児島県奄美市名瀬金久町9-2",
   "addrNote": null,
   "tel": "0997-69-3467",
   "hours": "15:00~22:30(ラストオーダー:料理21:30、ドリンク22:00)",
   "holiday": "不定休",
   "meal": {
    "dinner": "15:00〜22:30"
   },
   "price": null,
   "kw": "魚",
   "url": "https://nominchusuisan.owst.jp/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://nominchusuisan.owst.jp/",
   "asOf": null,
   "lat": 28.379324,
   "lng": 129.492218,
   "geoLevel": "block"
  },
  {
   "id": "naze-4",
   "area": "naze",
   "num": 4,
   "name": "居酒屋呑みんちゅ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町5-1",
   "fullAddr": "鹿児島県奄美市名瀬入舟町5-1",
   "addrNote": null,
   "tel": "0997-69-3192",
   "hours": "15:00~23:00",
   "holiday": "なし",
   "meal": {
    "dinner": "15:00〜23:00"
   },
   "price": null,
   "kw": "黒糖焼酎 焼酎 魚 黒糖",
   "url": "https://www.hotpepper.jp/strJ001295333/",
   "linkType": "hotpepper",
   "src": [
    "hotpepper"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ001295333/",
   "asOf": null,
   "lat": 28.382769,
   "lng": 129.49295,
   "geoLevel": "block"
  },
  {
   "id": "naze-5",
   "area": "naze",
   "num": 5,
   "name": "めしや脇田丸 伊津部店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬伊津部町7-15",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町7-15",
   "addrNote": null,
   "tel": "0997-54-2608",
   "hours": "11:00~21:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012656/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012656/",
   "asOf": null,
   "lat": 28.378824,
   "lng": 129.498184,
   "geoLevel": "block"
  },
  {
   "id": "naze-6",
   "area": "naze",
   "num": 6,
   "name": "SAND EAT ME AMAMI",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬幸町20−6",
   "fullAddr": "鹿児島県奄美市名瀬幸町20−6",
   "addrNote": null,
   "tel": "090-7608-7833",
   "hours": "月〜金 7:30〜16:00／土 9:00〜14:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "7:30〜16:00（土 9:00〜14:00）"
   },
   "price": null,
   "kw": null,
   "url": "https://www.instagram.com/sandeatme/",
   "linkType": "instagram",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017563/",
   "asOf": "2026年12月",
   "lat": 28.377682,
   "lng": 129.493408,
   "geoLevel": "block"
  },
  {
   "id": "naze-7",
   "area": "naze",
   "num": 7,
   "name": "CHEESECAKE NICO",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町1−15",
   "fullAddr": "鹿児島県奄美市名瀬末広町1−15",
   "addrNote": null,
   "tel": "070-9307-2125",
   "hours": "12:00~18:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "12:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://cheesecake-nico.com/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://cheesecake-nico.com/",
   "asOf": null,
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-8",
   "area": "naze",
   "num": 8,
   "name": "Cafe restaurant KOU",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町12−12",
   "fullAddr": "鹿児島県奄美市名瀬末広町12−12",
   "addrNote": null,
   "tel": null,
   "hours": "7:00〜17:00（ランチ 11:00〜14:00）",
   "holiday": "木曜",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018686/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018686/",
   "asOf": "2026年12月",
   "lat": 28.37812,
   "lng": 129.496277,
   "geoLevel": "block"
  },
  {
   "id": "naze-9",
   "area": "naze",
   "num": 9,
   "name": "きまま庵",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬末広町14−7",
   "fullAddr": "鹿児島県奄美市名瀬末広町14−7",
   "addrNote": null,
   "tel": "080-1741-5398",
   "hours": "11:30〜14:00、18:00〜19:30",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜19:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017332/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017332/",
   "asOf": "2026年12月",
   "lat": 28.377382,
   "lng": 129.49588,
   "geoLevel": "block"
  },
  {
   "id": "naze-10",
   "area": "naze",
   "num": 10,
   "name": "居酒屋 脇田丸",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-11-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-11-1",
   "addrNote": null,
   "tel": "0997-52-5008",
   "hours": "17:00~24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": "魚",
   "url": "https://www.hotpepper.jp/strJ000971530/",
   "linkType": "hotpepper",
   "src": [
    "hotpepper"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ000971530/",
   "asOf": "2026年12月",
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "ホットペッパーグルメ",
    "url": "https://www.hotpepper.jp/strJ000971530/"
   }
  },
  {
   "id": "naze-11",
   "area": "naze",
   "num": 11,
   "name": "奄美ビアホール",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町1-2",
   "fullAddr": "鹿児島県奄美市名瀬港町1-2",
   "addrNote": null,
   "tel": "0997-58-8100",
   "hours": "15:00〜22:00",
   "holiday": "水曜",
   "meal": {
    "dinner": "15:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://amamibrewpub.jp/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://amamibrewpub.jp/",
   "asOf": "2026年12月",
   "lat": 28.380859,
   "lng": 129.494232,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "https://amamibrewpub.jp/"
   }
  },
  {
   "id": "naze-12",
   "area": "naze",
   "num": 12,
   "name": "夢来夢来 むくむく",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬小浜町24-8",
   "fullAddr": "鹿児島県奄美市名瀬小浜町24-8",
   "addrNote": null,
   "tel": "0997-69-3005",
   "hours": "9:00~18:30",
   "holiday": "日曜・祝日",
   "meal": {
    "lunch": "9:00〜18:30"
   },
   "price": null,
   "kw": "パン 島料理 郷土料理 ケーキ 弁当",
   "url": "https://mukumuku.sankansya.com/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://mukumuku.sankansya.com/",
   "asOf": "2026年12月",
   "lat": 28.385834,
   "lng": 129.501495,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "https://mukumuku.sankansya.com/"
   }
  },
  {
   "id": "naze-13",
   "area": "naze",
   "num": 13,
   "name": "アンティカ奄美店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町5-26",
   "fullAddr": "鹿児島県奄美市名瀬港町5-26",
   "addrNote": null,
   "tel": "0997-69-3345",
   "hours": "10:30~19:00",
   "holiday": "無休",
   "meal": {
    "lunch": "10:30〜19:00"
   },
   "price": null,
   "kw": "ジェラート",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007733/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007733/",
   "asOf": null,
   "lat": 28.380295,
   "lng": 129.495026,
   "geoLevel": "block"
  },
  {
   "id": "naze-15",
   "area": "naze",
   "num": 15,
   "name": "吟亭",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬金久町6-2",
   "fullAddr": "鹿児島県奄美市名瀬金久町6-2",
   "addrNote": null,
   "tel": "0997-52-9646",
   "hours": "18:00~22:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": "島料理 黒糖焼酎 焼酎 島唄 黒糖",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002563/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002563/",
   "asOf": null,
   "lat": 28.380894,
   "lng": 129.491684,
   "geoLevel": "block"
  },
  {
   "id": "naze-16",
   "area": "naze",
   "num": 16,
   "name": "居酒屋むちゃかな",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町4-18",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-18",
   "addrNote": null,
   "tel": "0997-52-8505",
   "hours": "17:00~23:00",
   "holiday": "水曜日",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "刺身 島料理 黒糖焼酎 焼酎 夜光貝 黒糖",
   "url": "https://www.muchakana.com/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://www.muchakana.com/",
   "asOf": null,
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-17",
   "area": "naze",
   "num": 17,
   "name": "焼鳥屋・島料理てっちゃん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町3-5",
   "fullAddr": "鹿児島県奄美市名瀬港町3-5",
   "addrNote": null,
   "tel": "0997-53-1300(名瀬店)/0997-62-5178(龍郷店)",
   "hours": "15:00~22:30",
   "holiday": "月曜(龍郷店) 月,火曜(名瀬店)",
   "meal": {
    "dinner": "15:00〜22:30"
   },
   "price": null,
   "kw": "鶏飯 ラーメン 焼鳥 島料理 郷土料理 地鶏 丼 鶏飯 けいはん",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002383/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002383/",
   "asOf": null,
   "lat": 28.38031,
   "lng": 129.494476,
   "geoLevel": "block"
  },
  {
   "id": "naze-18",
   "area": "naze",
   "num": 18,
   "name": "奄美鶏飯と島料理の鳥しん",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬伊津部町12-6",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町12-6",
   "addrNote": null,
   "tel": "0997-53-6515",
   "hours": "11:00〜14:00、17:00〜21:00",
   "holiday": "水曜",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜21:00"
   },
   "price": null,
   "kw": "鶏飯 黒豚 島料理 郷土料理 黒糖焼酎 焼酎 黒糖 丼 鶏飯 けいはん",
   "url": "http://www.torishin.co.jp",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000136/",
   "asOf": "2026年12月",
   "lat": 28.37833,
   "lng": 129.497269,
   "geoLevel": "block"
  },
  {
   "id": "naze-19",
   "area": "naze",
   "num": 19,
   "name": "旬菜酒房 鯨石庵（奄美観光ホテル）",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町2-10",
   "fullAddr": "鹿児島県奄美市名瀬港町2-10",
   "addrNote": null,
   "tel": "0997-52-2221",
   "hours": "2026年4月からレストランの通常営業は終わり、完全予約制の宴会場になっています（再開は未定）",
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://www.amami-kanko-hotel.com/",
   "linkType": "hotel",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": null,
   "lat": 28.380938,
   "lng": 129.49469,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "奄美観光ホテル 公式サイトのお知らせ",
    "url": "https://www.amami-kanko-hotel.com/post/%E3%80%90%E5%96%B6%E6%A5%AD%E5%BD%A2%E6%85%8B%E5%A4%89%E6%9B%B4%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B%E3%80%91"
   }
  },
  {
   "id": "naze-20",
   "area": "naze",
   "num": 20,
   "name": "モスバーガー 奄美大島店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬朝日町3-1",
   "fullAddr": "鹿児島県奄美市名瀬朝日町3-1",
   "addrNote": null,
   "tel": "0997-53-0881",
   "hours": "9:00〜23:00（土・日・祝日は持ち帰りのみ）",
   "holiday": null,
   "meal": {
    "lunch": "9:00〜23:00",
    "dinner": "9:00〜23:00"
   },
   "hoursSrc": {
    "name": "モスバーガー 店舗情報",
    "url": "https://www.mos.jp/shop/detail/?shop_cd=04460"
   },
   "price": null,
   "kw": null,
   "url": "https://www.mos.jp/shop/detail/?shop_cd=04460",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.396706,
   "lng": 129.525833,
   "geoLevel": "block"
  },
  {
   "id": "naze-21",
   "area": "naze",
   "num": 21,
   "name": "郷土料理レストラン あさばな（ホテルビッグマリン奄美）",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬長浜町27-1",
   "fullAddr": "鹿児島県奄美市名瀬長浜町27-1",
   "addrNote": null,
   "tel": "0997-53-1321",
   "hours": "朝食 6:00〜9:30／夕食 17:00〜21:15（L.O.20:45）※ランチは休止中",
   "holiday": "年中無休",
   "meal": {
    "dinner": "17:00〜21:15"
   },
   "hoursSrc": {
    "name": "ホテル ビッグマリン奄美 お食事のページ",
    "url": "https://www.bigmarine.co.jp/meal"
   },
   "price": null,
   "kw": "郷土料理",
   "url": "https://www.bigmarine.co.jp/meal",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.396544,
   "lng": 129.495087,
   "geoLevel": "block"
  },
  {
   "id": "naze-22",
   "area": "naze",
   "num": 22,
   "name": "瀬里奈",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬末広町1-11",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-11",
   "addrNote": null,
   "tel": "0997-52-1034",
   "hours": "9:30〜20:00",
   "holiday": null,
   "meal": {
    "lunch": "9:30〜20:00",
    "dinner": "9:30〜20:00"
   },
   "hoursSrc": {
    "name": "奄美なぜまち商店街 店舗ページ",
    "url": "https://www.amami-nazemachi.com/shops/73/"
   },
   "price": null,
   "kw": "黒豚 定食 島野菜 ハンバーグ オムライス",
   "url": "https://amami-serina.com/",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-23",
   "area": "naze",
   "num": 23,
   "name": "ジョイフル 奄美長浜店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬長浜町14-8",
   "fullAddr": "鹿児島県奄美市名瀬長浜町14-8",
   "addrNote": null,
   "tel": "0997-57-7500",
   "hours": "11:00〜24:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜24:00",
    "dinner": "11:00〜24:00"
   },
   "hoursSrc": {
    "name": "ジョイフル 店舗情報",
    "url": "https://www.joyfull.co.jp/shop/386"
   },
   "price": null,
   "kw": "ハンバーグ",
   "url": "https://www.joyfull.co.jp/shop/386",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.394146,
   "lng": 129.494827,
   "geoLevel": "block"
  },
  {
   "id": "naze-24",
   "area": "naze",
   "num": 24,
   "name": "ジョイフル 奄美入舟店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬入舟町10-8",
   "fullAddr": "鹿児島県奄美市名瀬入舟町10-8",
   "addrNote": "2F",
   "tel": "0997-57-6699",
   "hours": "6:00〜22:00（6:00〜11:00はホテル宿泊者の朝食のみ。2026年11月からの当面の時間）",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜22:00",
    "dinner": "11:00〜22:00"
   },
   "hoursSrc": {
    "name": "ジョイフル 公式 店舗ページ",
    "url": "https://www.joyfull.co.jp/shop/389"
   },
   "price": null,
   "kw": "ハンバーグ",
   "url": "https://www.joyfull.co.jp/shop/389",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.381161,
   "lng": 129.493286,
   "geoLevel": "block"
  },
  {
   "id": "naze-25",
   "area": "naze",
   "num": 25,
   "name": "なつかしゃ家",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬柳町11-26",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-26",
   "addrNote": null,
   "tel": "090-5292-6123",
   "hours": "18:30〜22:00（前日までの予約制）",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:30〜22:00（前日までに予約）"
   },
   "hoursSrc": {
    "name": "るるぶ&more.",
    "url": "https://rurubu.jp/andmore/spot/80121433"
   },
   "price": null,
   "kw": "島料理",
   "url": null,
   "linkType": null,
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block"
  },
  {
   "id": "naze-26",
   "area": "naze",
   "num": 26,
   "name": "Nomad",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬伊津部町10-13",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町10-13",
   "addrNote": "迫田ビル1F",
   "tel": "0997-57-1333",
   "hours": "12:00〜18:00（食事は15:00まで・カレーが売り切れたら終了）",
   "holiday": "不定休",
   "meal": {
    "lunch": "12:00〜15:00（売り切れで終了）"
   },
   "hoursSrc": {
    "name": "NOMAD AMAMI 公式サイト",
    "url": "https://nomad-amami.wixsite.com/nomad"
   },
   "price": null,
   "kw": "カレー",
   "url": "https://nomad-amami.wixsite.com/nomad",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.378716,
   "lng": 129.49675,
   "geoLevel": "block"
  },
  {
   "id": "naze-27",
   "area": "naze",
   "num": 27,
   "name": "カレーハウス NOANOA",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬和光町5-20",
   "fullAddr": "鹿児島県奄美市名瀬和光町5-20",
   "addrNote": null,
   "tel": "0997-54-1254",
   "hours": "11:00〜21:00（水曜は15:00まで）",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:00〜21:00（水曜は15:00まで）",
    "dinner": "11:00〜21:00（水曜は15:00まで）"
   },
   "hoursSrc": {
    "name": "みしょらんガイド",
    "url": "https://mishoran.com/shop/noa-noa/"
   },
   "price": null,
   "kw": "カレー",
   "url": null,
   "linkType": null,
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.38961,
   "lng": 129.522842,
   "geoLevel": "block"
  },
  {
   "id": "naze-28",
   "area": "naze",
   "num": 28,
   "name": "居酒屋 もぐら",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-1",
   "addrNote": "ゆいハウス102",
   "tel": "0997-69-4405",
   "hours": "17:00〜",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜"
   },
   "hoursSrc": {
    "name": "町田酒造 取扱店ページ",
    "url": "https://satoake.jp/shop/3196/"
   },
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-29",
   "area": "naze",
   "num": 29,
   "name": "しゃぶしゃぶすき焼き 極",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬幸町4-3",
   "fullAddr": "鹿児島県奄美市名瀬幸町4-3",
   "addrNote": null,
   "tel": "0997-52-5333",
   "hours": "17:30〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜24:00"
   },
   "hoursSrc": {
    "name": "極 公式サイト",
    "url": "https://kiwami-izakaya.com/"
   },
   "price": null,
   "kw": "しゃぶしゃぶ すき焼き",
   "url": "https://kiwami-izakaya.com/",
   "linkType": "official",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.37985,
   "lng": 129.493393,
   "geoLevel": "block"
  },
  {
   "id": "naze-30",
   "area": "naze",
   "num": 30,
   "name": "酒菜屋しもちゃん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町2-10",
   "fullAddr": "鹿児島県奄美市名瀬入舟町2-10",
   "addrNote": "2階",
   "tel": "0997-58-8772",
   "hours": "11:30〜14:00（昼は予約制）／17:30〜22:30",
   "holiday": "月曜日（12月は不定休）",
   "meal": {
    "lunch": "11:30〜14:00（予約制）",
    "dinner": "17:30〜22:30"
   },
   "hoursSrc": {
    "name": "鹿児島県 和牛日本一鹿児島応援店",
    "url": "https://www.pref.kagoshima.jp/ag07/ouen/548.html"
   },
   "price": null,
   "kw": null,
   "url": "https://www.pref.kagoshima.jp/ag07/ouen/548.html",
   "linkType": "wagyu",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.381483,
   "lng": 129.49379,
   "geoLevel": "block"
  },
  {
   "id": "naze-31",
   "area": "naze",
   "num": 31,
   "name": "神戸唐唐亭 奄美大島店",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬有屋町19-5",
   "fullAddr": "鹿児島県奄美市名瀬有屋町19-5",
   "addrNote": null,
   "tel": "0997-69-4929",
   "hours": "11:30〜14:30（L.O.14:00）／17:00〜22:00（L.O.21:30）",
   "holiday": "なし（臨時休業あり）",
   "meal": {
    "lunch": "11:30〜14:30",
    "dinner": "17:00〜22:00"
   },
   "hoursSrc": {
    "name": "神戸唐唐亭 奄美大島店 公式サイト",
    "url": "https://amami-norizo.com/amamioshima"
   },
   "price": null,
   "kw": null,
   "url": "https://amami-norizo.com/amamioshima",
   "linkType": "official",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.39286,
   "lng": 129.52951,
   "geoLevel": "block"
  },
  {
   "id": "naze-32",
   "area": "naze",
   "num": 32,
   "name": "トラットリア奄美（ホテル・レクストン奄美）",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町10-8",
   "fullAddr": "鹿児島県奄美市名瀬入舟町10-8",
   "addrNote": "ホテル・レクストン奄美1階",
   "tel": "0997-52-7141",
   "hours": "ランチ 11:30〜14:30／カフェ 14:30〜18:00／ディナー 18:00〜21:00（L.O.20:15）",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:30〜14:30",
    "dinner": "18:00〜21:00"
   },
   "hoursSrc": {
    "name": "ホテル・レクストン奄美 レストランのページ",
    "url": "https://amami-lexton.nisikawa.net/restaurant/"
   },
   "price": null,
   "kw": null,
   "url": "https://amami-lexton.nisikawa.net/restaurant/",
   "linkType": "official",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.381161,
   "lng": 129.493286,
   "geoLevel": "block"
  },
  {
   "id": "naze-33",
   "area": "naze",
   "num": 33,
   "name": "溶岩焼ステーキ にくまる亭",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬幸町3-25",
   "fullAddr": "鹿児島県奄美市名瀬幸町3-25",
   "addrNote": null,
   "tel": null,
   "hours": "11:00〜21:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "hoursSrc": {
    "name": "鹿児島県 和牛日本一鹿児島応援店",
    "url": "https://www.pref.kagoshima.jp/ag07/ouen/576.html"
   },
   "price": null,
   "kw": "ステーキ",
   "url": "https://www.pref.kagoshima.jp/ag07/ouen/576.html",
   "linkType": "wagyu",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.379795,
   "lng": 129.493973,
   "geoLevel": "block"
  },
  {
   "id": "naze-34",
   "area": "naze",
   "num": 34,
   "name": "わきゃ厨房み。",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町11-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町11-1",
   "addrNote": null,
   "tel": "0997-54-5577",
   "hours": "17:30〜23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜23:00"
   },
   "hoursSrc": {
    "name": "鹿児島県 和牛日本一鹿児島応援店",
    "url": "https://www.pref.kagoshima.jp/ag07/ouen/585.html"
   },
   "price": null,
   "kw": null,
   "url": "https://www.pref.kagoshima.jp/ag07/ouen/585.html",
   "linkType": "wagyu",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.380274,
   "lng": 129.491623,
   "geoLevel": "block"
  },
  {
   "id": "naze-35",
   "area": "naze",
   "num": 35,
   "name": "島酒・島料理 塩梅",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町11-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町11-1",
   "addrNote": "2F",
   "tel": "0997-54-4502",
   "hours": "17:30〜23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜23:00"
   },
   "hoursSrc": {
    "name": "鹿児島県 和牛日本一鹿児島応援店",
    "url": "https://www.pref.kagoshima.jp/ag07/ouen/588.html"
   },
   "price": null,
   "kw": "島料理",
   "url": "https://www.pref.kagoshima.jp/ag07/ouen/588.html",
   "linkType": "wagyu",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.380274,
   "lng": 129.491623,
   "geoLevel": "block"
  },
  {
   "id": "naze-36",
   "area": "naze",
   "num": 36,
   "name": "和知",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町16-3",
   "fullAddr": "鹿児島県奄美市名瀬入舟町16-3",
   "addrNote": "久礼ビル201",
   "tel": "0997-58-5300",
   "hours": "18:00〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "hoursSrc": {
    "name": "鹿児島県 和牛日本一鹿児島応援店",
    "url": "https://www.pref.kagoshima.jp/ag07/ouen/600.html"
   },
   "price": null,
   "kw": null,
   "url": "https://www.pref.kagoshima.jp/ag07/ouen/600.html",
   "linkType": "wagyu",
   "src": [
    "wagyu"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.38117,
   "lng": 129.492371,
   "geoLevel": "block"
  },
  {
   "id": "naze-37",
   "area": "naze",
   "num": 37,
   "name": "うなぎ 三昌亭",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬柳町9-13",
   "fullAddr": "鹿児島県奄美市名瀬柳町9-13",
   "addrNote": null,
   "tel": "0997-52-0618",
   "hours": "11:00〜14:00、17:00〜20:30",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜20:30"
   },
   "price": null,
   "kw": "うなぎ 鰻",
   "url": "https://sanshoutei.com/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://sanshoutei.com/",
   "asOf": "2026年12月",
   "lat": 28.379732,
   "lng": 129.490723,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "https://sanshoutei.com/"
   }
  },
  {
   "id": "naze-38",
   "area": "naze",
   "num": 38,
   "name": "奄美居酒屋 誇羅司屋（ほこらしや）",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町13-6",
   "fullAddr": "鹿児島県奄美市名瀬入舟町13-6",
   "addrNote": null,
   "tel": "0997-52-1158",
   "hours": "17:00〜23:00（L.O.21:30）",
   "holiday": "日曜（翌月曜が祝日なら日曜も営業）",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "島料理 創作料理 島食材",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000860/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000860/",
   "asOf": "2026年12月",
   "lat": 28.380474,
   "lng": 129.49321,
   "geoLevel": "block"
  },
  {
   "id": "naze-39",
   "area": "naze",
   "num": 39,
   "name": "カフェテラス貴望",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬金久町6-3",
   "fullAddr": "鹿児島県奄美市名瀬金久町6-3",
   "addrNote": null,
   "tel": "0997-52-4988",
   "hours": "19:00～翌1:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "19:00〜翌1:00"
   },
   "price": null,
   "kw": "コーヒー 喫茶",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004560/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004560/",
   "asOf": "2019年4月",
   "lat": 28.380894,
   "lng": 129.491684,
   "geoLevel": "block"
  },
  {
   "id": "naze-40",
   "area": "naze",
   "num": 40,
   "name": "居酒屋 若大将",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町4-11",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-11",
   "addrNote": null,
   "tel": "0997-53-6167",
   "hours": "17:30〜23:00（料理L.O.22:30）",
   "holiday": "日曜",
   "meal": {
    "dinner": "17:30〜23:00"
   },
   "price": null,
   "kw": "島料理 郷土料理 黒糖焼酎",
   "url": "https://wakadaisyo.owst.jp/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://wakadaisyo.owst.jp/",
   "asOf": "2026年12月",
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "https://wakadaisyo.owst.jp/"
   }
  },
  {
   "id": "naze-41",
   "area": "naze",
   "num": 41,
   "name": "お好み焼き 関西チャイルド",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町18-27",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-27",
   "addrNote": null,
   "tel": "0997-54-4404",
   "hours": "17:00〜23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "お好み焼き",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016073/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016073/",
   "asOf": "2026年12月",
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-42",
   "area": "naze",
   "num": 42,
   "name": "郷土料理 かずみ",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬末広町15-16",
   "fullAddr": "鹿児島県奄美市名瀬末広町15-16",
   "addrNote": null,
   "tel": "0997-52-5414",
   "hours": "17:00～23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "郷土料理 島唄",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000825/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000825/",
   "asOf": "2017年4月",
   "lat": 28.377195,
   "lng": 129.495422,
   "geoLevel": "block"
  },
  {
   "id": "naze-43",
   "area": "naze",
   "num": 43,
   "name": "奄美郷土料理居酒屋 一村",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町12-3",
   "fullAddr": "鹿児島県奄美市名瀬柳町12-3",
   "addrNote": null,
   "tel": "0997-53-8333",
   "hours": "18:00〜23:00（L.O.22:00）",
   "holiday": "水曜",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": "郷土料理",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000139/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000139/",
   "asOf": "2026年12月",
   "lat": 28.379948,
   "lng": 129.489807,
   "geoLevel": "block"
  },
  {
   "id": "naze-44",
   "area": "naze",
   "num": 44,
   "name": "架空食堂 Kurau（クラウ）",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬金久町16-6",
   "fullAddr": "鹿児島県奄美市名瀬金久町16-6",
   "addrNote": null,
   "tel": "0997-58-8618",
   "hours": "18:00〜23:00",
   "holiday": "日曜（月曜が祝日なら営業。イベント出店で休むこともあり）",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": "黒豚 島豚 洋食",
   "url": "https://www.hotpepper.jp/strJ003916418/",
   "linkType": "hotpepper",
   "src": [
    "hotpepper"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ003916418/",
   "asOf": "2026年12月",
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "ホットペッパーグルメ",
    "url": "https://www.hotpepper.jp/strJ003916418/"
   }
  },
  {
   "id": "naze-45",
   "area": "naze",
   "num": 45,
   "name": "ドゥルガダイニング奄美（インド・ネパール料理）",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬末広町1-9",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-9",
   "addrNote": "名瀬郵便局の正面",
   "tel": "0997-57-1888",
   "hours": "ランチ 11:00～15:00、ディナー 17:00～23:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "カレー インド料理 ネパール料理 ナン エスニック",
   "url": "https://www.instagram.com/durgadining/",
   "linkType": "instagram",
   "src": [
    "pubassoc"
   ],
   "srcPage": "https://www.kagoshima-pub.or.jp/kumiai-member/%e3%83%89%e3%82%a5%e3%83%ab%e3%82%ac%e3%83%80%e3%82%a4%e3%83%8b%e3%83%b3%e3%82%b0/",
   "asOf": "2020年3月",
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "sumiyou-1",
   "area": "sumiyou",
   "num": 1,
   "name": "奄美薬膳 つむぎ庵",
   "genre": "kyodo",
   "island": null,
   "addr": "住用町大字摺勝555-13（三太郎の里内）",
   "fullAddr": "鹿児島県奄美市住用町大字摺勝555-13",
   "addrNote": null,
   "tel": "0997-69-5077",
   "hours": "11:00-14:00(お食事) 14:00-17:00(喫茶)",
   "holiday": "旧盆15日・年末年始",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": "そば 島料理 薬膳",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018313/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018313/",
   "asOf": null,
   "lat": 28.304489,
   "lng": 129.442673,
   "geoLevel": "village"
  },
  {
   "id": "sumiyou-2",
   "area": "sumiyou",
   "num": 2,
   "name": "レストラン マングローブ（道の駅 奄美大島住用）",
   "genre": "restaurant",
   "island": null,
   "addr": "住用町石原478",
   "fullAddr": "鹿児島県奄美市住用町石原478",
   "addrNote": null,
   "tel": "0997-56-3355",
   "hours": "ランチ 11:00～14:00、ティータイム 11:00～16:00",
   "holiday": "1月1日～1月3日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": "ランチ 道の駅 マングローブ",
   "url": "https://www.qsr.mlit.go.jp/n-michi/michi_no_eki/kobetu/amami/amami.html",
   "linkType": "michi",
   "src": [
    "michi"
   ],
   "srcPage": "https://www.qsr.mlit.go.jp/n-michi/michi_no_eki/kobetu/amami/amami.html",
   "asOf": null,
   "lat": 28.258852,
   "lng": 129.427536,
   "geoLevel": "village"
  },
  {
   "id": "sumiyou-3",
   "area": "sumiyou",
   "num": 3,
   "name": "マングローブ茶屋",
   "genre": "shokudo",
   "island": null,
   "addr": "住用町役勝7",
   "fullAddr": "鹿児島県奄美市住用町役勝7",
   "addrNote": null,
   "tel": "0997-69-2189",
   "hours": "夏 9:00～17:30、冬 9:00～17:00",
   "holiday": "年中無休",
   "meal": {
    "lunch": "9:00〜17:30（冬は17:00まで）"
   },
   "price": null,
   "kw": "うどん モクズガニ",
   "url": "https://mangroveamami.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008364/",
   "asOf": "2019年1月",
   "lat": 28.238171,
   "lng": 129.372742,
   "geoLevel": "village"
  },
  {
   "id": "sumiyou-4",
   "area": "sumiyou",
   "num": 4,
   "name": "ハナハナ茶屋",
   "genre": "shokudo",
   "island": null,
   "addr": "住用町西仲間271",
   "fullAddr": "鹿児島県奄美市住用町西仲間271",
   "addrNote": null,
   "tel": "0997-69-2625",
   "hours": "11:30〜14:00",
   "holiday": "火曜",
   "meal": {
    "lunch": "11:30〜14:00"
   },
   "price": null,
   "kw": "ランチ",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014148/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014148/",
   "asOf": "2026年12月",
   "lat": 28.266092,
   "lng": 129.40535,
   "geoLevel": "village"
  },
  {
   "id": "kasari-1",
   "area": "kasari",
   "num": 1,
   "name": "ばしゃ山村 レストラン AMAネシア",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町大字用安1246−1",
   "fullAddr": "鹿児島県奄美市笠利町大字用安1246−1",
   "addrNote": null,
   "tel": "0997-63-1178",
   "hours": "11:00〜21:00（L.O.20:00）",
   "holiday": "年中無休",
   "meal": {
    "lunch": "11:00〜21:00（L.O.20:00）",
    "dinner": "11:00〜21:00（L.O.20:00）"
   },
   "price": null,
   "kw": null,
   "url": "http://basyayama-mura.com/restaurant",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "http://basyayama-mura.com/restaurant",
   "asOf": "2026年12月",
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "http://basyayama-mura.com/restaurant"
   }
  },
  {
   "id": "kasari-2",
   "area": "kasari",
   "num": 2,
   "name": "Sunny side",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町手花部3122-1",
   "fullAddr": "鹿児島県奄美市笠利町手花部3122-1",
   "addrNote": null,
   "tel": "070-6659-7172",
   "hours": "10:00〜17:00（天候で変わることあり）",
   "holiday": "不定休",
   "meal": {
    "lunch": "10:00〜17:00"
   },
   "price": null,
   "kw": "テイクアウト ジュース",
   "url": "https://www.instagram.com/amami.sunnyside.cafe/",
   "linkType": "instagram",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017539/",
   "asOf": "2026年12月",
   "lat": 28.444433,
   "lng": 129.673874,
   "geoLevel": "village"
  },
  {
   "id": "kasari-3",
   "area": "kasari",
   "num": 3,
   "name": "みなとや",
   "genre": "kyodo",
   "island": null,
   "addr": "笠利町外金久81",
   "fullAddr": "鹿児島県奄美市笠利町外金久81",
   "addrNote": null,
   "tel": "0997-63-0023",
   "hours": "11:30から受付（1組ずつ順に案内・売り切れで終了）",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:30から（売り切れで終了）"
   },
   "price": null,
   "kw": "鶏飯 郷土料理 鶏飯 けいはん",
   "url": "https://minatoya-amami.netlify.app/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://minatoya-amami.netlify.app/",
   "asOf": null,
   "lat": 28.463863,
   "lng": 129.677979,
   "geoLevel": "village"
  },
  {
   "id": "kasari-4",
   "area": "kasari",
   "num": 4,
   "name": "がじゅまるの樹の下で",
   "genre": "izakaya",
   "island": null,
   "addr": "笠利町里45-2",
   "fullAddr": "鹿児島県奄美市笠利町里45-2",
   "addrNote": null,
   "tel": "070-4346-1336",
   "hours": "17:30〜21:30",
   "holiday": "水曜日",
   "meal": {
    "dinner": "17:30〜21:30"
   },
   "hoursSrc": {
    "name": "奄美旅 店舗ページ",
    "url": "https://amamitabi.com/gajumaru-no-ki-no-shita-de/"
   },
   "price": null,
   "kw": "刺身 もずく 魚",
   "url": null,
   "linkType": null,
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.449841,
   "lng": 129.688873,
   "geoLevel": "village"
  },
  {
   "id": "kasari-5",
   "area": "kasari",
   "num": 5,
   "name": "ジョイフル 奄美空港店",
   "genre": "fast",
   "island": null,
   "addr": "笠利町和野374-4",
   "fullAddr": "鹿児島県奄美市笠利町和野374-4",
   "addrNote": "奄美空港ターミナルビル2F",
   "tel": "0997-55-2555",
   "hours": "10:00〜18:30",
   "holiday": null,
   "meal": {
    "lunch": "10:00〜18:30"
   },
   "hoursSrc": {
    "name": "ジョイフル 店舗情報",
    "url": "https://www.joyfull.co.jp/shop/388"
   },
   "price": null,
   "kw": "ハンバーグ",
   "url": "https://www.joyfull.co.jp/shop/388",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.430063,
   "lng": 129.70314,
   "geoLevel": "village"
  },
  {
   "id": "kasari-6",
   "area": "kasari",
   "num": 6,
   "name": "みしょらんcafe",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町須野682",
   "fullAddr": "鹿児島県奄美市笠利町須野682",
   "addrNote": null,
   "tel": "0997-63-8885",
   "hours": "9:30〜17:00（水曜は13:00から）",
   "holiday": "不定休",
   "meal": {
    "lunch": "9:30〜17:00"
   },
   "hoursSrc": {
    "name": "るるぶ&more.",
    "url": "https://rurubu.jp/andmore/article/24052"
   },
   "price": null,
   "kw": "黒豚",
   "url": null,
   "linkType": null,
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.468012,
   "lng": 129.703079,
   "geoLevel": "village"
  },
  {
   "id": "kasari-7",
   "area": "kasari",
   "num": 7,
   "name": "奄美魚匠",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町外金久988-2",
   "fullAddr": "鹿児島県奄美市笠利町外金久988-2",
   "addrNote": null,
   "tel": "0997-58-8400",
   "hours": "11:00〜14:00（L.O.13:30）※営業は火・木・土",
   "holiday": "月・水・金・日曜日",
   "meal": {
    "lunch": "11:00〜14:00（火・木・土）"
   },
   "hoursSrc": {
    "name": "奄美魚匠 公式サイト",
    "url": "https://amamigyosho.com/access/"
   },
   "price": null,
   "kw": "定食 魚 丼",
   "url": "https://amamigyosho.com/",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.463863,
   "lng": 129.677979,
   "geoLevel": "village"
  },
  {
   "id": "kasari-8",
   "area": "kasari",
   "num": 8,
   "name": "AMAMIバニラファームカフェ PolePole",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町和野942",
   "fullAddr": "鹿児島県奄美市笠利町和野942",
   "addrNote": "大字和野字上平田942番地",
   "tel": "080-8367-8754",
   "hours": "11:00～16:00（L.O.15:00、ドリンクL.O.15:30）",
   "holiday": "火曜（祝日は営業することも）",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": "バニラ スイーツ カフェ",
   "url": "https://www.instagram.com/vanilla_farm_cafe_polepole/",
   "linkType": "instagram",
   "src": [
    "hotpepper"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ004470149/",
   "asOf": "2026年3月",
   "lat": 28.430063,
   "lng": 129.70314,
   "geoLevel": "village"
  },
  {
   "id": "kasari-9",
   "area": "kasari",
   "num": 9,
   "name": "晴れるベーカリー",
   "genre": "bakery",
   "island": null,
   "addr": "笠利町用安1222-1",
   "fullAddr": "鹿児島県奄美市笠利町用安1222-1",
   "addrNote": null,
   "tel": "0997-63-2383",
   "hours": "10:00～17:00",
   "holiday": "水・木（月ごとに変更あり。店のブログに掲載）",
   "meal": {
    "lunch": "10:00〜17:00"
   },
   "price": null,
   "kw": "パン",
   "url": "https://hareru-amami.com/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://hareru-amami.com/",
   "asOf": "2016年8月",
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "kasari-10",
   "area": "kasari",
   "num": 10,
   "name": "山田珈琲 Amami Island",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町和野364-3",
   "fullAddr": "鹿児島県奄美市笠利町和野364-3",
   "addrNote": null,
   "tel": "090-2590-0900",
   "hours": "11:00〜17:00（入店は13歳から）",
   "holiday": "火・水・木",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": "コーヒー",
   "url": "https://yamadacoffee.net/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017490/",
   "asOf": "2017年5月",
   "lat": 28.430063,
   "lng": 129.70314,
   "geoLevel": "village"
  },
  {
   "id": "kasari-11",
   "area": "kasari",
   "num": 11,
   "name": "まえだ屋（ブルーシールカフェ）",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町宇宿152",
   "fullAddr": "鹿児島県奄美市笠利町宇宿152",
   "addrNote": null,
   "tel": "0997-63-1502",
   "hours": "ブルーシールカフェ 10:00～18:00",
   "holiday": "水曜（カフェ）",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": "ブルーシール アイスクリーム",
   "url": "https://maedaya.work/shop/kasari/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://maedaya.work/shop/kasari/",
   "asOf": "2017年3月",
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "kasari-12",
   "area": "kasari",
   "num": 12,
   "name": "奄美きょら海工房 笠利店",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町用安フニャント1254-1",
   "fullAddr": "鹿児島県奄美市笠利町用安フニャント1254-1",
   "addrNote": null,
   "tel": "0997-63-2208",
   "hours": "レストラン11:00~17:00(LO16:30)／お土産9:00~17:30（パンは10:00~）",
   "holiday": "水曜日",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": "黒糖 塩 ピザ パスタ パン お土産 きょら海工房",
   "url": "https://kyoraumi.com/pages/kasari",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://kyoraumi.com/pages/kasari",
   "asOf": null,
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-1",
   "area": "tatsugo",
   "num": 1,
   "name": "浜千鳥館",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬留1435",
   "fullAddr": "鹿児島県大島郡龍郷町瀬留1435",
   "addrNote": null,
   "tel": "0997-62-3778",
   "hours": "11:00~15:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://hamatidorikan.studio.site/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005044/",
   "asOf": null,
   "lat": 28.411707,
   "lng": 129.594055,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-2",
   "area": "tatsugo",
   "num": 2,
   "name": "龍郷氷舎ドリー",
   "genre": "cafe",
   "island": null,
   "addr": "瀬留1608 1-A",
   "fullAddr": "鹿児島県大島郡龍郷町瀬留1608 1-A",
   "addrNote": null,
   "tel": "090-3875-7697",
   "hours": "11:00~17:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": "かき氷",
   "url": "https://www.instagram.com/tatsugohyosha_dory/",
   "linkType": "instagram",
   "src": [
    "own"
   ],
   "srcPage": "https://www.instagram.com/tatsugohyosha_dory/",
   "asOf": null,
   "lat": 28.416618,
   "lng": 129.590195,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-3",
   "area": "tatsugo",
   "num": 3,
   "name": "あらば食堂",
   "genre": "kyodo",
   "island": null,
   "addr": "幾里423",
   "fullAddr": "鹿児島県大島郡龍郷町幾里423",
   "addrNote": null,
   "tel": "0997-58-8842",
   "hours": "ランチ 11:30〜14:00／カフェ 14:00〜17:00",
   "holiday": "木曜（日曜・祝日は不定休）",
   "meal": {
    "lunch": "11:30〜14:00"
   },
   "price": null,
   "kw": "定食",
   "url": "https://yado.e-akina.com/shima-syoku/",
   "linkType": "official",
   "src": [
    "own"
   ],
   "srcPage": "https://yado.e-akina.com/shima-syoku/",
   "asOf": "2026年12月",
   "lat": 28.446148,
   "lng": 129.562927,
   "geoLevel": "village",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "https://yado.e-akina.com/shima-syoku/"
   }
  },
  {
   "id": "tatsugo-4",
   "area": "tatsugo",
   "num": 4,
   "name": "けいはんひさ倉",
   "genre": "kyodo",
   "island": null,
   "addr": "屋入511",
   "fullAddr": "鹿児島県大島郡龍郷町屋入511",
   "addrNote": null,
   "tel": "0997-62-2988",
   "hours": "11:00〜16:00（L.O.15:30、スープが売り切れたら閉店）",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜16:00（売り切れで終了）"
   },
   "price": null,
   "kw": "鶏飯 郷土料理 地鶏 鶏飯 けいはん",
   "url": "https://hisakura.synapse-site.jp/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000094/",
   "asOf": null,
   "lat": 28.414635,
   "lng": 129.601303,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-5",
   "area": "tatsugo",
   "num": 5,
   "name": "番屋",
   "genre": "izakaya",
   "island": null,
   "addr": "龍郷8-2",
   "fullAddr": "鹿児島県大島郡龍郷町龍郷8-2",
   "addrNote": null,
   "tel": "0997-62-2125",
   "hours": "11:30〜14:30（夜は予約の宴会のみ）",
   "holiday": "水曜日",
   "meal": {
    "lunch": "11:30〜14:30"
   },
   "hoursSrc": {
    "name": "Yahoo!マップ",
    "url": "https://map.yahoo.co.jp/v3/place/ENNTLnhQC_d"
   },
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.45105,
   "lng": 129.604355,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-6",
   "area": "tatsugo",
   "num": 6,
   "name": "島とうふ屋",
   "genre": "shokudo",
   "island": null,
   "addr": "中勝1561-1",
   "fullAddr": "鹿児島県大島郡龍郷町中勝1561-1",
   "addrNote": null,
   "tel": "0997-55-4411",
   "hours": "11:00〜18:00（食事のL.O.17:00）",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "hoursSrc": {
    "name": "島とうふ屋 公式サイト",
    "url": "https://shimatoufuya.jp/"
   },
   "price": null,
   "kw": null,
   "url": "https://shimatoufuya.jp/",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.375654,
   "lng": 129.571136,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-7",
   "area": "tatsugo",
   "num": 7,
   "name": "レストラン forest（ネイティブシー奄美）",
   "genre": "restaurant",
   "island": null,
   "addr": "芦徳835",
   "fullAddr": "鹿児島県大島郡龍郷町芦徳835",
   "addrNote": null,
   "tel": "0997-62-2385",
   "hours": "11:30〜14:30（L.O.14:00）／18:00〜21:00（L.O.20:30）",
   "holiday": "年中無休",
   "meal": {
    "lunch": "11:30〜14:30",
    "dinner": "18:00〜21:00"
   },
   "hoursSrc": {
    "name": "ネイティブシー奄美 レストランのページ",
    "url": "https://www.native-sea.com/restaurant/index.html"
   },
   "price": null,
   "kw": null,
   "url": "https://www.native-sea.com/restaurant/index.html",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.422201,
   "lng": 129.618805,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-8",
   "area": "tatsugo",
   "num": 8,
   "name": "ジョイフル 奄美龍郷店",
   "genre": "fast",
   "island": null,
   "addr": "中勝649",
   "fullAddr": "鹿児島県大島郡龍郷町中勝649",
   "addrNote": null,
   "tel": "0997-62-5900",
   "hours": "11:00〜16:00（当面の間。ふだんは11:00〜21:00）",
   "holiday": "木曜日（当面の間）",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "hoursSrc": {
    "name": "ジョイフル 店舗情報",
    "url": "https://www.joyfull.co.jp/shop/387"
   },
   "price": null,
   "kw": "ハンバーグ",
   "url": "https://www.joyfull.co.jp/shop/387",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-9",
   "area": "tatsugo",
   "num": 9,
   "name": "ヴィラゆりむん",
   "genre": "restaurant",
   "island": null,
   "addr": "芦徳508",
   "fullAddr": "鹿児島県大島郡龍郷町芦徳508",
   "addrNote": "コースは前日までに予約が必要",
   "tel": "0997-62-5504",
   "hours": "カフェ 12:00〜15:00（金〜月）／ランチコース 12:00〜14:00（予約制）／ディナーコース 19:00〜（予約制）",
   "holiday": "火・水・木曜日（カフェ）",
   "meal": {
    "lunch": "12:00〜15:00（金〜月）",
    "dinner": "19:00〜（予約制）"
   },
   "hoursSrc": {
    "name": "ヴィラゆりむん 公式サイト",
    "url": "https://hpdsp.jp/villayurimun/restaurant"
   },
   "price": null,
   "kw": null,
   "url": "https://hpdsp.jp/villayurimun/restaurant",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.422201,
   "lng": 129.618805,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-10",
   "area": "tatsugo",
   "num": 10,
   "name": "marshmallow caffe'（マシュマロカフェ）",
   "genre": "cafe",
   "island": null,
   "addr": "戸口343-15",
   "fullAddr": "鹿児島県大島郡龍郷町戸口343-15",
   "addrNote": null,
   "tel": "070-4037-9647",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": null,
   "lat": 28.367895,
   "lng": 129.582016,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-11",
   "area": "tatsugo",
   "num": 11,
   "name": "La Fonte（ラフォンテ）",
   "genre": "cafe",
   "island": null,
   "addr": "赤尾木1325-3",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1325-3",
   "addrNote": null,
   "tel": "0997-62-3935",
   "hours": "11:00～17:00",
   "holiday": "公式サイトに掲載",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": "ジェラート パッションフルーツ マンゴー 黒糖 スイーツ",
   "url": "https://lafonte-amami.com/",
   "linkType": "official",
   "src": [
    "kk"
   ],
   "srcPage": "https://www.kagoshima-kankou.com/guide/53257",
   "asOf": null,
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-12",
   "area": "tatsugo",
   "num": 12,
   "name": "osteria fiore（オステリア フィオーレ）",
   "genre": "restaurant",
   "island": null,
   "addr": "浦1113-2",
   "fullAddr": "鹿児島県大島郡龍郷町浦1113-2",
   "addrNote": null,
   "tel": "0997-62-3187",
   "hours": "11:30～16:00（L.O.15:00）、18:00～22:00（L.O.21:00）",
   "holiday": "火曜",
   "meal": {
    "lunch": "11:30〜16:00",
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": "イタリアン パスタ 島野菜",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46010858/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010858/",
   "asOf": "2016年4月",
   "lat": 28.408747,
   "lng": 129.586792,
   "geoLevel": "village"
  },
  {
   "id": "yamato-1",
   "area": "yamato",
   "num": 1,
   "name": "カワセミトーグラ（奄美温泉 大和 ハナハナビーチリゾート内）",
   "genre": "restaurant",
   "island": null,
   "addr": "大棚1233",
   "fullAddr": "鹿児島県大島郡大和村大棚1233",
   "addrNote": null,
   "tel": "0997-55-8711",
   "hours": "11:00〜20:00（L.O.19:30）",
   "holiday": "水曜（天候などで臨時休業あり）",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": "鶏飯 カレー 島豚 郷土料理 ビール 黒糖焼酎 焼酎 黒糖 鶏飯 けいはん",
   "url": "https://www.amamihanahana.com/kawasemitoogla",
   "linkType": "official",
   "src": [
    "own",
    "ym"
   ],
   "srcPage": "https://www.amamihanahana.com/onsen-restaurant",
   "asOf": "2026年12月",
   "lat": 28.338531,
   "lng": 129.355026,
   "geoLevel": "village",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "https://www.amamihanahana.com/onsen-restaurant"
   }
  },
  {
   "id": "yamato-2",
   "area": "yamato",
   "num": 2,
   "name": "ガジュトーグラ（奄美温泉 大和 ハナハナビーチリゾート内）",
   "genre": "restaurant",
   "island": null,
   "addr": "大棚1233",
   "fullAddr": "鹿児島県大島郡大和村大棚1233",
   "addrNote": null,
   "tel": "0997-69-3838",
   "hours": "11:00〜20:00（L.O.19:30）",
   "holiday": "水曜（天候などで臨時休業あり）",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": "鶏飯 カレー ステーキ 島料理 魚 BBQ 鶏飯 けいはん",
   "url": "https://www.amamihanahana.com/gajutoogla",
   "linkType": "official",
   "src": [
    "own",
    "ym"
   ],
   "srcPage": "https://www.amamihanahana.com/beach-restaurant",
   "asOf": "2026年12月",
   "lat": 28.338531,
   "lng": 129.355026,
   "geoLevel": "village",
   "hoursSrc": {
    "name": "お店の公式サイト",
    "url": "https://www.amamihanahana.com/beach-restaurant"
   }
  },
  {
   "id": "yamato-3",
   "area": "yamato",
   "num": 3,
   "name": "Bee Lunch（ビーランチ）",
   "genre": "cafe",
   "island": null,
   "addr": "国直",
   "fullAddr": "鹿児島県大島郡大和村国直",
   "addrNote": "国直のウミガメ公園近く",
   "tel": "090-7720-1308",
   "hours": "11:00〜20:00ごろ",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜20:00ごろ",
    "dinner": "11:00〜20:00ごろ"
   },
   "price": "グリーンカレー・ガパオライス 850円、トルティーヤ 900円、ラーメン 750円",
   "kw": "カレー ラーメン そば コーヒー ビール ランチ エスニック ガパオ ジュース",
   "url": "https://amami.org/sightseeing/bee-lunch",
   "linkType": "ym",
   "src": [
    "ym"
   ],
   "srcPage": "https://amami.org/sightseeing/bee-lunch",
   "asOf": null,
   "lat": 28.375336,
   "lng": 129.408768,
   "geoLevel": "village"
  },
  {
   "id": "yamato-4",
   "area": "yamato",
   "num": 4,
   "name": "喫茶工房てるぼーず",
   "genre": "cafe",
   "island": null,
   "addr": "国直73番地",
   "fullAddr": "鹿児島県大島郡大和村国直73番地",
   "addrNote": null,
   "tel": "0997-55-8070",
   "hours": "8:30〜日没ごろ",
   "holiday": null,
   "meal": {
    "lunch": "8:30〜日没ごろ"
   },
   "price": null,
   "kw": "カレー コーヒー",
   "url": "https://amami.org/sightseeing/%e5%96%ab%e8%8c%b6%e5%b7%a5%e6%88%bf%e3%81%a6%e3%82%8b%e3%81%bc%e3%83%bc%e3%81%9a",
   "linkType": "ym",
   "src": [
    "ym"
   ],
   "srcPage": "https://amami.org/sightseeing/%e5%96%ab%e8%8c%b6%e5%b7%a5%e6%88%bf%e3%81%a6%e3%82%8b%e3%81%bc%e3%83%bc%e3%81%9a",
   "asOf": null,
   "lat": 28.375336,
   "lng": 129.408768,
   "geoLevel": "village"
  },
  {
   "id": "yamato-5",
   "area": "yamato",
   "num": 5,
   "name": "ウェスタナーズカフェ",
   "genre": "cafe",
   "island": null,
   "addr": "戸円",
   "fullAddr": "鹿児島県大島郡大和村戸円",
   "addrNote": null,
   "tel": "0997-56-6260",
   "hours": "9:30~18:00頃",
   "holiday": "不定休",
   "meal": {
    "lunch": "9:30〜18:00ごろ"
   },
   "price": null,
   "kw": "カレー コーヒー 島野菜",
   "url": "https://amami.org/sightseeing/%e3%82%a6%e3%82%a7%e3%82%b9%e3%82%bf%e3%83%8a%e3%83%bc%e3%82%ba%e3%82%ab%e3%83%95%e3%82%a7",
   "linkType": "ym",
   "src": [
    "ym"
   ],
   "srcPage": "https://amami.org/sightseeing/%e3%82%a6%e3%82%a7%e3%82%b9%e3%82%bf%e3%83%8a%e3%83%bc%e3%82%ba%e3%82%ab%e3%83%95%e3%82%a7",
   "asOf": null,
   "lat": 28.338078,
   "lng": 129.3311,
   "geoLevel": "village"
  },
  {
   "id": "yamato-6",
   "area": "yamato",
   "num": 6,
   "name": "マテリヤ茶屋",
   "genre": "cafe",
   "island": null,
   "addr": "名音深山塔",
   "fullAddr": "鹿児島県大島郡大和村名音深山塔",
   "addrNote": null,
   "tel": "0997-58-3166",
   "hours": "11:00〜15:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": "ピザ かき氷 ホットサンド",
   "url": "http://www.amamiforest.com",
   "linkType": "official",
   "src": [
    "ym"
   ],
   "srcPage": "https://amami.org/sightseeing/%e3%83%9e%e3%83%86%e3%83%aa%e3%83%a4%e8%8c%b6%e5%b1%8b",
   "asOf": null,
   "lat": 28.314432,
   "lng": 129.329803,
   "geoLevel": "village"
  },
  {
   "id": "yamato-7",
   "area": "yamato",
   "num": 7,
   "name": "ごはんカフェAMABOSHI",
   "genre": "shokudo",
   "island": null,
   "addr": "大和浜字松崎17-30",
   "fullAddr": "鹿児島県大島郡大和村大和浜字松崎17-30",
   "addrNote": null,
   "tel": "080-6349-8799",
   "hours": "11:00~14:00",
   "holiday": "土曜日、日曜日、祝日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": "そば 定食 タコライス 沖縄そば",
   "url": "https://www.instagram.com/cafe_amaboshi/",
   "linkType": "instagram",
   "src": [
    "ym"
   ],
   "srcPage": "https://amami.org/sightseeing/%e3%81%94%e3%81%af%e3%82%93%e3%82%ab%e3%83%95%e3%82%a7amaboshi",
   "asOf": null,
   "lat": 28.334623,
   "lng": 129.374069,
   "geoLevel": "village"
  },
  {
   "id": "yamato-8",
   "area": "yamato",
   "num": 8,
   "name": "八方園",
   "genre": "shokudo",
   "island": null,
   "addr": "大和浜636",
   "fullAddr": "鹿児島県大島郡大和村大和浜636",
   "addrNote": null,
   "tel": "0997-57-2201",
   "hours": "11:00〜14:00",
   "holiday": "無休",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": "ラーメン 定食 弁当 中華 丼",
   "url": "https://amami.org/sightseeing/%e5%85%ab%e6%96%b9%e5%9c%92",
   "linkType": "ym",
   "src": [
    "ym"
   ],
   "srcPage": "https://amami.org/sightseeing/%e5%85%ab%e6%96%b9%e5%9c%92",
   "asOf": null,
   "lat": 28.334623,
   "lng": 129.374069,
   "geoLevel": "village"
  },
  {
   "id": "yamato-9",
   "area": "yamato",
   "num": 9,
   "name": "Cafe ムンバカディ",
   "genre": "cafe",
   "island": null,
   "addr": "思勝502−1",
   "fullAddr": "鹿児島県大島郡大和村思勝502−1",
   "addrNote": null,
   "tel": "0997-57-1196",
   "hours": "9:30~16:30",
   "holiday": "月曜日",
   "meal": {
    "lunch": "9:30〜16:30"
   },
   "price": "くるぐる茶 300円、くるぐるソーダ 450円、きびレモンスカッシュ 400円、コーヒー 350円",
   "kw": "コーヒー ベーグル 黒糖",
   "url": "https://www.vill.yamato.lg.jp/quruguru/index.html",
   "linkType": "official",
   "src": [
    "ym"
   ],
   "srcPage": "https://amami.org/sightseeing/%e3%82%ab%e3%83%95%e3%82%a7-%e3%83%a0%e3%83%b3%e3%83%90%e3%82%ab%e3%83%87%e3%82%a3",
   "asOf": null,
   "lat": 28.331684,
   "lng": 129.394623,
   "geoLevel": "village"
  },
  {
   "id": "uken-1",
   "area": "uken",
   "num": 1,
   "name": "宇検食堂（開運の郷 やけうちの宿）",
   "genre": "kyodo",
   "island": null,
   "addr": "湯湾2937-86",
   "fullAddr": "鹿児島県大島郡宇検村湯湾2937-86",
   "addrNote": null,
   "tel": "0997-56-5656",
   "hours": "11:30〜13:50／17:30〜21:00（食事のL.O.19:50）",
   "holiday": null,
   "meal": {
    "lunch": "11:30〜13:50",
    "dinner": "17:30〜21:00"
   },
   "hoursSrc": {
    "name": "開運の郷 やけうちの宿 宇検食堂のページ",
    "url": "https://yakeuchinoyado.jp/restaurant/"
   },
   "price": null,
   "kw": null,
   "url": "https://yakeuchinoyado.jp/restaurant/",
   "linkType": "official",
   "src": [
    "ouen"
   ],
   "srcPage": null,
   "asOf": "2026年12月",
   "lat": 28.265137,
   "lng": 129.338379,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-1",
   "area": "setouchi",
   "num": 1,
   "name": "せとうち海の駅 シーフードレストラン",
   "genre": "restaurant",
   "island": null,
   "addr": "大字古仁屋大湊26−14",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋大湊26−14",
   "addrNote": null,
   "tel": "0997-72-4633",
   "hours": "11:00~14:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "http://www.umi-eki.jp/uminoeki/setouchi.html",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%9B%E3%81%A8%E3%81%86%E3%81%A1%E6%B5%B7%E3%81%AE%E9%A7%85%E3%80%80%E3%82%B7%E3%83%BC%E3%83%95%E3%83%BC%E3%83%89%E3%83%AC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B3%EF%BC%882%E9%9A%8E%EF%BC%89",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-2",
   "area": "setouchi",
   "num": 2,
   "name": "西古見カフェ",
   "genre": "cafe",
   "island": null,
   "addr": "西古見69",
   "fullAddr": "鹿児島県大島郡瀬戸内町西古見69",
   "addrNote": null,
   "tel": "080-2658-6929",
   "hours": "11:00〜16:00（料理L.O.15:00）",
   "holiday": "火曜・水曜",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016134/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016134/",
   "asOf": "2026年12月",
   "lat": 28.238478,
   "lng": 129.156937,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-3",
   "area": "setouchi",
   "num": 3,
   "name": "スパイスマフィア",
   "genre": "restaurant",
   "island": null,
   "addr": "古仁屋15-19",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋15-19",
   "addrNote": null,
   "tel": "0997-76-3439",
   "hours": "11:00~15:00、18:00~21:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "18:00〜21:00"
   },
   "price": "カレー 850〜900円（鶏と野菜のカレー、キーマカレーなど）",
   "kw": "カレー 島豚 テイクアウト",
   "url": "https://www.instagram.com/spice_mafia_news/",
   "linkType": "instagram",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%82%B9%E3%83%91%E3%82%A4%E3%82%B9%E3%83%9E%E3%83%95%E3%82%A3%E3%82%A2",
   "asOf": null,
   "lat": 28.149803,
   "lng": 129.30838,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-4",
   "area": "setouchi",
   "num": 4,
   "name": "cafe&stay notA",
   "genre": "cafe",
   "island": null,
   "addr": "古仁屋大湊19-3",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋大湊19-3",
   "addrNote": null,
   "tel": "0997-76-3017",
   "hours": "10:00~18:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://not-a.net/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/cafe%26stay-nota",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-5",
   "area": "setouchi",
   "num": 5,
   "name": "食酒房 旬",
   "genre": "izakaya",
   "island": null,
   "addr": "大字古仁屋大湊5−5",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋大湊5−5",
   "addrNote": null,
   "tel": "0997-72-0031",
   "hours": "17:00~23:00(L.O.22:30) 日曜営業",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "刺身 もずく 島料理 黒糖焼酎 焼酎 黒糖",
   "url": "https://kuishinboushun.amamin.jp/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E9%A3%9F%E9%85%92%E6%88%BF%E3%80%80%E6%97%AC",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-6",
   "area": "setouchi",
   "num": 6,
   "name": "JUICE",
   "genre": "izakaya",
   "island": null,
   "addr": "大字古仁屋春日5−1",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋春日5−1",
   "addrNote": null,
   "tel": "0997-72-4814",
   "hours": "昼 11:00〜14:00／夜 18:00〜翌1:00（土曜は翌3:00まで）",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "18:00〜翌1:00"
   },
   "price": "昼 1,000円前後／夜 2,000〜3,000円ほど",
   "kw": "ランチ",
   "url": "https://www.setouchi-welcome.com/spotinfo/juice",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/juice",
   "asOf": null,
   "lat": 28.147863,
   "lng": 129.311157,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-7",
   "area": "setouchi",
   "num": 7,
   "name": "お茶のふじえん",
   "genre": "cafe",
   "island": null,
   "addr": "大字古仁屋春日2",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋春日2",
   "addrNote": null,
   "tel": "0997-72-0278",
   "hours": "8:00~19:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "8:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.ocha-fujien.com/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%8A%E8%8C%B6%E3%81%AE%E3%81%B5%E3%81%98%E3%81%88%E3%82%93",
   "asOf": null,
   "lat": 28.146805,
   "lng": 129.310745,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-8",
   "area": "setouchi",
   "num": 8,
   "name": "せとうち海の駅 海力（カイリキ）（1階）",
   "genre": "fast",
   "island": null,
   "addr": "大字古仁屋大湊26−14",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋大湊26−14",
   "addrNote": null,
   "tel": "0997-72-1596",
   "hours": "9:00~17:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "9:00〜17:00"
   },
   "price": null,
   "kw": "海鮮 魚 マグロ 丼 海鮮丼",
   "url": "https://www.setouchi-welcome.com/spotinfo/%E3%81%9B%E3%81%A8%E3%81%86%E3%81%A1%E6%B5%B7%E3%81%AE%E9%A7%85%E3%80%80%E6%B5%B7%E5%8A%9B%EF%BC%88%E3%82%AB%E3%82%A4%E3%83%AA%E3%82%AD%EF%BC%89%EF%BC%881%E9%9A%8E%EF%BC%89",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%9B%E3%81%A8%E3%81%86%E3%81%A1%E6%B5%B7%E3%81%AE%E9%A7%85%E3%80%80%E6%B5%B7%E5%8A%9B%EF%BC%88%E3%82%AB%E3%82%A4%E3%83%AA%E3%82%AD%EF%BC%89%EF%BC%881%E9%9A%8E%EF%BC%89",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-9",
   "area": "setouchi",
   "num": 9,
   "name": "丸屋レストラン",
   "genre": "restaurant",
   "island": null,
   "addr": "大字古仁屋松江9−1",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋松江9−1",
   "addrNote": null,
   "tel": "0997-72-3057",
   "hours": "11:00~14:00 18:00~21:30",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "18:00〜21:30"
   },
   "price": null,
   "kw": "郷土料理 定食",
   "url": "https://www.setouchi-welcome.com/spotinfo/%E4%B8%B8%E5%B1%8B%E3%83%AC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B3",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E4%B8%B8%E5%B1%8B%E3%83%AC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B3",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-10",
   "area": "setouchi",
   "num": 10,
   "name": "めし屋 たづき",
   "genre": "shokudo",
   "island": null,
   "addr": "古仁屋春日12−3",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日12−3",
   "addrNote": null,
   "tel": "070-4321-9556",
   "hours": "18:00〜（テイクアウトもあり）",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜"
   },
   "price": null,
   "kw": null,
   "url": "https://www.instagram.com/tazuki031/",
   "linkType": "instagram",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%82%81%E3%81%97%E5%B1%8B-%E3%81%9F%E3%81%A5%E3%81%8D",
   "asOf": null,
   "lat": 28.149181,
   "lng": 129.310837,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-11",
   "area": "setouchi",
   "num": 11,
   "name": "創作薬膳料理アンスリウム",
   "genre": "restaurant",
   "island": null,
   "addr": "古仁屋船津10 スリ浜鍼灸院内2F",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋船津10 スリ浜鍼灸院内2F",
   "addrNote": null,
   "tel": "090-7585-5487",
   "hours": "12:00~15:00(水・木・金のみ)",
   "holiday": "月・火・土・日曜",
   "meal": {
    "lunch": "12:00〜15:00（水・木・金）"
   },
   "price": null,
   "kw": "薬膳 ランチ",
   "url": "https://www.instagram.com/anthurium763707/",
   "linkType": "instagram",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E5%89%B5%E4%BD%9C%E8%96%AC%E8%86%B3%E6%96%99%E7%90%86%E3%82%A2%E3%83%B3%E3%82%B9%E3%83%AA%E3%82%A6%E3%83%A0",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-12",
   "area": "setouchi",
   "num": 12,
   "name": "島魚 あま海",
   "genre": "shokudo",
   "island": null,
   "addr": "大字古仁屋春日6−1",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋春日6−1",
   "addrNote": null,
   "tel": "0997-72-1280",
   "hours": "10:00~19:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "10:00〜19:00"
   },
   "price": null,
   "kw": "海鮮 刺身 魚 マグロ 丼 海鮮丼",
   "url": "https://www.amami-sakana.com/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E5%B3%B6%E9%AD%9A%E3%80%80%E3%81%82%E3%81%BE%E6%B5%B7",
   "asOf": null,
   "lat": 28.147928,
   "lng": 129.31073,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-13",
   "area": "setouchi",
   "num": 13,
   "name": "神鷹",
   "genre": "shokudo",
   "island": null,
   "addr": "大字古仁屋大湊8−14",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋大湊8−14",
   "addrNote": null,
   "tel": "0997-72-1919",
   "hours": "11:00~14:00 17:00~23:00",
   "holiday": "元旦のみ",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "島料理 定食 鍋",
   "url": "https://www.setouchi-welcome.com/spotinfo/%E7%A5%9E%E9%B7%B9",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E7%A5%9E%E9%B7%B9",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-14",
   "area": "setouchi",
   "num": 14,
   "name": "居酒屋太助",
   "genre": "izakaya",
   "island": null,
   "addr": "大字古仁屋大湊11−2",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋大湊11−2",
   "addrNote": null,
   "tel": "0997-72-2765",
   "hours": "17:30~22:30",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:30〜22:30"
   },
   "price": null,
   "kw": "黒糖焼酎 焼酎 魚 黒糖",
   "url": "https://www.setouchi-welcome.com/spotinfo/%E5%B1%85%E9%85%92%E5%B1%8B%E5%A4%AA%E5%8A%A9",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E5%B1%85%E9%85%92%E5%B1%8B%E5%A4%AA%E5%8A%A9",
   "asOf": null,
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-15",
   "area": "setouchi",
   "num": 15,
   "name": "居酒屋リッキー",
   "genre": "izakaya",
   "island": null,
   "addr": "大字古仁屋春日7−7",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋春日7−7",
   "addrNote": null,
   "tel": "0997-72-2398",
   "hours": "17:30〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜24:00"
   },
   "hoursSrc": {
    "name": "Yahoo!マップ",
    "url": "https://map.yahoo.co.jp/v3/place/ezjmnVhYb1M"
   },
   "price": null,
   "kw": "ランチ",
   "url": "https://www.setouchi-welcome.com/spotinfo/%E5%B1%85%E9%85%92%E5%B1%8B%E3%83%AA%E3%83%83%E3%82%AD%E3%83%BC",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E5%B1%85%E9%85%92%E5%B1%8B%E3%83%AA%E3%83%83%E3%82%AD%E3%83%BC",
   "asOf": "2026年12月",
   "lat": 28.148392,
   "lng": 129.310776,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-16",
   "area": "setouchi",
   "num": 16,
   "name": "リゾネッチャヴィラin嘉鉄",
   "genre": "restaurant",
   "island": null,
   "addr": "嘉鉄472-1",
   "fullAddr": "鹿児島県大島郡瀬戸内町嘉鉄472-1",
   "addrNote": null,
   "tel": "0997-76-3431",
   "hours": "ランチ 土・日・祝 11:30〜15:00／夕食 18:00〜22:00（L.O.21:30）",
   "holiday": null,
   "meal": {
    "lunch": "11:30〜15:00（土・日・祝）",
    "dinner": "18:00〜22:00"
   },
   "hoursSrc": {
    "name": "リゾネッチャヴィラ・イン・嘉鉄 レストランのページ",
    "url": "https://www.resonecchavilla.com/restaurant"
   },
   "price": null,
   "kw": null,
   "url": "https://www.resonecchavilla.com/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%83%AA%E3%82%BE%E3%83%8D%E3%83%83%E3%83%81%E3%83%A3%E3%83%B4%E3%82%A3%E3%83%A9in%E5%98%89%E9%89%84",
   "asOf": "2026年12月",
   "lat": 28.141426,
   "lng": 129.343277,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-17",
   "area": "setouchi",
   "num": 17,
   "name": "ヨルノおばんざい",
   "genre": "izakaya",
   "island": null,
   "addr": "阿木名482",
   "fullAddr": "鹿児島県大島郡瀬戸内町阿木名482",
   "addrNote": null,
   "tel": "090-9865-2480",
   "hours": "木・金・土 17:00〜22:00（居酒屋）",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜22:00（木・金・土）"
   },
   "price": null,
   "kw": "テイクアウト おばんざい",
   "url": "https://www.instagram.com/yoruno_obanzai?utm_medium=copy_link",
   "linkType": "instagram",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%83%A8%E3%83%AB%E3%83%8E%E3%81%8A%E3%81%B0%E3%82%93%E3%81%96%E3%81%84",
   "asOf": null,
   "lat": 28.17498,
   "lng": 129.327271,
   "geoLevel": "village"
  },
  {
   "id": "rito-2",
   "area": "rito",
   "num": 2,
   "name": "庭園カフェ",
   "genre": "cafe",
   "island": "加計呂麻島",
   "addr": "西阿室77",
   "fullAddr": "鹿児島県大島郡瀬戸内町西阿室77",
   "addrNote": null,
   "tel": "090-4397-0603",
   "hours": "11:45~18:00(ラストオーダー17:30)",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:45〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://kakeromateienkafe-77.amebaownd.com/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E5%BA%AD%E5%9C%92%E3%82%AB%E3%83%95%E3%82%A7",
   "asOf": null,
   "lat": 28.117949,
   "lng": 129.226395,
   "geoLevel": "village"
  },
  {
   "id": "rito-4",
   "area": "rito",
   "num": 4,
   "name": "たこ焼き・定食 かなめちゃん",
   "genre": "shokudo",
   "island": "加計呂麻島",
   "addr": "大字諸鈍344",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字諸鈍344",
   "addrNote": null,
   "tel": "0997-76-0132",
   "hours": "11:00~14:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": "そば 定食 ランチ たこ焼き",
   "url": "https://www.facebook.com/kakeroma.kanamechan/",
   "linkType": "facebook",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%9F%E3%81%93%E7%84%BC%E3%81%8D%E3%83%BB%E5%AE%9A%E9%A3%9F-%E3%81%8B%E3%81%AA%E3%82%81%E3%81%A1%E3%82%83%E3%82%93",
   "asOf": null,
   "lat": 28.082241,
   "lng": 129.329758,
   "geoLevel": "village"
  },
  {
   "id": "rito-5",
   "area": "rito",
   "num": 5,
   "name": "太陽の島カフェ",
   "genre": "cafe",
   "island": "加計呂麻島",
   "addr": "薩川",
   "fullAddr": "鹿児島県大島郡瀬戸内町薩川",
   "addrNote": null,
   "tel": "090-3597-8440",
   "hours": "11:30〜15:00",
   "holiday": "水・木",
   "meal": {
    "lunch": "11:30〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.setouchi-welcome.com/spotinfo/%E5%A4%AA%E9%99%BD%E3%81%AE%E5%B3%B6%E3%82%AB%E3%83%95%E3%82%A7",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E5%A4%AA%E9%99%BD%E3%81%AE%E5%B3%B6%E3%82%AB%E3%83%95%E3%82%A7",
   "asOf": null,
   "lat": 28.177416,
   "lng": 129.202469,
   "geoLevel": "village"
  },
  {
   "id": "rito-6",
   "area": "rito",
   "num": 6,
   "name": "うさぶれ（徳浜休憩所）",
   "genre": "shokudo",
   "island": "加計呂麻島",
   "addr": "諸鈍1161−2",
   "fullAddr": "鹿児島県大島郡瀬戸内町諸鈍1161−2",
   "addrNote": null,
   "tel": "090-6737-0465",
   "hours": "10:00~16:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "10:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.setouchi-welcome.com/spotinfo/%E3%81%86%E3%81%95%E3%81%B6%E3%82%8C%EF%BC%88%E5%BE%B3%E6%B5%9C%E4%BC%91%E6%86%A9%E6%89%80%EF%BC%89",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%86%E3%81%95%E3%81%B6%E3%82%8C%EF%BC%88%E5%BE%B3%E6%B5%9C%E4%BC%91%E6%86%A9%E6%89%80%EF%BC%89",
   "asOf": null,
   "lat": 28.082241,
   "lng": 129.329758,
   "geoLevel": "village"
  },
  {
   "id": "rito-7",
   "area": "rito",
   "num": 7,
   "name": "tiki cafe",
   "genre": "cafe",
   "island": "加計呂麻島",
   "addr": "須子茂121",
   "fullAddr": "鹿児島県大島郡瀬戸内町須子茂121",
   "addrNote": null,
   "tel": "090-5686-1058",
   "hours": "ランチは予約制（前日までに電話で予約）",
   "holiday": "月曜〜金曜（土・日のみ営業）",
   "meal": {
    "lunch": "予約制（前日までに電話）"
   },
   "price": null,
   "kw": "ケーキ 弁当 ランチ",
   "url": "https://www.instagram.com/tiki_cafe_mochiko",
   "linkType": "instagram",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/tiki-cafe",
   "asOf": null,
   "lat": 28.148466,
   "lng": 129.21286,
   "geoLevel": "village"
  },
  {
   "id": "rito-8",
   "area": "rito",
   "num": 8,
   "name": "はまのお店",
   "genre": "shokudo",
   "island": "加計呂麻島",
   "addr": "大字実久88",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字実久88",
   "addrNote": null,
   "tel": "080-1767-0075",
   "hours": null,
   "holiday": "月曜日",
   "price": null,
   "kw": "カレー 焼き鳥 定食",
   "url": "https://www.setouchi-welcome.com/spotinfo/%E3%81%AF%E3%81%BE%E3%81%AE%E3%81%8A%E5%BA%97",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%AF%E3%81%BE%E3%81%AE%E3%81%8A%E5%BA%97",
   "asOf": null,
   "lat": 28.173931,
   "lng": 129.190369,
   "geoLevel": "village"
  },
  {
   "id": "rito-9",
   "area": "rito",
   "num": 9,
   "name": "かけろまカフェ",
   "genre": "cafe",
   "island": "加計呂麻島",
   "addr": "大字諸鈍316",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字諸鈍316",
   "addrNote": null,
   "tel": "0997-76-0676",
   "hours": "11:00~16:30(LO16:00)",
   "holiday": "年末年始・豊年祭など集落の行事の日",
   "meal": {
    "lunch": "11:00〜16:30"
   },
   "price": "ベーグルサンドのセット 800円、おにぎりのセット 500円、お菓子 250円",
   "kw": "ベーグル",
   "url": "https://kakeromacafe.jimdofree.com/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%8B%E3%81%91%E3%82%8D%E3%81%BE%E3%82%AB%E3%83%95%E3%82%A7",
   "asOf": null,
   "lat": 28.082241,
   "lng": 129.329758,
   "geoLevel": "village"
  },
  {
   "id": "rito-10",
   "area": "rito",
   "num": 10,
   "name": "marsa-jam",
   "genre": "cafe",
   "island": "加計呂麻島",
   "addr": "嘉入231",
   "fullAddr": "鹿児島県大島郡瀬戸内町嘉入231",
   "addrNote": null,
   "tel": "070-4405-6203",
   "hours": "要確認（2026年6月から昼の営業はしばらく休みと公式のお知らせ）",
   "holiday": null,
   "price": "パンとスープのランチ 1,500円",
   "kw": "パン ランチ",
   "url": "https://www.marsa-jam.com/",
   "linkType": "official",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/marsa-jam",
   "asOf": null,
   "lat": 28.137568,
   "lng": 129.225403,
   "geoLevel": "village",
   "hoursSrc": {
    "name": "公式サイト",
    "url": "https://www.marsa-jam.com/"
   }
  },
  {
   "id": "rito-11",
   "area": "rito",
   "num": 11,
   "name": "お食事処もっか",
   "genre": "shokudo",
   "island": "加計呂麻島",
   "addr": "西阿室",
   "fullAddr": "鹿児島県大島郡瀬戸内町西阿室",
   "addrNote": null,
   "tel": "070-2829-9984",
   "hours": "昼 11:00〜／夜 18:30〜（ランチは前日までの予約が必要な時期あり）",
   "holiday": "火曜日、日曜夜",
   "meal": {
    "lunch": "11:00〜",
    "dinner": "18:30〜"
   },
   "price": null,
   "kw": "ランチ",
   "url": "https://www.setouchi-welcome.com/spotinfo/%E3%81%8A%E9%A3%9F%E4%BA%8B%E5%87%A6%E3%82%82%E3%81%A3%E3%81%8B",
   "linkType": "sw",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E3%81%8A%E9%A3%9F%E4%BA%8B%E5%87%A6%E3%82%82%E3%81%A3%E3%81%8B",
   "asOf": null,
   "lat": 28.117949,
   "lng": 129.226395,
   "geoLevel": "village"
  },
  {
   "id": "rito-12",
   "area": "rito",
   "num": 12,
   "name": "一心庵",
   "genre": "shokudo",
   "island": "加計呂麻島",
   "addr": "大字於斉",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字於斉",
   "addrNote": null,
   "tel": "090-7982-8722(中原)",
   "hours": "5月中旬~10月末 土・日・祝日11:00~14:00",
   "holiday": "平日",
   "meal": {
    "lunch": "11:00〜14:00（5月中旬〜10月末の土・日・祝日）"
   },
   "price": null,
   "kw": "そば",
   "url": "https://www.facebook.com/%E3%81%9D%E3%81%B0%E5%87%A6-%E5%A5%84%E7%BE%8E%E5%8A%A0%E8%A8%88%E5%91%82%E9%BA%BB%E5%B3%B6%E4%B8%80%E5%BF%83%E5%BA%B5-354774344697161/",
   "linkType": "facebook",
   "src": [
    "sw"
   ],
   "srcPage": "https://www.setouchi-welcome.com/spotinfo/%E4%B8%80%E5%BF%83%E5%BA%B5",
   "asOf": null,
   "lat": 28.110359,
   "lng": 129.257599,
   "geoLevel": "village"
  },
  {
   "id": "naze-46",
   "area": "naze",
   "num": 46,
   "name": "ふぐ寝太蔵",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町6-7",
   "fullAddr": "鹿児島県奄美市名瀬金久町6-7",
   "addrNote": null,
   "tel": "0997-53-1666",
   "hours": "18:00〜22:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": "ろばた焼き ふぐ料理 海鮮 島料理",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004549/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/kagoshima/A4605/A460502/46004549/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/kagoshima/A4605/A460502/46004549/"
   },
   "lat": 28.380894,
   "lng": 129.491684,
   "geoLevel": "block"
  },
  {
   "id": "naze-47",
   "area": "naze",
   "num": 47,
   "name": "あ～屋",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町19-17",
   "fullAddr": "鹿児島県奄美市名瀬港町19-17",
   "addrNote": null,
   "tel": "0997-54-1455",
   "hours": "17:00〜21:00",
   "holiday": "月曜日",
   "meal": {
    "dinner": "17:00〜21:00"
   },
   "price": null,
   "kw": "家庭料理 島料理 黒糖焼酎",
   "url": "https://www.a-ya-amami.com/",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ003473537/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "ホットペッパー",
    "url": "https://www.hotpepper.jp/strJ003473537/"
   },
   "lat": 28.379742,
   "lng": 129.496201,
   "geoLevel": "block"
  },
  {
   "id": "naze-48",
   "area": "naze",
   "num": 48,
   "name": "呑み処 官兵衛",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町14-15",
   "fullAddr": "鹿児島県奄美市名瀬入舟町14-15",
   "addrNote": null,
   "tel": "0997-54-1288",
   "hours": "17:00〜22:00",
   "holiday": "水曜日",
   "meal": {
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": "島豚料理 郷土料理",
   "url": "https://nomidokoro-kanbe.com/",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ004558345/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "ホットペッパー",
    "url": "https://www.hotpepper.jp/strJ004558345/"
   },
   "lat": 28.380938,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-49",
   "area": "naze",
   "num": 49,
   "name": "島の伊酒屋 いっさごれ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬幸町3-11",
   "fullAddr": "鹿児島県奄美市名瀬幸町3-11",
   "addrNote": null,
   "tel": "0997-54-2575",
   "hours": "17:30〜23:00（料理L.O.22:00、ドリンクL.O.22:30）／火〜土は昼 11:30〜15:00（L.O.14:30）も営業",
   "holiday": "なし",
   "meal": {
    "lunch": "11:30〜15:00",
    "dinner": "17:30〜23:00"
   },
   "price": null,
   "kw": "創作料理 島野菜 海鮮 地酒",
   "url": "https://www.hotpepper.jp/strJ003473153/",
   "linkType": "hotpepper",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ003473153/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "ホットペッパー",
    "url": "https://www.hotpepper.jp/strJ003473153/"
   },
   "lat": 28.379795,
   "lng": 129.493973,
   "geoLevel": "block"
  },
  {
   "id": "naze-50",
   "area": "naze",
   "num": 50,
   "name": "奄美大島料理 かめ",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬金久町2-13 森山ビル1F(101)",
   "fullAddr": "鹿児島県奄美市名瀬金久町2-13 森山ビル1F(101)",
   "addrNote": null,
   "tel": "0997-57-1222",
   "hours": "16:00〜24:00（料理L.O.23:00／ドリンクL.O.23:30）",
   "holiday": "不定休",
   "meal": {
    "dinner": "16:00〜24:00"
   },
   "price": null,
   "kw": "島料理 奄美の地ビール 黒糖焼酎 イノシシ料理",
   "url": "https://munkame.jp",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013814/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013814/"
   },
   "lat": 28.380152,
   "lng": 129.492508,
   "geoLevel": "block"
  },
  {
   "id": "naze-51",
   "area": "naze",
   "num": 51,
   "name": "焼鳥 鳥重",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町8-6",
   "fullAddr": "鹿児島県奄美市名瀬金久町8-6",
   "addrNote": null,
   "tel": "0997-52-7022",
   "hours": "月〜土・祝 18:00〜23:00（21:00までに入店）",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": "焼き鳥 黒さつま鶏 備長炭 おまかせ",
   "url": "https://www.instagram.com/yakitori_torishige_amami/",
   "linkType": "instagram",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://award.tabelog.com/hyakumeiten/yakitori_west",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ 焼き鳥 WEST 百名店 2026",
    "url": "https://award.tabelog.com/hyakumeiten/yakitori_west"
   },
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  },
  {
   "id": "naze-52",
   "area": "naze",
   "num": 52,
   "name": "焼鳥 壱番",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町17-1",
   "fullAddr": "鹿児島県奄美市名瀬入舟町17-1",
   "addrNote": null,
   "tel": "0997-58-8228",
   "hours": "17:00〜24:00",
   "holiday": null,
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": "焼き鳥",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016070/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016070/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016070/"
   },
   "lat": 28.38077,
   "lng": 129.492584,
   "geoLevel": "block"
  },
  {
   "id": "naze-53",
   "area": "naze",
   "num": 53,
   "name": "居酒屋 いっぱい",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町11-2",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-2",
   "addrNote": null,
   "tel": "0997-53-0015",
   "hours": "17:00〜翌2:30",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜翌2:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004684/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004684/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004684/"
   },
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block"
  },
  {
   "id": "naze-54",
   "area": "naze",
   "num": 54,
   "name": "焼酎Dining SAKE工房 心",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町18-9",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-9",
   "addrNote": null,
   "tel": "080-3988-1081",
   "hours": "18:00〜23:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": "黒糖焼酎 刺身 創作料理",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016554/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016554/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016554/"
   },
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-55",
   "area": "naze",
   "num": 55,
   "name": "えじ亭",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-13 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-13 1F",
   "addrNote": null,
   "tel": "0997-54-1472",
   "hours": "18:00〜23:30",
   "holiday": "火曜日",
   "meal": {
    "dinner": "18:00〜23:30"
   },
   "price": null,
   "kw": "刺身 焼き鳥 唐揚げ",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012315/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012315/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012315/"
   },
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-56",
   "area": "naze",
   "num": 56,
   "name": "キッチンバー てげてげ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-2 屋仁川ビル2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-2 屋仁川ビル2F",
   "addrNote": null,
   "tel": "0997-53-9029",
   "hours": "18:00〜翌2:00（L.O.1:00）",
   "holiday": "木曜日",
   "meal": {
    "dinner": "18:00〜翌2:00"
   },
   "price": null,
   "kw": "豚足 島の刺身 黒豚",
   "url": "http://kitchenbartegetege.favy.jp/",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013992/dtlrvwlst/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013992/dtlrvwlst/"
   },
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-57",
   "area": "naze",
   "num": 57,
   "name": "居酒屋FISH",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町6-25",
   "fullAddr": "鹿児島県奄美市名瀬港町6-25",
   "addrNote": null,
   "tel": "0997-58-8607",
   "hours": "17:00〜22:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": "海鮮 刺身盛り 個室",
   "url": "https://www.piscis.jp/",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://r.gnavi.co.jp/fc5b600/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "ぐるなび",
    "url": "https://r.gnavi.co.jp/fc5b600/"
   },
   "lat": 28.380806,
   "lng": 129.495224,
   "geoLevel": "block"
  },
  {
   "id": "naze-58",
   "area": "naze",
   "num": 58,
   "name": "煮込料理 ゆらい処",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬入舟町18-28",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-28",
   "addrNote": null,
   "tel": "0997-52-7008",
   "hours": "月〜土 18:00〜23:00／日 18:00〜22:00",
   "holiday": "無休",
   "price": null,
   "kw": "郷土料理 島料理 豚の角煮 油そうめん",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004536/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004536/",
   "asOf": "2026年12月",
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "食べログ（英語版）",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004536/"
   },
   "meal": {
    "dinner": "18:00〜23:00、18:00〜22:00"
   }
  },
  {
   "id": "naze-59",
   "area": "naze",
   "num": 59,
   "name": "TIDA PARAISO（ティダ パライソ）",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町18-3",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-3",
   "addrNote": null,
   "tel": "090-7878-6022",
   "hours": "火〜土 12:00〜14:30、18:00〜23:30／日 13:00〜20:30",
   "holiday": "月曜",
   "meal": {
    "lunch": "12:00〜14:30（火〜土）、13:00〜（日）",
    "dinner": "18:00〜23:30（火〜土）、〜20:30（日）"
   },
   "price": null,
   "kw": "スペイン料理 パエリア ワイン カクテル",
   "url": "https://keniwakiri1028.wixsite.com/tidaparaiso",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016056/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "公式サイト",
    "url": "https://keniwakiri1028.wixsite.com/tidaparaiso"
   },
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-60",
   "area": "naze",
   "num": 60,
   "name": "島酒場 黒潮",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町11-13 ラファイエビル1F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町11-13 ラファイエビル1F",
   "addrNote": null,
   "tel": "0997-69-3530",
   "hours": "11:30〜14:00／17:30〜24:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "17:30〜24:00"
   },
   "price": null,
   "kw": "島料理 油そうめん 海鮮",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013822/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013822/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013822/"
   },
   "lat": 28.380882,
   "lng": 129.493469,
   "geoLevel": "block"
  },
  {
   "id": "naze-61",
   "area": "naze",
   "num": 61,
   "name": "優歩",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町16-16",
   "fullAddr": "鹿児島県奄美市名瀬金久町16-16",
   "addrNote": null,
   "tel": "0997-53-1585",
   "hours": "18:00〜22:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": "創作料理 和食 日本酒 島食材",
   "url": "https://www.hotpepper.jp/strJ000792589/",
   "linkType": "hotpepper",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://www.hotpepper.jp/strJ000792589/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "ホットペッパー",
    "url": "https://www.hotpepper.jp/strJ000792589/"
   },
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block"
  },
  {
   "id": "naze-62",
   "area": "naze",
   "num": 62,
   "name": "島唄・島料理 ならびや",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬金久町4-15 朝の海ビル1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-15 朝の海ビル1F",
   "addrNote": null,
   "tel": "0997-54-5555",
   "hours": "18:00〜23:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": "島唄 島料理 黒糖焼酎 飲み放題コース",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014943/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/kagoshima/A4605/A460502/46014943/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/kagoshima/A4605/A460502/46014943/"
   },
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-63",
   "area": "naze",
   "num": 63,
   "name": "奄美料理 黒酎ダイニング 纏（マトイ）",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町14-3 大潮ビル1F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町14-3 大潮ビル1F",
   "addrNote": null,
   "tel": "0997-58-8809",
   "hours": "17:00〜24:00（L.O.23:00）",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": "奄美料理 黒糖焼酎 刺身 海鮮",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014747/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014747/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014747/"
   },
   "lat": 28.380938,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-64",
   "area": "naze",
   "num": 64,
   "name": "あまみの魚たち",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬石橋町4-16",
   "fullAddr": "鹿児島県奄美市名瀬石橋町4-16",
   "addrNote": null,
   "tel": "050-5890-9546",
   "hours": "18:30〜22:00（L.O. 21:30）",
   "holiday": "水・日曜",
   "price": null,
   "kw": "海鮮 鮮魚 おまかせコース 完全予約制",
   "url": "https://www.instagram.com/amaminosakana/",
   "linkType": "instagram",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011766/",
   "asOf": "2026年12月",
   "lat": 28.375637,
   "lng": 129.498322,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "食べログ（英語版）",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011766/"
   },
   "meal": {
    "dinner": "18:30〜22:00"
   }
  },
  {
   "id": "naze-65",
   "area": "naze",
   "num": 65,
   "name": "心機一転",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町16-7",
   "fullAddr": "鹿児島県奄美市名瀬金久町16-7",
   "addrNote": null,
   "tel": "070-4423-1446",
   "hours": "18:00〜翌0:00（L.O. 23:00）",
   "holiday": "水曜",
   "price": null,
   "kw": "焼き鳥 刺身 日本酒",
   "url": "https://www.shinkiitten-amami.com/",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/kagoshima/A4605/A460502/46013655/dtlrvwlst/",
   "asOf": "2026年12月",
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "屋仁川 心機一転 公式サイト",
    "url": "https://www.shinkiitten-amami.com/"
   },
   "meal": {
    "dinner": "18:00〜0:00"
   }
  },
  {
   "id": "naze-66",
   "area": "naze",
   "num": 66,
   "name": "奄美水産 海鮮ごっぱち",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町8-8",
   "fullAddr": "鹿児島県奄美市名瀬入舟町8-8",
   "addrNote": null,
   "tel": "0997-69-3958",
   "hours": "11:00〜14:00（L.O.13:30）、16:30〜22:00（L.O.21:30）",
   "holiday": "なし（年末年始休あり）",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "16:30〜22:00"
   },
   "price": null,
   "kw": "海鮮 刺身 まぐろ ランチ",
   "url": "https://amami58gp.com/kaisen-58-2/",
   "linkType": "official",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015732/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015732/"
   },
   "lat": 28.381847,
   "lng": 129.492691,
   "geoLevel": "block"
  },
  {
   "id": "naze-67",
   "area": "naze",
   "num": 67,
   "name": "小料理 木の花",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町16-3 久礼ビル",
   "fullAddr": "鹿児島県奄美市名瀬入舟町16-3 久礼ビル",
   "addrNote": null,
   "tel": "0997-53-6657",
   "hours": "18:00〜23:00（翌1:00までと書いている掲載サイトもあり）",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": "魚介 奄美家庭料理 焼酎",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006348/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006348/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006348/"
   },
   "lat": 28.38117,
   "lng": 129.492371,
   "geoLevel": "block"
  },
  {
   "id": "naze-68",
   "area": "naze",
   "num": 68,
   "name": "居酒屋 ひょうたん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬朝日町8-20",
   "fullAddr": "鹿児島県奄美市名瀬朝日町8-20",
   "addrNote": null,
   "tel": "0997-54-1888",
   "hours": "17:30〜24:00（日曜は〜23:00）",
   "holiday": "水曜日",
   "meal": {
    "dinner": "17:30〜24:00"
   },
   "price": null,
   "kw": "刺身 揚げ物",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004893/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004893/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004893/"
   },
   "lat": 28.394979,
   "lng": 129.52655,
   "geoLevel": "block"
  },
  {
   "id": "naze-69",
   "area": "naze",
   "num": 69,
   "name": "酒呑家 さいさい",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町7-1 第2白濱ビル",
   "fullAddr": "鹿児島県奄美市名瀬金久町7-1 第2白濱ビル",
   "addrNote": null,
   "tel": "0997-54-4748",
   "hours": "17:30〜24:00（L.O.料理23:00・ドリンク23:30）",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜24:00"
   },
   "price": null,
   "kw": "海鮮 おでん もつ煮 黒糖焼酎",
   "url": "https://www.facebook.com/100054482049982/",
   "linkType": "facebook",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46019132/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46019132/"
   },
   "lat": 28.380447,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-70",
   "area": "naze",
   "num": 70,
   "name": "わとわ 奄美店",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町14-1 アメリカンハウスビル1F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町14-1 アメリカンハウスビル1F",
   "addrNote": null,
   "tel": "080-6665-3255",
   "hours": "18:00〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": "創作料理 島料理 黒糖焼酎 カクテル",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014952/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014952/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014952/"
   },
   "lat": 28.380938,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-71",
   "area": "naze",
   "num": 71,
   "name": "炭焼 心粋 -KOIKI-",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町12-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町12-1",
   "addrNote": null,
   "tel": "080-9100-5080",
   "hours": "18:00〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": "焼き鳥 炭火焼 焼酎",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012633/",
   "linkType": "tabelog",
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012633/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012633/"
   },
   "lat": 28.38072,
   "lng": 129.491333,
   "geoLevel": "block"
  },
  {
   "id": "naze-72",
   "area": "naze",
   "num": 72,
   "name": "郷土炉端 みず季",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬金久町4-6",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-6",
   "addrNote": null,
   "tel": "0997-58-8612",
   "hours": "17:00〜23:00（L.O.料理22:00・ドリンク22:30）",
   "holiday": "日曜日（祝日の場合は翌日）",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "郷土料理 島豚しゃぶしゃぶ 炉端 黒糖焼酎",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016987/",
   "linkType": "tabelog",
   "src": [
    "web"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016987/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016987/"
   },
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-73",
   "area": "naze",
   "num": 73,
   "name": "串味屋",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町17-10",
   "fullAddr": "鹿児島県奄美市名瀬金久町17-10",
   "addrNote": null,
   "tel": "0997-69-3218",
   "hours": "17:00〜22:30",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜22:30"
   },
   "price": null,
   "kw": "串焼き もつ煮",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012282/",
   "linkType": "tabelog",
   "src": [
    "web"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012282/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012282/"
   },
   "lat": 28.379089,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-74",
   "area": "naze",
   "num": 74,
   "name": "日本酒と肴 みや川",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬伊津部町10-13",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町10-13",
   "addrNote": null,
   "tel": "0997-58-8537",
   "hours": "月・水〜日・祝 18:00〜22:00（L.O.21:00）",
   "holiday": "火曜日",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.sakesakanamiyagawa.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014793/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014793/"
   },
   "lat": 28.378716,
   "lng": 129.49675,
   "geoLevel": "block"
  },
  {
   "id": "naze-75",
   "area": "naze",
   "num": 75,
   "name": "パスタン 奄美大島本店",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町4-1 アーバンボックス 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-1 アーバンボックス 2F",
   "addrNote": null,
   "tel": "0997-69-4944",
   "hours": "火〜木 19:00〜翌3:00（L.O.翌2:00）／金・土・祝 11:30〜14:15、19:00〜翌3:00（L.O.翌2:00）／日 11:30〜14:15、19:00〜24:00（L.O.23:00）",
   "holiday": "月曜",
   "meal": {
    "lunch": "11:30〜14:15（金・土・日・祝）",
    "dinner": "19:00〜翌3:00／日曜は19:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://amami-passetemps.com/amami/index.html",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46009729/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "公式サイト",
    "url": "https://amami-passetemps.com/amami/index.html"
   },
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-76",
   "area": "naze",
   "num": 76,
   "name": "炭焼き酒場てんてん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-7 益島ビル 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-7 益島ビル 2F",
   "addrNote": null,
   "tel": "0997-58-8998",
   "hours": "火〜金・祝前日・祝後日 18:00〜翌1:00（L.O.料理24:00、ドリンク24:30）／土・日・祝 12:00〜翌1:00（L.O.料理24:00、ドリンク24:30）",
   "holiday": "月曜日（営業する場合あり）",
   "meal": {
    "lunch": "12:00〜翌1:00",
    "dinner": "18:00〜翌1:00／12:00〜翌1:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.instagram.com/amami.sakaba.tenten/",
   "linkType": "instagram",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017347/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017347/"
   },
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-77",
   "area": "naze",
   "num": 77,
   "name": "GARDEN",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町16-8",
   "fullAddr": "鹿児島県奄美市名瀬入舟町16-8",
   "addrNote": null,
   "tel": "070-1184-0905",
   "hours": "火〜日・祝・祝前日・祝後日 18:00〜22:00（L.O.21:00）",
   "holiday": "月曜日（休日は変動あり）",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018479/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018479/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018479/"
   },
   "lat": 28.38117,
   "lng": 129.492371,
   "geoLevel": "block"
  },
  {
   "id": "naze-78",
   "area": "naze",
   "num": 78,
   "name": "恵び寿",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町2-14",
   "fullAddr": "鹿児島県奄美市名瀬金久町2-14",
   "addrNote": null,
   "tel": "050-8883-6603",
   "hours": "17:00〜22:00（L.O.21:30）",
   "holiday": null,
   "meal": {
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017931/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017931/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017931/"
   },
   "lat": 28.380152,
   "lng": 129.492508,
   "geoLevel": "block"
  },
  {
   "id": "naze-79",
   "area": "naze",
   "num": 79,
   "name": "せつ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-9",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-9",
   "addrNote": null,
   "tel": "0997-53-2828",
   "hours": null,
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004565/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004565/",
   "asOf": "2026年12月",
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-80",
   "area": "naze",
   "num": 80,
   "name": "四川",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町15-10",
   "fullAddr": "鹿児島県奄美市名瀬金久町15-10",
   "addrNote": null,
   "tel": "0997-53-9030",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004564/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004564/",
   "asOf": "2026年12月",
   "lat": 28.380095,
   "lng": 129.491287,
   "geoLevel": "block"
  },
  {
   "id": "naze-81",
   "area": "naze",
   "num": 81,
   "name": "居酒屋 炭や",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-11 ママ商事ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-11 ママ商事ビル 1F",
   "addrNote": null,
   "tel": "0997-53-2235",
   "hours": "17:00〜24:00",
   "holiday": null,
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002381/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002381/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002381/"
   },
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-82",
   "area": "naze",
   "num": 82,
   "name": "虎之臣 奄美大島",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-7 益島第2金久ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-7 益島第2金久ビル 1F",
   "addrNote": null,
   "tel": "080-1744-7950",
   "hours": "17:00〜翌0:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜翌0:00"
   },
   "price": null,
   "kw": null,
   "url": "http://www.office-tora.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013539/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "Office TORA（運営会社）公式サイト",
    "url": "http://www.office-tora.com/"
   },
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-83",
   "area": "naze",
   "num": 83,
   "name": "めし処 膳",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町4-21 久保薬局ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬港町4-21 久保薬局ビル 1F",
   "addrNote": null,
   "tel": "0997-58-8433",
   "hours": "月・木〜日 11:00〜15:00、18:00〜21:00",
   "holiday": "火曜日、水曜日",
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017816/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017816/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017816/"
   },
   "lat": 28.37986,
   "lng": 129.494919,
   "geoLevel": "block"
  },
  {
   "id": "naze-84",
   "area": "naze",
   "num": 84,
   "name": "居酒屋 凪人",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町9-42",
   "fullAddr": "鹿児島県奄美市名瀬柳町9-42",
   "addrNote": null,
   "tel": null,
   "hours": "17:30〜22:30",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017302/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017302/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017302/"
   },
   "lat": 28.379732,
   "lng": 129.490723,
   "geoLevel": "block"
  },
  {
   "id": "naze-85",
   "area": "naze",
   "num": 85,
   "name": "美味彩々 奄美華吉",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町17-14 2F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町17-14 2F",
   "addrNote": null,
   "tel": null,
   "hours": "月〜木・日 17:30〜24:00／金・土 17:30〜翌3:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜24:00／17:30〜翌3:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014465/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014465/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014465/"
   },
   "lat": 28.38077,
   "lng": 129.492584,
   "geoLevel": "block"
  },
  {
   "id": "naze-86",
   "area": "naze",
   "num": 86,
   "name": "炭火ももやき 風来坊",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町7-3",
   "fullAddr": "鹿児島県奄美市名瀬金久町7-3",
   "addrNote": null,
   "tel": "0997-54-3934",
   "hours": "月〜土 17:00〜23:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011531/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011531/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011531/"
   },
   "lat": 28.380447,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-87",
   "area": "naze",
   "num": 87,
   "name": "わさもん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-2",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-2",
   "addrNote": null,
   "tel": "0997-69-3688",
   "hours": "月〜土 18:00〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013224/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013224/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013224/"
   },
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-88",
   "area": "naze",
   "num": 88,
   "name": "ゆらい処しげや",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町16-7",
   "fullAddr": "鹿児島県奄美市名瀬金久町16-7",
   "addrNote": null,
   "tel": null,
   "hours": "月〜土 17:30〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:30〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012164/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012164/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012164/"
   },
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block"
  },
  {
   "id": "naze-89",
   "area": "naze",
   "num": 89,
   "name": "優しい時間",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬末広町1-9",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-9",
   "addrNote": null,
   "tel": "0997-69-3880",
   "hours": "11:30〜14:00、19:00〜24:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "19:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014957/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014957/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014957/"
   },
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-90",
   "area": "naze",
   "num": 90,
   "name": "焼坊主",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-14",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-14",
   "addrNote": null,
   "tel": "0997-53-1566",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004566/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004566/",
   "asOf": "2026年12月",
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-91",
   "area": "naze",
   "num": 91,
   "name": "やーまん酒場 串魂",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-10",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-10",
   "addrNote": null,
   "tel": "0997-69-3618",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011824/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011824/",
   "asOf": "2026年12月",
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-92",
   "area": "naze",
   "num": 92,
   "name": "小料理 一力",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町11-6",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-6",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017471/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017471/",
   "asOf": "2026年12月",
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block"
  },
  {
   "id": "naze-93",
   "area": "naze",
   "num": 93,
   "name": "居酒屋 喜楽",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町4-6",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-6",
   "addrNote": null,
   "tel": "0997-54-1843",
   "hours": "18:00〜24:00",
   "holiday": "不定休（要電話確認）",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004489/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004489/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004489/"
   },
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-94",
   "area": "naze",
   "num": 94,
   "name": "リストランテ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町7-6 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町7-6 2F",
   "addrNote": null,
   "tel": "0997-52-0115",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004889/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004889/",
   "asOf": "2026年12月",
   "lat": 28.380447,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-95",
   "area": "naze",
   "num": 95,
   "name": "炭火焼とり あさ乃",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町11-25 2F",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-25 2F",
   "addrNote": null,
   "tel": "0997-58-5556",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017579/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017579/",
   "asOf": "2026年12月",
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block"
  },
  {
   "id": "naze-96",
   "area": "naze",
   "num": 96,
   "name": "居酒家 そばくろう",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬浦上町56-3",
   "fullAddr": "鹿児島県奄美市名瀬浦上町56-3",
   "addrNote": null,
   "tel": "0997-54-3148",
   "hours": null,
   "holiday": "火曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004717/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004717/",
   "asOf": "2026年12月",
   "lat": 28.393429,
   "lng": 129.533829,
   "geoLevel": "village"
  },
  {
   "id": "naze-97",
   "area": "naze",
   "num": 97,
   "name": "居酒屋 もず",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-14 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-14 1F",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018302/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018302/",
   "asOf": "2026年12月",
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-98",
   "area": "naze",
   "num": 98,
   "name": "居酒屋いっちゃん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町1-9 アレイビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町1-9 アレイビル 1F",
   "addrNote": null,
   "tel": "090-4354-0208",
   "hours": "17:30〜23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012070/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012070/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012070/"
   },
   "lat": 28.38125,
   "lng": 129.493912,
   "geoLevel": "block"
  },
  {
   "id": "naze-99",
   "area": "naze",
   "num": 99,
   "name": "居酒屋 たか",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬大熊2-2",
   "fullAddr": "鹿児島県奄美市名瀬大熊2-2",
   "addrNote": null,
   "tel": "0997-53-7872",
   "hours": "月〜土 17:00〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000822/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000822/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46000822/"
   },
   "lat": 28.413351,
   "lng": 129.519318,
   "geoLevel": "village"
  },
  {
   "id": "naze-100",
   "area": "naze",
   "num": 100,
   "name": "あじゅの店",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬有屋町13-1",
   "fullAddr": "鹿児島県奄美市名瀬有屋町13-1",
   "addrNote": null,
   "tel": "090-2495-7214",
   "hours": "17:00〜23:00（L.O.22:30）",
   "holiday": null,
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017356/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017356/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017356/"
   },
   "lat": 28.393974,
   "lng": 129.52858,
   "geoLevel": "block"
  },
  {
   "id": "naze-101",
   "area": "naze",
   "num": 101,
   "name": "小料理 きんすい",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町8-1",
   "fullAddr": "鹿児島県奄美市名瀬柳町8-1",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018644/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018644/",
   "asOf": "2026年12月",
   "lat": 28.379505,
   "lng": 129.49028,
   "geoLevel": "block"
  },
  {
   "id": "naze-102",
   "area": "naze",
   "num": 102,
   "name": "つぼ八 あまみ店",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町7-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町7-1",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006247/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006247/",
   "asOf": "2026年12月",
   "lat": 28.380447,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-103",
   "area": "naze",
   "num": 103,
   "name": "串とん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬真名津町4-55",
   "fullAddr": "鹿児島県奄美市名瀬真名津町4-55",
   "addrNote": null,
   "tel": "0997-52-7120",
   "hours": "17:00〜翌1:00頃",
   "holiday": "年中無休",
   "meal": {
    "dinner": "17:00〜翌1:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004661/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004661/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004661/"
   },
   "lat": 28.367172,
   "lng": 129.498505,
   "geoLevel": "block"
  },
  {
   "id": "naze-104",
   "area": "naze",
   "num": 104,
   "name": "常夏倶楽部",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町9-13",
   "fullAddr": "鹿児島県奄美市名瀬金久町9-13",
   "addrNote": null,
   "tel": "090-5006-0991",
   "hours": "18:00〜23:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018645/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018645/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018645/"
   },
   "lat": 28.379324,
   "lng": 129.492218,
   "geoLevel": "block"
  },
  {
   "id": "naze-105",
   "area": "naze",
   "num": 105,
   "name": "神楽",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町2-9 武ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町2-9 武ビル 1F",
   "addrNote": null,
   "tel": "0997-58-8844",
   "hours": "18:00〜23:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.instagram.com/kagura.amami/",
   "linkType": "instagram",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016765/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016765/"
   },
   "lat": 28.381483,
   "lng": 129.49379,
   "geoLevel": "block"
  },
  {
   "id": "naze-106",
   "area": "naze",
   "num": 106,
   "name": "呑み喰い道場 まえやま",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-2 屋仁川ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-2 屋仁川ビル 1F",
   "addrNote": null,
   "tel": null,
   "hours": "18:00〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016053/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016053/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016053/"
   },
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-107",
   "area": "naze",
   "num": 107,
   "name": "灯",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-2 屋仁川ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-2 屋仁川ビル 1F",
   "addrNote": null,
   "tel": "0997-57-1534",
   "hours": "火〜土 18:00〜23:00",
   "holiday": "月曜日・日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018535/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018535/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018535/"
   },
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-108",
   "area": "naze",
   "num": 108,
   "name": "やんご",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬有屋町33-13",
   "fullAddr": "鹿児島県奄美市名瀬有屋町33-13",
   "addrNote": null,
   "tel": "0997-52-1636",
   "hours": "月〜土 17:00〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004480/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004480/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004480/"
   },
   "lat": 28.390261,
   "lng": 129.528442,
   "geoLevel": "block"
  },
  {
   "id": "naze-109",
   "area": "naze",
   "num": 109,
   "name": "白南風亭",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬平松町185",
   "fullAddr": "鹿児島県奄美市名瀬平松町185",
   "addrNote": null,
   "tel": "0997-54-2324",
   "hours": "水〜日 11:00〜14:30、17:00〜20:00",
   "holiday": "月曜日・火曜日",
   "meal": {
    "lunch": "11:00〜14:30",
    "dinner": "17:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004708/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004708/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004708/"
   },
   "lat": 28.399063,
   "lng": 129.469604,
   "geoLevel": "block"
  },
  {
   "id": "naze-110",
   "area": "naze",
   "num": 110,
   "name": "小料理 桃太郎",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町6-8 ユーサイドビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町6-8 ユーサイドビル 1F",
   "addrNote": null,
   "tel": "080-5292-2548",
   "hours": "月〜土 18:00〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013941/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013941/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013941/"
   },
   "lat": 28.380894,
   "lng": 129.491684,
   "geoLevel": "block"
  },
  {
   "id": "naze-111",
   "area": "naze",
   "num": 111,
   "name": "67酒場",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町12-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町12-1",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013613/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013613/",
   "asOf": "2026年12月",
   "lat": 28.38072,
   "lng": 129.491333,
   "geoLevel": "block"
  },
  {
   "id": "naze-112",
   "area": "naze",
   "num": 112,
   "name": "奄美居酒屋 あおちゃん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町8-7 豊ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町8-7 豊ビル 1F",
   "addrNote": null,
   "tel": "070-3148-7587",
   "hours": "火〜木・日 16:00〜21:00／金・土 16:00〜23:00",
   "holiday": "月曜日",
   "meal": {
    "dinner": "16:00〜21:00／16:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018512/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018512/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018512/"
   },
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  },
  {
   "id": "naze-113",
   "area": "naze",
   "num": 113,
   "name": "味処 武蔵屋",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬幸町3-26",
   "fullAddr": "鹿児島県奄美市名瀬幸町3-26",
   "addrNote": null,
   "tel": "0997-52-4713",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016114/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016114/",
   "asOf": "2026年12月",
   "lat": 28.379795,
   "lng": 129.493973,
   "geoLevel": "block"
  },
  {
   "id": "naze-114",
   "area": "naze",
   "num": 114,
   "name": "〇〇食堂",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬末広町12-4",
   "fullAddr": "鹿児島県奄美市名瀬末広町12-4",
   "addrNote": null,
   "tel": "070-7657-0595",
   "hours": "月・火・木〜日 17:00〜22:00",
   "holiday": "水曜日",
   "meal": {
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016097/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016097/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016097/"
   },
   "lat": 28.37812,
   "lng": 129.496277,
   "geoLevel": "block"
  },
  {
   "id": "naze-115",
   "area": "naze",
   "num": 115,
   "name": "炭と串 よーりどーり",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町3-12 柳原ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬港町3-12 柳原ビル 1F",
   "addrNote": null,
   "tel": "080-1336-8797",
   "hours": "月〜水・金〜日・祝日・祝前日・祝後日 17:00〜23:00（閉店時間は客入りにより変動あり）",
   "holiday": "木曜日",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016851/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016851/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016851/"
   },
   "lat": 28.38031,
   "lng": 129.494476,
   "geoLevel": "block"
  },
  {
   "id": "naze-116",
   "area": "naze",
   "num": 116,
   "name": "大吉",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬久里町2-12",
   "fullAddr": "鹿児島県奄美市名瀬久里町2-12",
   "addrNote": null,
   "tel": "0997-53-4510",
   "hours": "月〜土 17:00〜翌1:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜翌1:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000916/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000916/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46000916/"
   },
   "lat": 28.37546,
   "lng": 129.497284,
   "geoLevel": "block"
  },
  {
   "id": "naze-117",
   "area": "naze",
   "num": 117,
   "name": "ゆらい処すず",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬長浜町12-18",
   "fullAddr": "鹿児島県奄美市名瀬長浜町12-18",
   "addrNote": null,
   "tel": "080-6349-5906",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016461/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016461/",
   "asOf": "2026年12月",
   "lat": 28.393394,
   "lng": 129.493958,
   "geoLevel": "block"
  },
  {
   "id": "naze-118",
   "area": "naze",
   "num": 118,
   "name": "鳥田",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬小浜町4-26",
   "fullAddr": "鹿児島県奄美市名瀬小浜町4-26",
   "addrNote": null,
   "tel": "0997-53-9608",
   "hours": null,
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004602/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004602/",
   "asOf": "2026年12月",
   "lat": 28.380928,
   "lng": 129.498779,
   "geoLevel": "block"
  },
  {
   "id": "naze-119",
   "area": "naze",
   "num": 119,
   "name": "あしん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町6-10",
   "fullAddr": "鹿児島県奄美市名瀬入舟町6-10",
   "addrNote": null,
   "tel": "0997-54-1997",
   "hours": null,
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004520/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004520/",
   "asOf": "2026年12月",
   "lat": 28.3822,
   "lng": 129.492645,
   "geoLevel": "block"
  },
  {
   "id": "naze-120",
   "area": "naze",
   "num": 120,
   "name": "菜旬酒房 みずき庵",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町9-45",
   "fullAddr": "鹿児島県奄美市名瀬柳町9-45",
   "addrNote": null,
   "tel": "0997-53-0002",
   "hours": "月〜土 18:00〜23:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016040/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016040/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016040/"
   },
   "lat": 28.379732,
   "lng": 129.490723,
   "geoLevel": "block"
  },
  {
   "id": "naze-121",
   "area": "naze",
   "num": 121,
   "name": "晩酌処 ももの花",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-11 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-11 1F",
   "addrNote": null,
   "tel": null,
   "hours": "月〜土 17:30〜23:30",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:30〜23:30"
   },
   "price": null,
   "kw": null,
   "url": "http://www5.synapse.ne.jp/momonohana",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012011/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012011/"
   },
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-122",
   "area": "naze",
   "num": 122,
   "name": "マルハチ商店",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町11-55",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-55",
   "addrNote": null,
   "tel": null,
   "hours": "18:00〜23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016052/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016052/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016052/"
   },
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block"
  },
  {
   "id": "naze-123",
   "area": "naze",
   "num": 123,
   "name": "奄美料理と魚 夢楽",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬幸町12-16",
   "fullAddr": "鹿児島県奄美市名瀬幸町12-16",
   "addrNote": null,
   "tel": "080-1544-1109",
   "hours": "月〜金 11:30〜14:00（夜は居酒屋として不定期営業）",
   "holiday": "土曜日・日曜日",
   "meal": {
    "lunch": "11:30〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46019323/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46019323/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46019323/"
   },
   "lat": 28.378868,
   "lng": 129.492554,
   "geoLevel": "block"
  },
  {
   "id": "naze-124",
   "area": "naze",
   "num": 124,
   "name": "UMAMI（ウマミ）",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬浦上町6-20",
   "fullAddr": "鹿児島県奄美市名瀬浦上町6-20",
   "addrNote": null,
   "tel": "0997-53-2560",
   "hours": "月・火・木〜日 18:00〜24:00",
   "holiday": "水曜日",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016365/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016365/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016365/"
   },
   "lat": 28.393429,
   "lng": 129.533829,
   "geoLevel": "village"
  },
  {
   "id": "naze-125",
   "area": "naze",
   "num": 125,
   "name": "酔い処 千鳥",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町12-5",
   "fullAddr": "鹿児島県奄美市名瀬柳町12-5",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": "月曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016057/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016057/",
   "asOf": "2026年12月",
   "lat": 28.379948,
   "lng": 129.489807,
   "geoLevel": "block"
  },
  {
   "id": "naze-126",
   "area": "naze",
   "num": 126,
   "name": "カントリー風居酒屋 アリソン",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町8-6 伊東ビル 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町8-6 伊東ビル 2F",
   "addrNote": null,
   "tel": "0997-54-2300",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013157/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013157/",
   "asOf": "2026年12月",
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  },
  {
   "id": "naze-127",
   "area": "naze",
   "num": 127,
   "name": "焼政",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町2-9 2F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町2-9 2F",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004521/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004521/",
   "asOf": "2026年12月",
   "lat": 28.381483,
   "lng": 129.49379,
   "geoLevel": "block"
  },
  {
   "id": "naze-128",
   "area": "naze",
   "num": 128,
   "name": "居酒屋はぜやん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬幸町4-3 押川ビル 2F",
   "fullAddr": "鹿児島県奄美市名瀬幸町4-3 押川ビル 2F",
   "addrNote": null,
   "tel": "0997-52-6550",
   "hours": "月〜土 18:00〜23:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46008083/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008083/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008083/"
   },
   "lat": 28.37985,
   "lng": 129.493393,
   "geoLevel": "block"
  },
  {
   "id": "naze-129",
   "area": "naze",
   "num": 129,
   "name": "DANDAN",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬長浜町20-9",
   "fullAddr": "鹿児島県奄美市名瀬長浜町20-9",
   "addrNote": null,
   "tel": "0997-52-5921",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004644/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004644/",
   "asOf": "2026年12月",
   "lat": 28.395638,
   "lng": 129.494904,
   "geoLevel": "block"
  },
  {
   "id": "naze-130",
   "area": "naze",
   "num": 130,
   "name": "酒彩 千寿",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町17-10",
   "fullAddr": "鹿児島県奄美市名瀬金久町17-10",
   "addrNote": null,
   "tel": "090-3111-1039",
   "hours": "火〜土 18:00〜22:00",
   "holiday": "月曜日、日曜日",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016077/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016077/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016077/"
   },
   "lat": 28.379089,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-131",
   "area": "naze",
   "num": 131,
   "name": "居酒屋 さかえ家",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町11-2 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町11-2 2F",
   "addrNote": null,
   "tel": "0997-52-5852",
   "hours": "月・水〜日 18:00〜22:00",
   "holiday": "火曜日",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016050/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016050/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016050/"
   },
   "lat": 28.380274,
   "lng": 129.491623,
   "geoLevel": "block"
  },
  {
   "id": "naze-132",
   "area": "naze",
   "num": 132,
   "name": "居心家",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町17-8",
   "fullAddr": "鹿児島県奄美市名瀬入舟町17-8",
   "addrNote": null,
   "tel": "0997-53-3303",
   "hours": "火 18:00〜22:30／水〜日 18:00〜23:00",
   "holiday": "月曜日",
   "meal": {
    "dinner": "18:00〜22:30／18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015739/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015739/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015739/"
   },
   "lat": 28.38077,
   "lng": 129.492584,
   "geoLevel": "block"
  },
  {
   "id": "naze-133",
   "area": "naze",
   "num": 133,
   "name": "ココ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬大熊町1387",
   "fullAddr": "鹿児島県奄美市名瀬大熊町1387",
   "addrNote": null,
   "tel": "080-6926-7267",
   "hours": "17:00〜23:00",
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "http://www.office-tora.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016369/",
   "asOf": "2026年12月",
   "lat": 28.400412,
   "lng": 129.523224,
   "geoLevel": "block",
   "hoursSrc": {
    "name": "Office TORA（運営会社）公式サイト",
    "url": "http://www.office-tora.com/"
   },
   "meal": {
    "dinner": "17:00〜23:00"
   }
  },
  {
   "id": "naze-134",
   "area": "naze",
   "num": 134,
   "name": "飯屋",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬朝仁新町12-11",
   "fullAddr": "鹿児島県奄美市名瀬朝仁新町12-11",
   "addrNote": null,
   "tel": "0997-52-1551",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015895/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015895/",
   "asOf": "2026年12月",
   "lat": 28.397694,
   "lng": 129.483963,
   "geoLevel": "block"
  },
  {
   "id": "naze-135",
   "area": "naze",
   "num": 135,
   "name": "ゆらい処 あ～み",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町17-7",
   "fullAddr": "鹿児島県奄美市名瀬金久町17-7",
   "addrNote": null,
   "tel": null,
   "hours": "17:00〜翌1:00",
   "holiday": null,
   "meal": {
    "dinner": "17:00〜翌1:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016090/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016090/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016090/"
   },
   "lat": 28.379089,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-136",
   "area": "naze",
   "num": 136,
   "name": "海鮮浜焼ごっぱち",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町8-7",
   "fullAddr": "鹿児島県奄美市名瀬金久町8-7",
   "addrNote": null,
   "tel": "0997-54-0058",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016665/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016665/",
   "asOf": "2026年12月",
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  },
  {
   "id": "naze-137",
   "area": "naze",
   "num": 137,
   "name": "くしやきバル masa",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町7-5 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町7-5 2F",
   "addrNote": null,
   "tel": "0997-52-7780",
   "hours": "月〜土 18:00〜23:00（L.O.22:30）",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013165/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013165/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013165/"
   },
   "lat": 28.380447,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-138",
   "area": "naze",
   "num": 138,
   "name": "居酒屋水山",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町12-5",
   "fullAddr": "鹿児島県奄美市名瀬柳町12-5",
   "addrNote": null,
   "tel": "0997-53-5408",
   "hours": "木・金 18:00〜22:00／土 18:00〜23:00",
   "holiday": "月曜日、火曜日、水曜日、日曜日",
   "meal": {
    "dinner": "18:00〜22:00／18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006281/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006281/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006281/"
   },
   "lat": 28.379948,
   "lng": 129.489807,
   "geoLevel": "block"
  },
  {
   "id": "naze-139",
   "area": "naze",
   "num": 139,
   "name": "家飲み屋 Yo-ri Yo-ri",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬矢之脇町10-7",
   "fullAddr": "鹿児島県奄美市名瀬矢之脇町10-7",
   "addrNote": null,
   "tel": null,
   "hours": "月〜土 18:00〜23:00（L.O.22:30）",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017116/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017116/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017116/"
   },
   "lat": 28.384003,
   "lng": 129.492432,
   "geoLevel": "block"
  },
  {
   "id": "naze-140",
   "area": "naze",
   "num": 140,
   "name": "くいしんぼう",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町12-14",
   "fullAddr": "鹿児島県奄美市名瀬柳町12-14",
   "addrNote": null,
   "tel": "0997-54-2984",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016039/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016039/",
   "asOf": "2026年12月",
   "lat": 28.379948,
   "lng": 129.489807,
   "geoLevel": "block"
  },
  {
   "id": "naze-141",
   "area": "naze",
   "num": 141,
   "name": "米子",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町12-2 福島ビル",
   "fullAddr": "鹿児島県奄美市名瀬柳町12-2 福島ビル",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018527/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018527/",
   "asOf": "2026年12月",
   "lat": 28.379948,
   "lng": 129.489807,
   "geoLevel": "block"
  },
  {
   "id": "naze-142",
   "area": "naze",
   "num": 142,
   "name": "奄美伍郷商店",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町3-10 小原ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬港町3-10 小原ビル 1F",
   "addrNote": null,
   "tel": "0997-58-8551",
   "hours": "月・金〜日 11:30〜17:00",
   "holiday": "火曜日、水曜日、木曜日",
   "meal": {
    "lunch": "11:30〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014734/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014734/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014734/"
   },
   "lat": 28.38031,
   "lng": 129.494476,
   "geoLevel": "block"
  },
  {
   "id": "naze-143",
   "area": "naze",
   "num": 143,
   "name": "居酒屋 Sora",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬柳町11-55",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-55",
   "addrNote": null,
   "tel": "090-6424-5551",
   "hours": "18:00〜",
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016528/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016528/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016528/"
   },
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block",
   "meal": {
    "dinner": "18:00〜"
   }
  },
  {
   "id": "naze-144",
   "area": "naze",
   "num": 144,
   "name": "しんかい",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬鳩浜町176-1",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町176-1",
   "addrNote": null,
   "tel": "0997-54-4433",
   "hours": "18:00〜24:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004650/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004650/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004650/"
   },
   "lat": 28.399181,
   "lng": 129.520569,
   "geoLevel": "village"
  },
  {
   "id": "naze-145",
   "area": "naze",
   "num": 145,
   "name": "やきとり野球小僧",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬浜里町50-2",
   "fullAddr": "鹿児島県奄美市名瀬浜里町50-2",
   "addrNote": null,
   "tel": "090-9219-1928",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018106/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018106/",
   "asOf": "2026年12月",
   "lat": 28.399054,
   "lng": 129.471268,
   "geoLevel": "block"
  },
  {
   "id": "naze-146",
   "area": "naze",
   "num": 146,
   "name": "itwu~まぁじん~",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町6-26",
   "fullAddr": "鹿児島県奄美市名瀬港町6-26",
   "addrNote": null,
   "tel": "0997-69-3339",
   "hours": "18:30〜21:30",
   "holiday": null,
   "meal": {
    "dinner": "18:30〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018318/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018318/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018318/"
   },
   "lat": 28.380806,
   "lng": 129.495224,
   "geoLevel": "block"
  },
  {
   "id": "naze-147",
   "area": "naze",
   "num": 147,
   "name": "小料理 島ぬ宝",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬石橋町10-30",
   "fullAddr": "鹿児島県奄美市名瀬石橋町10-30",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016604/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016604/",
   "asOf": "2026年12月",
   "lat": 28.374771,
   "lng": 129.497955,
   "geoLevel": "block"
  },
  {
   "id": "naze-148",
   "area": "naze",
   "num": 148,
   "name": "島や",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬幸町12-25",
   "fullAddr": "鹿児島県奄美市名瀬幸町12-25",
   "addrNote": null,
   "tel": "0997-52-5622",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004610/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004610/",
   "asOf": "2026年12月",
   "lat": 28.378868,
   "lng": 129.492554,
   "geoLevel": "block"
  },
  {
   "id": "naze-149",
   "area": "naze",
   "num": 149,
   "name": "めしや 満盛",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬浦上町39-10",
   "fullAddr": "鹿児島県奄美市名瀬浦上町39-10",
   "addrNote": null,
   "tel": "0997-52-4101",
   "hours": "月〜土 12:00〜14:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "12:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016371/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016371/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016371/"
   },
   "lat": 28.393429,
   "lng": 129.533829,
   "geoLevel": "village"
  },
  {
   "id": "naze-150",
   "area": "naze",
   "num": 150,
   "name": "お食事処 蓑",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町12-4 ラポールビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬金久町12-4 ラポールビル 1F",
   "addrNote": null,
   "tel": "0997-54-0008",
   "hours": "火〜日 17:30〜22:30",
   "holiday": "月曜日",
   "meal": {
    "dinner": "17:30〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016047/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016047/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016047/"
   },
   "lat": 28.38072,
   "lng": 129.491333,
   "geoLevel": "block"
  },
  {
   "id": "naze-151",
   "area": "naze",
   "num": 151,
   "name": "ゆらい処 まねき屋",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町16-21",
   "fullAddr": "鹿児島県奄美市名瀬金久町16-21",
   "addrNote": null,
   "tel": "0997-54-2008",
   "hours": "18:00〜22:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46001359/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46001359/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46001359/"
   },
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block"
  },
  {
   "id": "naze-152",
   "area": "naze",
   "num": 152,
   "name": "ゆうゆう",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬有屋町8-3",
   "fullAddr": "鹿児島県奄美市名瀬有屋町8-3",
   "addrNote": null,
   "tel": "0997-54-5640",
   "hours": "月〜木・日 18:00〜22:00／金・土 18:00〜22:30",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜22:00／18:00〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011887/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011887/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011887/"
   },
   "lat": 28.392681,
   "lng": 129.527298,
   "geoLevel": "block"
  },
  {
   "id": "naze-153",
   "area": "naze",
   "num": 153,
   "name": "KITCHENルパン",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬末広町9-14",
   "fullAddr": "鹿児島県奄美市名瀬末広町9-14",
   "addrNote": null,
   "tel": "090-9722-0997",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018107/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018107/",
   "asOf": "2026年12月",
   "lat": 28.378128,
   "lng": 129.494751,
   "geoLevel": "block"
  },
  {
   "id": "naze-154",
   "area": "naze",
   "num": 154,
   "name": "だいえん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町8-7",
   "fullAddr": "鹿児島県奄美市名瀬金久町8-7",
   "addrNote": null,
   "tel": "0997-53-9002",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004902/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004902/",
   "asOf": "2026年12月",
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  },
  {
   "id": "naze-155",
   "area": "naze",
   "num": 155,
   "name": "奄美の風土 Banquet",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬柳町11-32",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-32",
   "addrNote": null,
   "tel": "080-1732-1010",
   "hours": "18:00〜22:00(L.O.22:00)",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017692/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017692/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017692/"
   },
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block"
  },
  {
   "id": "naze-156",
   "area": "naze",
   "num": 156,
   "name": "ナチュールスタイルソノダ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬柳町13-1",
   "fullAddr": "鹿児島県奄美市名瀬柳町13-1",
   "addrNote": null,
   "tel": "0997-57-1844",
   "hours": "18:00〜23:00(料理L.O.22:00、ドリンクL.O.22:30)",
   "holiday": "木曜日（イベント等で休む日あり）",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016457/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016457/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016457/"
   },
   "lat": 28.379553,
   "lng": 129.488876,
   "geoLevel": "block"
  },
  {
   "id": "naze-157",
   "area": "naze",
   "num": 157,
   "name": "エン ホステル&カフェバー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬入舟町10-1",
   "fullAddr": "鹿児島県奄美市名瀬入舟町10-1",
   "addrNote": null,
   "tel": "0997-69-3773",
   "hours": "モーニング 8:00〜／カフェ・ランチ 11:00〜18:00／ディナー・バー 火〜土 18:00〜24:00、日・月 18:00〜22:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜18:00",
    "dinner": "18:00〜24:00（日・月は22:00まで）"
   },
   "price": null,
   "kw": null,
   "url": "https://en-amami.com/cafebar/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015480/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "en- Hostel & Cafe bar 公式サイト",
    "url": "https://en-amami.com/cafebar/"
   },
   "lat": 28.381161,
   "lng": 129.493286,
   "geoLevel": "block"
  },
  {
   "id": "kasari-13",
   "area": "kasari",
   "num": 13,
   "name": "ジンギスカン土盛",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町宇宿土盛2234",
   "fullAddr": "鹿児島県奄美市笠利町宇宿土盛2234",
   "addrNote": null,
   "tel": "090-4659-7058",
   "hours": "18:00〜23:00(料理L.O.22:00、ドリンクL.O.22:30)",
   "holiday": "水曜日・木曜日（水曜は前日までの電話予約で営業可）",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46019035/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46019035/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46019035/"
   },
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "naze-158",
   "area": "naze",
   "num": 158,
   "name": "洋食酒場 IZUMI",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町3-9 すすむビル 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-9 すすむビル 2F",
   "addrNote": null,
   "tel": "0997-69-3035",
   "hours": "17:30〜24:00(料理L.O.23:00、ドリンクL.O.23:30、最終入店22:30)",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018635/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018635/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018635/"
   },
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-159",
   "area": "naze",
   "num": 159,
   "name": "うなぎ 和光",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬和光町16-8",
   "fullAddr": "鹿児島県奄美市名瀬和光町16-8",
   "addrNote": null,
   "tel": "0997-52-6031",
   "hours": "11:00〜21:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46001261/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46001261/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46001261/"
   },
   "lat": 28.38847,
   "lng": 129.521988,
   "geoLevel": "block"
  },
  {
   "id": "kasari-14",
   "area": "kasari",
   "num": 14,
   "name": "スマイル フィッシュ",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町宇宿土盛2234",
   "fullAddr": "鹿児島県奄美市笠利町宇宿土盛2234",
   "addrNote": null,
   "tel": "0997-57-1006",
   "hours": "11:00〜14:00",
   "holiday": "不定休（Instagramで告知）",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017327/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017327/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017327/"
   },
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "naze-160",
   "area": "naze",
   "num": 160,
   "name": "ブルノア",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬有屋町21-12",
   "fullAddr": "鹿児島県奄美市名瀬有屋町21-12",
   "addrNote": null,
   "tel": "0997-54-1002",
   "hours": "月〜土 11:00〜15:00(L.O.14:00)、18:00〜22:00(L.O.21:30)",
   "holiday": "日曜日",
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "http://www.burunoa-amami.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46009767/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46009767/"
   },
   "lat": 28.392237,
   "lng": 129.528961,
   "geoLevel": "village"
  },
  {
   "id": "naze-161",
   "area": "naze",
   "num": 161,
   "name": "ポノポノ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬金久町11-13",
   "fullAddr": "鹿児島県奄美市名瀬金久町11-13",
   "addrNote": null,
   "tel": "0997-69-3008",
   "hours": "月〜土 19:00〜翌3:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "19:00〜翌3:00"
   },
   "price": null,
   "kw": null,
   "url": "https://cafeandbarponopono.wixsite.com/mysite",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006329/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006329/"
   },
   "lat": 28.380274,
   "lng": 129.491623,
   "geoLevel": "block"
  },
  {
   "id": "naze-162",
   "area": "naze",
   "num": 162,
   "name": "ワカフェ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬矢之脇町32-1 ウエストコート奄美 TERRACE 1F",
   "fullAddr": "鹿児島県奄美市名瀬矢之脇町32-1 ウエストコート奄美 TERRACE 1F",
   "addrNote": null,
   "tel": "0997-52-8080",
   "hours": "7:00〜17:30",
   "holiday": null,
   "meal": {
    "lunch": "7:00〜17:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017260/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017260/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017260/"
   },
   "lat": 28.383995,
   "lng": 129.491669,
   "geoLevel": "village"
  },
  {
   "id": "naze-163",
   "area": "naze",
   "num": 163,
   "name": "和味",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬幸町8-2 重信ビル 2F",
   "fullAddr": "鹿児島県奄美市名瀬幸町8-2 重信ビル 2F",
   "addrNote": null,
   "tel": "0997-53-1466",
   "hours": "火〜日 11:00〜14:00、17:00〜21:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://sushidokoro-nagomi.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016876/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016876/"
   },
   "lat": 28.379225,
   "lng": 129.494217,
   "geoLevel": "block"
  },
  {
   "id": "kasari-15",
   "area": "kasari",
   "num": 15,
   "name": "トゥーウォーターズ",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町大字外金久亀崎986-1",
   "fullAddr": "鹿児島県奄美市笠利町大字外金久亀崎986-1",
   "addrNote": null,
   "tel": "0997-57-1988",
   "hours": "木〜日 18:00〜21:00",
   "holiday": "月曜日・火曜日・水曜日",
   "meal": {
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014846/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014846/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014846/"
   },
   "lat": 28.463863,
   "lng": 129.677979,
   "geoLevel": "village"
  },
  {
   "id": "naze-164",
   "area": "naze",
   "num": 164,
   "name": "千門食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町7-8",
   "fullAddr": "鹿児島県奄美市名瀬入舟町7-8",
   "addrNote": null,
   "tel": "0997-52-0415",
   "hours": "月〜水・金・土 11:00〜14:00、17:30〜20:00",
   "holiday": "木曜日・日曜日",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:30〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004502/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004502/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004502/"
   },
   "lat": 28.381947,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-165",
   "area": "naze",
   "num": 165,
   "name": "よろこび庵",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬入舟町11-12",
   "fullAddr": "鹿児島県奄美市名瀬入舟町11-12",
   "addrNote": null,
   "tel": "0997-52-7746",
   "hours": "20:00〜翌2:30",
   "holiday": "木曜日",
   "meal": {
    "dinner": "20:00〜翌2:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004484/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004484/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004484/"
   },
   "lat": 28.380882,
   "lng": 129.493469,
   "geoLevel": "block"
  },
  {
   "id": "kasari-16",
   "area": "kasari",
   "num": 16,
   "name": "アマミノビーチビレッジビッグディッパー",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町大字須野921-1",
   "fullAddr": "鹿児島県奄美市笠利町大字須野921-1",
   "addrNote": null,
   "tel": "0997-57-1780",
   "hours": "10:00〜22:00",
   "holiday": null,
   "meal": {
    "lunch": "10:00〜22:00",
    "dinner": "10:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018121/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018121/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018121/"
   },
   "lat": 28.468012,
   "lng": 129.703079,
   "geoLevel": "village"
  },
  {
   "id": "kasari-17",
   "area": "kasari",
   "num": 17,
   "name": "カズボ バーガー",
   "genre": "fast",
   "island": null,
   "addr": "笠利町用安1252-8",
   "fullAddr": "鹿児島県奄美市笠利町用安1252-8",
   "addrNote": null,
   "tel": "0997-63-0115",
   "hours": "月・水・日 10:30〜16:00、火・木 11:00〜15:30、金・土 10:30〜19:30",
   "holiday": "夏季は無休、冬季（11〜3月）は不定休",
   "meal": {
    "lunch": "10:30〜16:00／11:00〜15:30／10:30〜19:30"
   },
   "price": null,
   "kw": null,
   "url": "https://kazboburger.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011808/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011808/"
   },
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "naze-166",
   "area": "naze",
   "num": 166,
   "name": "ラーメンとん太 名瀬店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬大字浦上786-1",
   "fullAddr": "鹿児島県奄美市名瀬大字浦上786-1",
   "addrNote": null,
   "tel": "0997-53-7994",
   "hours": "11:00〜20:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "http://www.office-tora.com/tonta.html",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46001063/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46001063/"
   },
   "lat": 28.386848,
   "lng": 129.543976,
   "geoLevel": "village"
  },
  {
   "id": "kasari-18",
   "area": "kasari",
   "num": 18,
   "name": "奄味",
   "genre": "kyodo",
   "island": null,
   "addr": "笠利町平1260 奄美リゾートホテル ティダムーン",
   "fullAddr": "鹿児島県奄美市笠利町平1260 奄美リゾートホテル ティダムーン",
   "addrNote": null,
   "tel": "0997-63-0006",
   "hours": "11:00〜14:00、17:00〜21:00(L.O.20:30)",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46005680/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005680/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46005680/"
   },
   "lat": 28.416056,
   "lng": 129.673019,
   "geoLevel": "village"
  },
  {
   "id": "naze-167",
   "area": "naze",
   "num": 167,
   "name": "一番軒 屋仁川店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町17-14",
   "fullAddr": "鹿児島県奄美市名瀬入舟町17-14",
   "addrNote": null,
   "tel": "0997-53-5166",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004541/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004541/",
   "asOf": "2026年12月",
   "lat": 28.38077,
   "lng": 129.492584,
   "geoLevel": "block"
  },
  {
   "id": "sumiyou-5",
   "area": "sumiyou",
   "num": 5,
   "name": "よってみ亭",
   "genre": "fast",
   "island": null,
   "addr": "住用町大字西仲間50",
   "fullAddr": "鹿児島県奄美市住用町大字西仲間50",
   "addrNote": null,
   "tel": "0997-69-2378",
   "hours": "11:00〜14:30",
   "holiday": "第1・第3金曜日",
   "meal": {
    "lunch": "11:00〜14:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007908/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007908/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007908/"
   },
   "lat": 28.266092,
   "lng": 129.40535,
   "geoLevel": "village"
  },
  {
   "id": "naze-168",
   "area": "naze",
   "num": 168,
   "name": "オリバーズカフェ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬長浜町14-7",
   "fullAddr": "鹿児島県奄美市名瀬長浜町14-7",
   "addrNote": null,
   "tel": "0997-69-3730",
   "hours": "11:00〜15:30",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜15:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012146/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012146/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012146/"
   },
   "lat": 28.394003,
   "lng": 129.494827,
   "geoLevel": "block"
  },
  {
   "id": "naze-169",
   "area": "naze",
   "num": 169,
   "name": "あんだぎや",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬長浜町24-17",
   "fullAddr": "鹿児島県奄美市名瀬長浜町24-17",
   "addrNote": null,
   "tel": "0997-69-3300",
   "hours": "月〜土 9:00〜18:30",
   "holiday": "日曜日",
   "meal": {
    "lunch": "9:00〜18:30"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://www.andagiya.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010636/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010636/"
   },
   "lat": 28.396206,
   "lng": 129.493469,
   "geoLevel": "block"
  },
  {
   "id": "kasari-19",
   "area": "kasari",
   "num": 19,
   "name": "PORKS'SAND",
   "genre": "fast",
   "island": null,
   "addr": "笠利町和野466-1",
   "fullAddr": "鹿児島県奄美市笠利町和野466-1",
   "addrNote": null,
   "tel": "090-9349-3292",
   "hours": "9:30〜14:30",
   "holiday": null,
   "meal": {
    "lunch": "9:30〜14:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018199/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018199/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018199/"
   },
   "lat": 28.430063,
   "lng": 129.70314,
   "geoLevel": "village"
  },
  {
   "id": "naze-170",
   "area": "naze",
   "num": 170,
   "name": "八方園 名瀬店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬金久町4-15",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-15",
   "addrNote": null,
   "tel": "0997-52-2248",
   "hours": "19:30〜翌2:30",
   "holiday": null,
   "meal": {
    "dinner": "19:30〜翌2:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004552/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004552/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004552/"
   },
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "sumiyou-6",
   "area": "sumiyou",
   "num": 6,
   "name": "天海地麺",
   "genre": "shokudo",
   "island": null,
   "addr": "住用町見里278-6",
   "fullAddr": "鹿児島県奄美市住用町見里278-6",
   "addrNote": null,
   "tel": "0997-69-5968",
   "hours": "火〜日 11:00〜14:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002440/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002440/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002440/"
   },
   "lat": 28.27828,
   "lng": 129.440857,
   "geoLevel": "village"
  },
  {
   "id": "naze-171",
   "area": "naze",
   "num": 171,
   "name": "だるまにラーメン",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬和光町3-5",
   "fullAddr": "鹿児島県奄美市名瀬和光町3-5",
   "addrNote": null,
   "tel": "070-4353-8786",
   "hours": "水〜日 11:00〜15:00",
   "holiday": "月曜日・火曜日",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016761/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016761/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016761/"
   },
   "lat": 28.390242,
   "lng": 129.525055,
   "geoLevel": "block"
  },
  {
   "id": "sumiyou-7",
   "area": "sumiyou",
   "num": 7,
   "name": "元井農園",
   "genre": "cafe",
   "island": null,
   "addr": "住用町大字役勝222",
   "fullAddr": "鹿児島県奄美市住用町大字役勝222",
   "addrNote": null,
   "tel": "0997-56-3331",
   "hours": "9:00〜17:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "9:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015293/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015293/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015293/"
   },
   "lat": 28.238171,
   "lng": 129.372742,
   "geoLevel": "village"
  },
  {
   "id": "naze-172",
   "area": "naze",
   "num": 172,
   "name": "HUBS CAFE（ハブスカフェ）",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬石橋町11-4",
   "fullAddr": "鹿児島県奄美市名瀬石橋町11-4",
   "addrNote": null,
   "tel": "0997-53-1575",
   "hours": "11:00〜18:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004473/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004473/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004473/"
   },
   "lat": 28.374104,
   "lng": 129.498093,
   "geoLevel": "block"
  },
  {
   "id": "naze-173",
   "area": "naze",
   "num": 173,
   "name": "焼肉ホルモン伝説むる",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬金久町8-6",
   "fullAddr": "鹿児島県奄美市名瀬金久町8-6",
   "addrNote": null,
   "tel": "0997-52-5123",
   "hours": "月〜土 17:00〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017345/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017345/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017345/"
   },
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  },
  {
   "id": "naze-174",
   "area": "naze",
   "num": 174,
   "name": "松坂屋",
   "genre": "fast",
   "island": null,
   "addr": "名瀬伊津部町19-1",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町19-1",
   "addrNote": null,
   "tel": "0997-53-0481",
   "hours": "月〜土 11:00〜21:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007764/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007764/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007764/"
   },
   "lat": 28.377958,
   "lng": 129.497299,
   "geoLevel": "block"
  },
  {
   "id": "naze-175",
   "area": "naze",
   "num": 175,
   "name": "鶏飯 郷土料理 愛かな",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬矢之脇町30-1 ホテルサンデイズ奄美 1F",
   "fullAddr": "鹿児島県奄美市名瀬矢之脇町30-1 ホテルサンデイズ奄美 1F",
   "addrNote": null,
   "tel": "0997-53-5151",
   "hours": "朝食 6:30〜9:30／ランチ 11:30〜14:00（L.O. 13:30）／ディナー 17:30〜21:00（L.O. 20:30）。2026年10月からディナーは貸切か15名以上の団体の予約のみ",
   "holiday": null,
   "meal": {
    "lunch": "11:30〜14:00（L.O. 13:30）"
   },
   "price": null,
   "kw": null,
   "url": "https://hotelsundays.com/amami/restaurant/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016806/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "ホテルサンデイズ奄美 公式サイト",
    "url": "https://hotelsundays.com/amami/information/990/"
   },
   "lat": 28.383995,
   "lng": 129.491669,
   "geoLevel": "village"
  },
  {
   "id": "kasari-20",
   "area": "kasari",
   "num": 20,
   "name": "鶏飯・島料理 こころ",
   "genre": "kyodo",
   "island": null,
   "addr": "笠利町節田1507",
   "fullAddr": "鹿児島県奄美市笠利町節田1507",
   "addrNote": null,
   "tel": "0997-57-1722",
   "hours": "月〜水・金・土 11:00〜14:00(L.O.13:30)",
   "holiday": "木曜日・日曜日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016315/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016315/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016315/"
   },
   "lat": 28.421741,
   "lng": 129.693466,
   "geoLevel": "village"
  },
  {
   "id": "naze-176",
   "area": "naze",
   "num": 176,
   "name": "盛",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬金久町14-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-1",
   "addrNote": null,
   "tel": "0997-52-1129",
   "hours": "18:00〜23:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004570/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004570/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004570/"
   },
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-177",
   "area": "naze",
   "num": 177,
   "name": "あまみ家とっと",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町13-8 末広市場",
   "fullAddr": "鹿児島県奄美市名瀬末広町13-8 末広市場",
   "addrNote": null,
   "tel": "090-5127-6169",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017325/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017325/",
   "asOf": "2026年12月",
   "lat": 28.377386,
   "lng": 129.496338,
   "geoLevel": "block"
  },
  {
   "id": "sumiyou-8",
   "area": "sumiyou",
   "num": 8,
   "name": "凪ぎさ",
   "genre": "shokudo",
   "island": null,
   "addr": "住用町和瀬三取27",
   "fullAddr": "鹿児島県奄美市住用町和瀬三取27",
   "addrNote": null,
   "tel": null,
   "hours": "月・金〜日 11:00〜19:00",
   "holiday": "火曜日・水曜日・木曜日",
   "meal": {
    "lunch": "11:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018642/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018642/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018642/"
   },
   "lat": 28.298841,
   "lng": 129.477173,
   "geoLevel": "village"
  },
  {
   "id": "naze-178",
   "area": "naze",
   "num": 178,
   "name": "みしょれ市場",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町5-17",
   "fullAddr": "鹿児島県奄美市名瀬入舟町5-17",
   "addrNote": null,
   "tel": "0997-57-1811",
   "hours": "11:00〜22:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜22:00",
    "dinner": "11:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017206/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017206/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017206/"
   },
   "lat": 28.382769,
   "lng": 129.49295,
   "geoLevel": "block"
  },
  {
   "id": "naze-179",
   "area": "naze",
   "num": 179,
   "name": "飛鳥",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町7-13",
   "fullAddr": "鹿児島県奄美市名瀬入舟町7-13",
   "addrNote": null,
   "tel": "0997-53-7780",
   "hours": "17:30〜23:00",
   "holiday": null,
   "meal": {
    "dinner": "17:30〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004531/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004531/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004531/"
   },
   "lat": 28.381947,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-180",
   "area": "naze",
   "num": 180,
   "name": "奄美Cafe",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬有良13",
   "fullAddr": "鹿児島県奄美市名瀬有良13",
   "addrNote": null,
   "tel": "0997-57-1380",
   "hours": "11:30〜21:00(BBQは前日までの予約制 11:00〜21:30、カフェ 土・日 10:00〜16:00)",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:30〜21:00／11:00〜21:30／10:00〜16:00",
    "dinner": "11:30〜21:00／11:00〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014989/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014989/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014989/"
   },
   "lat": 28.430708,
   "lng": 129.528107,
   "geoLevel": "village"
  },
  {
   "id": "naze-181",
   "area": "naze",
   "num": 181,
   "name": "カフェ ファイブシーズ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町13-8",
   "fullAddr": "鹿児島県奄美市名瀬末広町13-8",
   "addrNote": null,
   "tel": null,
   "hours": "月〜水・金・土 11:00〜17:00",
   "holiday": "木曜日・日曜日",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016069/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016069/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016069/"
   },
   "lat": 28.377386,
   "lng": 129.496338,
   "geoLevel": "block"
  },
  {
   "id": "naze-182",
   "area": "naze",
   "num": 182,
   "name": "ハレルヤ食堂",
   "genre": "fast",
   "island": null,
   "addr": "名瀬古田町19-12",
   "fullAddr": "鹿児島県奄美市名瀬古田町19-12",
   "addrNote": null,
   "tel": "0997-52-3901",
   "hours": "8:00〜17:00",
   "holiday": "土曜日",
   "meal": {
    "lunch": "8:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46005352/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005352/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46005352/"
   },
   "lat": 28.368479,
   "lng": 129.498398,
   "geoLevel": "block"
  },
  {
   "id": "naze-183",
   "area": "naze",
   "num": 183,
   "name": "珠寿し",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬幸町12-14",
   "fullAddr": "鹿児島県奄美市名瀬幸町12-14",
   "addrNote": null,
   "tel": "0997-52-0855",
   "hours": "11:00〜14:00、17:00〜20:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016167/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016167/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016167/"
   },
   "lat": 28.378868,
   "lng": 129.492554,
   "geoLevel": "block"
  },
  {
   "id": "kasari-21",
   "area": "kasari",
   "num": 21,
   "name": "カメG（カメジー）",
   "genre": "fast",
   "island": null,
   "addr": "笠利町用安1221",
   "fullAddr": "鹿児島県奄美市笠利町用安1221",
   "addrNote": null,
   "tel": "050-7117-9684",
   "hours": "土・日・祝 9:30〜18:00",
   "holiday": "月〜金",
   "meal": {
    "lunch": "9:30〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016025/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016025/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016025/"
   },
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "naze-184",
   "area": "naze",
   "num": 184,
   "name": "陽子",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬金久町9-8",
   "fullAddr": "鹿児島県奄美市名瀬金久町9-8",
   "addrNote": null,
   "tel": "0997-53-4985",
   "hours": null,
   "holiday": "水曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004579/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004579/",
   "asOf": "2026年12月",
   "lat": 28.379324,
   "lng": 129.492218,
   "geoLevel": "block"
  },
  {
   "id": "naze-185",
   "area": "naze",
   "num": 185,
   "name": "海鮮ごっぱち食堂部 長浜店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬長浜町25-2",
   "fullAddr": "鹿児島県奄美市名瀬長浜町25-2",
   "addrNote": null,
   "tel": "0997-54-0058",
   "hours": "11:00〜22:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:00〜22:00",
    "dinner": "11:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://amami58gp.com/syokudou-58/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018643/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018643/"
   },
   "lat": 28.395849,
   "lng": 129.494507,
   "geoLevel": "block"
  },
  {
   "id": "naze-186",
   "area": "naze",
   "num": 186,
   "name": "ポートビュー",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬塩浜町4-12 奄美ポートタワーホテル 10F",
   "fullAddr": "鹿児島県奄美市名瀬塩浜町4-12 奄美ポートタワーホテル 10F",
   "addrNote": null,
   "tel": "0997-54-1111",
   "hours": "朝 6:15〜9:30(L.O.9:00)、昼 火〜土 11:30〜14:00(L.O.13:30)、夜 18:00〜21:30(L.O.21:00)",
   "holiday": "日曜日（団体予約は要相談）※時間表では月日も朝・夜の記載あり",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://breezbay-group.com/amami-pth/restaurant/index.html",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004475/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004475/"
   },
   "lat": 28.386435,
   "lng": 129.49382,
   "geoLevel": "block"
  },
  {
   "id": "naze-187",
   "area": "naze",
   "num": 187,
   "name": "郷土銘菓工房 浜久",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬小浜町8-21",
   "fullAddr": "鹿児島県奄美市名瀬小浜町8-21",
   "addrNote": null,
   "tel": "0997-53-0188",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012619/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012619/",
   "asOf": "2026年12月",
   "lat": 28.382116,
   "lng": 129.50087,
   "geoLevel": "block"
  },
  {
   "id": "naze-188",
   "area": "naze",
   "num": 188,
   "name": "シュクレシュクレ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬長浜町16-2",
   "fullAddr": "鹿児島県奄美市名瀬長浜町16-2",
   "addrNote": null,
   "tel": null,
   "hours": "水〜日 11:00〜18:00",
   "holiday": "月曜日・火曜日",
   "meal": {
    "lunch": "11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016439/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016439/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016439/"
   },
   "lat": 28.394112,
   "lng": 129.493256,
   "geoLevel": "block"
  },
  {
   "id": "naze-189",
   "area": "naze",
   "num": 189,
   "name": "パン工房 麦の実 浦上店",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬浦上町4-22",
   "fullAddr": "鹿児島県奄美市名瀬浦上町4-22",
   "addrNote": null,
   "tel": "0997-54-2346",
   "hours": "土・日 7:00〜12:00",
   "holiday": "月〜金",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006657/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006657/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006657/"
   },
   "lat": 28.395205,
   "lng": 129.529602,
   "geoLevel": "block"
  },
  {
   "id": "kasari-22",
   "area": "kasari",
   "num": 22,
   "name": "カフェ フル フル",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町大字宇宿2496-2",
   "fullAddr": "鹿児島県奄美市笠利町大字宇宿2496-2",
   "addrNote": null,
   "tel": "090-9728-3396",
   "hours": "月・火・土・日 12:00〜17:00",
   "holiday": "水曜日・木曜日・金曜日",
   "meal": {
    "lunch": "12:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015357/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015357/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015357/"
   },
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "naze-190",
   "area": "naze",
   "num": 190,
   "name": "カミハウス",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬長浜町7-17",
   "fullAddr": "鹿児島県奄美市名瀬長浜町7-17",
   "addrNote": null,
   "tel": "0997-54-1770",
   "hours": "11:30〜15:00(L.O.14:30)",
   "holiday": "火曜日（ランチ）",
   "meal": {
    "lunch": "11:30〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013925/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013925/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013925/"
   },
   "lat": 28.391424,
   "lng": 129.494141,
   "geoLevel": "block"
  },
  {
   "id": "kasari-23",
   "area": "kasari",
   "num": 23,
   "name": "ビッグ ドッグ",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町大字用安フンニャト1264-5",
   "fullAddr": "鹿児島県奄美市笠利町大字用安フンニャト1264-5",
   "addrNote": null,
   "tel": "090-2856-3997",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016086/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016086/",
   "asOf": "2026年12月",
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "naze-191",
   "area": "naze",
   "num": 191,
   "name": "とくとく亭",
   "genre": "fast",
   "island": null,
   "addr": "名瀬古田町2-54",
   "fullAddr": "鹿児島県奄美市名瀬古田町2-54",
   "addrNote": null,
   "tel": null,
   "hours": "月〜土 8:30〜14:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "8:30〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018413/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018413/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018413/"
   },
   "lat": 28.371836,
   "lng": 129.498795,
   "geoLevel": "block"
  },
  {
   "id": "kasari-24",
   "area": "kasari",
   "num": 24,
   "name": "ミズイロルッカ",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町宇宿2598-1",
   "fullAddr": "鹿児島県奄美市笠利町宇宿2598-1",
   "addrNote": null,
   "tel": "090-1972-9726",
   "hours": "11:00〜17:00(営業日はInstagramで告知)",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018630/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018630/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018630/"
   },
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "naze-192",
   "area": "naze",
   "num": 192,
   "name": "小料理 花こまち",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬朝仁新町23-20",
   "fullAddr": "鹿児島県奄美市名瀬朝仁新町23-20",
   "addrNote": null,
   "tel": "0997-53-2169",
   "hours": "17:00〜",
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016428/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016428/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016428/"
   },
   "lat": 28.395878,
   "lng": 129.485168,
   "geoLevel": "block",
   "meal": {
    "dinner": "17:00〜"
   }
  },
  {
   "id": "naze-193",
   "area": "naze",
   "num": 193,
   "name": "aruco",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬柳町8-10 1F",
   "fullAddr": "鹿児島県奄美市名瀬柳町8-10 1F",
   "addrNote": null,
   "tel": null,
   "hours": "火〜土 9:00〜17:00(ランチ 11:00〜14:00)",
   "holiday": "月曜日・日曜日",
   "meal": {
    "lunch": "9:00〜17:00／11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018634/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018634/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018634/"
   },
   "lat": 28.379505,
   "lng": 129.49028,
   "geoLevel": "block"
  },
  {
   "id": "naze-194",
   "area": "naze",
   "num": 194,
   "name": "和洋菓子 すすむ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬浜里町123",
   "fullAddr": "鹿児島県奄美市名瀬浜里町123",
   "addrNote": null,
   "tel": "0997-53-5805",
   "hours": "8:00〜19:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "8:00〜19:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016437/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016437/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016437/"
   },
   "lat": 28.397867,
   "lng": 129.470261,
   "geoLevel": "block"
  },
  {
   "id": "naze-195",
   "area": "naze",
   "num": 195,
   "name": "Hanaコーヒー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町14-1",
   "fullAddr": "鹿児島県奄美市名瀬末広町14-1",
   "addrNote": null,
   "tel": "080-4284-6131",
   "hours": "月・金〜日 12:00〜18:30",
   "holiday": "火曜日・水曜日・木曜日",
   "meal": {
    "lunch": "12:00〜18:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017753/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017753/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017753/"
   },
   "lat": 28.377382,
   "lng": 129.49588,
   "geoLevel": "block"
  },
  {
   "id": "naze-196",
   "area": "naze",
   "num": 196,
   "name": "めし屋 ふくちゃん",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町7-4",
   "fullAddr": "鹿児島県奄美市名瀬入舟町7-4",
   "addrNote": null,
   "tel": "0997-69-3505",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016115/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016115/",
   "asOf": "2026年12月",
   "lat": 28.381947,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-197",
   "area": "naze",
   "num": 197,
   "name": "おかめ",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬金久町17-6",
   "fullAddr": "鹿児島県奄美市名瀬金久町17-6",
   "addrNote": null,
   "tel": "0997-53-0034",
   "hours": "月〜土 18:00〜23:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004553/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004553/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004553/"
   },
   "lat": 28.379089,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-198",
   "area": "naze",
   "num": 198,
   "name": "ポエム",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町20-22",
   "fullAddr": "鹿児島県奄美市名瀬港町20-22",
   "addrNote": null,
   "tel": "0997-52-5257",
   "hours": "月〜土 9:00〜19:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "9:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004673/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004673/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004673/"
   },
   "lat": 28.379471,
   "lng": 129.496078,
   "geoLevel": "block"
  },
  {
   "id": "kasari-25",
   "area": "kasari",
   "num": 25,
   "name": "マシュやどぅり",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町大字喜瀬3265",
   "fullAddr": "鹿児島県奄美市笠利町大字喜瀬3265",
   "addrNote": null,
   "tel": "0997-63-2378",
   "hours": "月・木〜日 12:00〜16:30",
   "holiday": "火曜日・水曜日",
   "meal": {
    "lunch": "12:00〜16:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012337/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012337/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012337/"
   },
   "lat": 28.439337,
   "lng": 129.656418,
   "geoLevel": "village"
  },
  {
   "id": "naze-199",
   "area": "naze",
   "num": 199,
   "name": "SPICE UP",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬幸町14-25",
   "fullAddr": "鹿児島県奄美市名瀬幸町14-25",
   "addrNote": null,
   "tel": "090-4430-7999",
   "hours": "火・水・金〜日 12:00〜15:00、17:00〜20:00",
   "holiday": "月曜日・木曜日",
   "meal": {
    "lunch": "12:00〜15:00",
    "dinner": "17:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018167/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018167/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018167/"
   },
   "lat": 28.378349,
   "lng": 129.492157,
   "geoLevel": "block"
  },
  {
   "id": "naze-200",
   "area": "naze",
   "num": 200,
   "name": "郷土料理 春",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬金久町6-12",
   "fullAddr": "鹿児島県奄美市名瀬金久町6-12",
   "addrNote": null,
   "tel": "0997-52-7628",
   "hours": "18:00〜23:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013690/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013690/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013690/"
   },
   "lat": 28.380894,
   "lng": 129.491684,
   "geoLevel": "block"
  },
  {
   "id": "naze-201",
   "area": "naze",
   "num": 201,
   "name": "ふみな食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬久里町14-17",
   "fullAddr": "鹿児島県奄美市名瀬久里町14-17",
   "addrNote": null,
   "tel": "0997-52-1757",
   "hours": "月〜土 11:00〜20:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004592/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004592/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004592/"
   },
   "lat": 28.373459,
   "lng": 129.49791,
   "geoLevel": "block"
  },
  {
   "id": "naze-202",
   "area": "naze",
   "num": 202,
   "name": "肉匠 秀蔵",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬鳩浜町263-2",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町263-2",
   "addrNote": null,
   "tel": "0997-69-3736",
   "hours": "月〜水・金・土 18:30〜22:00",
   "holiday": "木曜日・日曜日",
   "meal": {
    "dinner": "18:30〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012828/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012828/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012828/"
   },
   "lat": 28.399668,
   "lng": 129.522018,
   "geoLevel": "block"
  },
  {
   "id": "kasari-26",
   "area": "kasari",
   "num": 26,
   "name": "Kitchen マカロニ",
   "genre": "fast",
   "island": null,
   "addr": "笠利町大字中金久43",
   "fullAddr": "鹿児島県奄美市笠利町大字中金久43",
   "addrNote": null,
   "tel": null,
   "hours": "9:30〜売り切れ次第終了",
   "holiday": "日曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016005/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016005/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016005/"
   },
   "lat": 28.444548,
   "lng": 129.682129,
   "geoLevel": "village"
  },
  {
   "id": "naze-203",
   "area": "naze",
   "num": 203,
   "name": "ほっともっと 奄美小前店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬石橋町17-21",
   "fullAddr": "鹿児島県奄美市名瀬石橋町17-21",
   "addrNote": null,
   "tel": "0997-52-3483",
   "hours": "7:00〜21:00",
   "holiday": "1月1日・2日",
   "meal": {
    "lunch": "7:00〜21:00",
    "dinner": "7:00〜21:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46008996/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008996/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008996/"
   },
   "lat": 28.372761,
   "lng": 129.498459,
   "geoLevel": "block"
  },
  {
   "id": "naze-204",
   "area": "naze",
   "num": 204,
   "name": "キャンティーン",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町8-13",
   "fullAddr": "鹿児島県奄美市名瀬金久町8-13",
   "addrNote": null,
   "tel": "090-7449-5701",
   "hours": "月〜土 19:00〜24:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "19:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012009/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012009/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012009/"
   },
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  },
  {
   "id": "naze-205",
   "area": "naze",
   "num": 205,
   "name": "夢てまり",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬幸町19-4",
   "fullAddr": "鹿児島県奄美市名瀬幸町19-4",
   "addrNote": null,
   "tel": "090-5022-7639",
   "hours": "19:00〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "19:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013566/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013566/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013566/"
   },
   "lat": 28.377672,
   "lng": 129.493973,
   "geoLevel": "block"
  },
  {
   "id": "naze-206",
   "area": "naze",
   "num": 206,
   "name": "屋台村 十八番",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬浦上町6-21",
   "fullAddr": "鹿児島県奄美市名瀬浦上町6-21",
   "addrNote": null,
   "tel": null,
   "hours": "火〜日 11:00〜14:30、18:00〜22:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:00〜14:30",
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016366/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016366/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016366/"
   },
   "lat": 28.393429,
   "lng": 129.533829,
   "geoLevel": "village"
  },
  {
   "id": "sumiyou-9",
   "area": "sumiyou",
   "num": 9,
   "name": "おおきに",
   "genre": "restaurant",
   "island": null,
   "addr": "住用町市54",
   "fullAddr": "鹿児島県奄美市住用町市54",
   "addrNote": null,
   "tel": "0997-69-2866",
   "hours": "11:00〜14:00、17:00〜20:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018683/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018683/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018683/"
   },
   "lat": 28.215141,
   "lng": 129.453705,
   "geoLevel": "village"
  },
  {
   "id": "naze-207",
   "area": "naze",
   "num": 207,
   "name": "新港 軽食 喫茶 シャーク",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬塩浜町2281",
   "fullAddr": "鹿児島県奄美市名瀬塩浜町2281",
   "addrNote": null,
   "tel": null,
   "hours": "11:30〜13:30、17:30〜21:00(モーニング4:00〜8:00頃は2024年7月時点で休止中)",
   "holiday": "フェリー欠航時（基本無休）",
   "meal": {
    "lunch": "11:30〜13:30",
    "dinner": "17:30〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46010400/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010400/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010400/"
   },
   "lat": 28.38751,
   "lng": 129.493454,
   "geoLevel": "village"
  },
  {
   "id": "kasari-27",
   "area": "kasari",
   "num": 27,
   "name": "アイリス",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町大字須野94",
   "fullAddr": "鹿児島県奄美市笠利町大字須野94",
   "addrNote": null,
   "tel": "0997-63-8538",
   "hours": "11:00〜15:30、17:30〜22:30",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜15:30",
    "dinner": "17:30〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004814/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004814/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004814/"
   },
   "lat": 28.468012,
   "lng": 129.703079,
   "geoLevel": "village"
  },
  {
   "id": "naze-208",
   "area": "naze",
   "num": 208,
   "name": "三宝連",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬鳩浜町290",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町290",
   "addrNote": null,
   "tel": "0997-52-5766",
   "hours": null,
   "holiday": "日曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004653/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004653/",
   "asOf": "2026年12月",
   "lat": 28.39908,
   "lng": 129.521851,
   "geoLevel": "block"
  },
  {
   "id": "naze-209",
   "area": "naze",
   "num": 209,
   "name": "フランドール 朝日通り店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町5-3",
   "fullAddr": "鹿児島県奄美市名瀬末広町5-3",
   "addrNote": null,
   "tel": "0997-52-7345",
   "hours": "8:00〜19:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "8:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004616/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004616/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004616/"
   },
   "lat": 28.379095,
   "lng": 129.49617,
   "geoLevel": "block"
  },
  {
   "id": "naze-210",
   "area": "naze",
   "num": 210,
   "name": "ティーダカフェ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬浦上町13-7",
   "fullAddr": "鹿児島県奄美市名瀬浦上町13-7",
   "addrNote": null,
   "tel": "080-5280-7682",
   "hours": "10:30〜15:30、18:00〜23:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "10:30〜15:30",
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006559/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006559/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006559/"
   },
   "lat": 28.393429,
   "lng": 129.533829,
   "geoLevel": "village"
  },
  {
   "id": "naze-211",
   "area": "naze",
   "num": 211,
   "name": "オリーブハウス",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町18-19 いずみビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬港町18-19 いずみビル 1F",
   "addrNote": null,
   "tel": "080-1765-9092",
   "hours": "金・土 17:00〜22:00",
   "holiday": "月火水木日",
   "meal": {
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016440/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016440/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016440/"
   },
   "lat": 28.380121,
   "lng": 129.496643,
   "geoLevel": "block"
  },
  {
   "id": "naze-212",
   "area": "naze",
   "num": 212,
   "name": "健康発酵カフェ らしくラス",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬朝仁町22-11",
   "fullAddr": "鹿児島県奄美市名瀬朝仁町22-11",
   "addrNote": null,
   "tel": "070-3208-0143",
   "hours": "月〜土 11:00〜17:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017689/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017689/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017689/"
   },
   "lat": 28.398388,
   "lng": 129.480225,
   "geoLevel": "block"
  },
  {
   "id": "naze-213",
   "area": "naze",
   "num": 213,
   "name": "九四三四",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬幸町8-1 松ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬幸町8-1 松ビル 1F",
   "addrNote": null,
   "tel": null,
   "hours": "17:00〜翌1:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜翌1:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018627/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018627/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018627/"
   },
   "lat": 28.379225,
   "lng": 129.494217,
   "geoLevel": "block"
  },
  {
   "id": "naze-214",
   "area": "naze",
   "num": 214,
   "name": "Little BAY coffee & ice cream 名瀬店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬幸町8-2 重信ビル 101",
   "fullAddr": "鹿児島県奄美市名瀬幸町8-2 重信ビル 101",
   "addrNote": null,
   "tel": "0997-58-5607",
   "hours": "7:30〜18:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "7:30〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018983/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018983/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018983/"
   },
   "lat": 28.379225,
   "lng": 129.494217,
   "geoLevel": "block"
  },
  {
   "id": "kasari-28",
   "area": "kasari",
   "num": 28,
   "name": "cafe 松ェ門",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町大字宇宿2152-5",
   "fullAddr": "鹿児島県奄美市笠利町大字宇宿2152-5",
   "addrNote": null,
   "tel": "070-1316-9492",
   "hours": "土・日 11:00〜16:00",
   "holiday": "月〜金",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46019353/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46019353/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46019353/"
   },
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "naze-215",
   "area": "naze",
   "num": 215,
   "name": "クレープとたいやきの店 あーる",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町16-6",
   "fullAddr": "鹿児島県奄美市名瀬末広町16-6",
   "addrNote": null,
   "tel": "0997-52-7712",
   "hours": "13:00〜18:00",
   "holiday": null,
   "meal": {
    "lunch": "13:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015393/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015393/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015393/"
   },
   "lat": 28.377562,
   "lng": 129.495392,
   "geoLevel": "block"
  },
  {
   "id": "naze-216",
   "area": "naze",
   "num": 216,
   "name": "ママざにあ",
   "genre": "fast",
   "island": null,
   "addr": "名瀬幸町12-5",
   "fullAddr": "鹿児島県奄美市名瀬幸町12-5",
   "addrNote": null,
   "tel": null,
   "hours": "9:00〜売り切れ次第終了",
   "holiday": "土曜日・日曜日・祝日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016041/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016041/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016041/"
   },
   "lat": 28.378868,
   "lng": 129.492554,
   "geoLevel": "block"
  },
  {
   "id": "naze-217",
   "area": "naze",
   "num": 217,
   "name": "haru時計",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬大熊町1-6",
   "fullAddr": "鹿児島県奄美市名瀬大熊町1-6",
   "addrNote": null,
   "tel": null,
   "hours": "水〜土 13:00〜18:30、日 11:00〜売り切れ次第",
   "holiday": "月曜日・火曜日",
   "meal": {
    "lunch": "13:00〜18:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016042/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016042/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016042/"
   },
   "lat": 28.403503,
   "lng": 129.52063,
   "geoLevel": "block"
  },
  {
   "id": "naze-218",
   "area": "naze",
   "num": 218,
   "name": "酒池肉林",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬金久町16-7",
   "fullAddr": "鹿児島県奄美市名瀬金久町16-7",
   "addrNote": null,
   "tel": "090-5995-2929",
   "hours": "18:00〜23:30",
   "holiday": "火曜日",
   "meal": {
    "dinner": "18:00〜23:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016759/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016759/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016759/"
   },
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block"
  },
  {
   "id": "kasari-29",
   "area": "kasari",
   "num": 29,
   "name": "あやまる牧場カフェ POKA PUKA",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町須野660",
   "fullAddr": "鹿児島県奄美市笠利町須野660",
   "addrNote": null,
   "tel": null,
   "hours": "11:00〜15:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014748/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014748/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014748/"
   },
   "lat": 28.468012,
   "lng": 129.703079,
   "geoLevel": "village"
  },
  {
   "id": "naze-219",
   "area": "naze",
   "num": 219,
   "name": "レモン",
   "genre": "fast",
   "island": null,
   "addr": "名瀬長浜町25-17",
   "fullAddr": "鹿児島県奄美市名瀬長浜町25-17",
   "addrNote": null,
   "tel": "0997-69-4862",
   "hours": "月〜土 8:00〜17:00(弁当販売は10:00〜)",
   "holiday": "日曜日",
   "meal": {
    "lunch": "8:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018636/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018636/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018636/"
   },
   "lat": 28.395992,
   "lng": 129.494507,
   "geoLevel": "block"
  },
  {
   "id": "kasari-30",
   "area": "kasari",
   "num": 30,
   "name": "ステーキ&ビストロ 田",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町手花部299-2",
   "fullAddr": "鹿児島県奄美市笠利町手花部299-2",
   "addrNote": null,
   "tel": "0997-63-2026",
   "hours": "月・木〜日 11:30〜13:45、18:00〜20:00",
   "holiday": "火曜日・水曜日",
   "meal": {
    "lunch": "11:30〜13:45",
    "dinner": "18:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017319/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017319/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017319/"
   },
   "lat": 28.444433,
   "lng": 129.673874,
   "geoLevel": "village"
  },
  {
   "id": "naze-220",
   "area": "naze",
   "num": 220,
   "name": "こいき",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬金久町13-3",
   "fullAddr": "鹿児島県奄美市名瀬金久町13-3",
   "addrNote": null,
   "tel": "0997-53-0468",
   "hours": "火〜土 18:30〜24:00",
   "holiday": "月曜日・日曜日",
   "meal": {
    "dinner": "18:30〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004891/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004891/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004891/"
   },
   "lat": 28.381067,
   "lng": 129.490936,
   "geoLevel": "block"
  },
  {
   "id": "naze-221",
   "area": "naze",
   "num": 221,
   "name": "豊食品工業所",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町23-15",
   "fullAddr": "鹿児島県奄美市名瀬港町23-15",
   "addrNote": null,
   "tel": "0997-52-0613",
   "hours": "月〜土 9:00〜18:00(木は〜17:00)",
   "holiday": "日曜日",
   "meal": {
    "lunch": "9:00〜18:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "http://yutakashokuhin.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010790/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010790/"
   },
   "lat": 28.380087,
   "lng": 129.497314,
   "geoLevel": "block"
  },
  {
   "id": "naze-222",
   "area": "naze",
   "num": 222,
   "name": "ひろの",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬柳町10-10",
   "fullAddr": "鹿児島県奄美市名瀬柳町10-10",
   "addrNote": null,
   "tel": "0997-53-3668",
   "hours": "18:00〜24:00",
   "holiday": "水曜日",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004693/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004693/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004693/"
   },
   "lat": 28.380009,
   "lng": 129.490845,
   "geoLevel": "block"
  },
  {
   "id": "naze-223",
   "area": "naze",
   "num": 223,
   "name": "好香",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町11-12 シティハウスビル102号",
   "fullAddr": "鹿児島県奄美市名瀬入舟町11-12 シティハウスビル102号",
   "addrNote": null,
   "tel": "0997-52-2905",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46009093/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46009093/",
   "asOf": "2026年12月",
   "lat": 28.380882,
   "lng": 129.493469,
   "geoLevel": "block"
  },
  {
   "id": "naze-224",
   "area": "naze",
   "num": 224,
   "name": "ほっともっと 名瀬港町店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬港町3-16",
   "fullAddr": "鹿児島県奄美市名瀬港町3-16",
   "addrNote": null,
   "tel": "0997-57-6045",
   "hours": "9:00〜23:00",
   "holiday": null,
   "meal": {
    "lunch": "9:00〜23:00",
    "dinner": "9:00〜23:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017137/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017137/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017137/"
   },
   "lat": 28.38031,
   "lng": 129.494476,
   "geoLevel": "block"
  },
  {
   "id": "naze-225",
   "area": "naze",
   "num": 225,
   "name": "ティダマンディ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬大字大熊1389",
   "fullAddr": "鹿児島県奄美市名瀬大字大熊1389",
   "addrNote": null,
   "tel": "0997-54-3678",
   "hours": "火〜日 18:00〜23:30",
   "holiday": "月曜日",
   "meal": {
    "dinner": "18:00〜23:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46008088/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008088/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008088/"
   },
   "lat": 28.413351,
   "lng": 129.519318,
   "geoLevel": "village"
  },
  {
   "id": "naze-226",
   "area": "naze",
   "num": 226,
   "name": "海の家",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬大字朝仁453-18",
   "fullAddr": "鹿児島県奄美市名瀬大字朝仁453-18",
   "addrNote": null,
   "tel": "090-6637-9737",
   "hours": "水 11:00〜15:00、金〜日 11:00〜17:00",
   "holiday": "月曜日・火曜日・木曜日",
   "meal": {
    "lunch": "11:00〜15:00／11:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016043/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016043/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016043/"
   },
   "lat": 28.400007,
   "lng": 129.477921,
   "geoLevel": "block"
  },
  {
   "id": "naze-228",
   "area": "naze",
   "num": 228,
   "name": "奄音",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬久里町1-20",
   "fullAddr": "鹿児島県奄美市名瀬久里町1-20",
   "addrNote": null,
   "tel": null,
   "hours": "18:00〜24:00",
   "holiday": "木曜日",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016059/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016059/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016059/"
   },
   "lat": 28.375896,
   "lng": 129.497147,
   "geoLevel": "block"
  },
  {
   "id": "naze-229",
   "area": "naze",
   "num": 229,
   "name": "シェモア",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬入舟町11-12 2F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町11-12 2F",
   "addrNote": null,
   "tel": "080-2747-5393",
   "hours": "12:00〜17:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "12:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016760/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016760/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016760/"
   },
   "lat": 28.380882,
   "lng": 129.493469,
   "geoLevel": "block"
  },
  {
   "id": "kasari-31",
   "area": "kasari",
   "num": 31,
   "name": "たこ照",
   "genre": "fast",
   "island": null,
   "addr": "笠利町手花部3100",
   "fullAddr": "鹿児島県奄美市笠利町手花部3100",
   "addrNote": null,
   "tel": "080-3907-7850",
   "hours": "月・金 15:00〜20:00、土・日祝 11:00〜20:00",
   "holiday": "火曜日・水曜日・木曜日",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "15:00〜20:00／11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011920/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011920/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011920/"
   },
   "lat": 28.444433,
   "lng": 129.673874,
   "geoLevel": "village"
  },
  {
   "id": "naze-230",
   "area": "naze",
   "num": 230,
   "name": "たかくら",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬金久町7-1",
   "fullAddr": "鹿児島県奄美市名瀬金久町7-1",
   "addrNote": null,
   "tel": "0997-58-8332",
   "hours": "17:00〜24:00(料理L.O.23:00)",
   "holiday": null,
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018094/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018094/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018094/"
   },
   "lat": 28.380447,
   "lng": 129.491943,
   "geoLevel": "block"
  },
  {
   "id": "naze-231",
   "area": "naze",
   "num": 231,
   "name": "ゴンドワナ コーヒー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町12-23",
   "fullAddr": "鹿児島県奄美市名瀬末広町12-23",
   "addrNote": null,
   "tel": "070-4084-8412",
   "hours": "火 11:00〜15:00、水 11:30〜14:30、金・土 11:00〜14:30",
   "holiday": "月曜日・木曜日・日曜日",
   "meal": {
    "lunch": "11:00〜15:00／11:30〜14:30／11:00〜14:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016653/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016653/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016653/"
   },
   "lat": 28.37812,
   "lng": 129.496277,
   "geoLevel": "block"
  },
  {
   "id": "naze-232",
   "area": "naze",
   "num": 232,
   "name": "カフェ キョール",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬小浜町22-2",
   "fullAddr": "鹿児島県奄美市名瀬小浜町22-2",
   "addrNote": null,
   "tel": "0997-69-3821",
   "hours": "10:00〜16:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "10:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013524/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013524/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013524/"
   },
   "lat": 28.383343,
   "lng": 129.500641,
   "geoLevel": "block"
  },
  {
   "id": "naze-233",
   "area": "naze",
   "num": 233,
   "name": "惣菜 あいかわ",
   "genre": "fast",
   "island": null,
   "addr": "名瀬石橋町20-30",
   "fullAddr": "鹿児島県奄美市名瀬石橋町20-30",
   "addrNote": null,
   "tel": "0997-52-6046",
   "hours": "火〜土 8:00〜18:00",
   "holiday": "月曜日・日曜日",
   "meal": {
    "lunch": "8:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016119/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016119/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016119/"
   },
   "lat": 28.372749,
   "lng": 129.499359,
   "geoLevel": "block"
  },
  {
   "id": "sumiyou-10",
   "area": "sumiyou",
   "num": 10,
   "name": "くまもと弁当",
   "genre": "fast",
   "island": null,
   "addr": "住用町大字見里334",
   "fullAddr": "鹿児島県奄美市住用町大字見里334",
   "addrNote": null,
   "tel": "0997-69-5326",
   "hours": "月〜土 6:30〜13:00",
   "holiday": "日曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016138/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016138/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016138/"
   },
   "lat": 28.27828,
   "lng": 129.440857,
   "geoLevel": "village",
   "meal": {
    "lunch": "6:30〜13:00（月〜土）"
   }
  },
  {
   "id": "naze-234",
   "area": "naze",
   "num": 234,
   "name": "花田ミキ店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬佐大熊町15-21",
   "fullAddr": "鹿児島県奄美市名瀬佐大熊町15-21",
   "addrNote": null,
   "tel": "0997-52-0011",
   "hours": "月〜土 9:00〜19:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "9:00〜19:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002388/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002388/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002388/"
   },
   "lat": 28.391153,
   "lng": 129.505569,
   "geoLevel": "block"
  },
  {
   "id": "naze-235",
   "area": "naze",
   "num": 235,
   "name": "里村らーめん",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬長浜町21-26",
   "fullAddr": "鹿児島県奄美市名瀬長浜町21-26",
   "addrNote": null,
   "tel": "0997-53-9660",
   "hours": "11:00〜14:00、18:00〜20:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "18:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004487/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004487/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004487/"
   },
   "lat": 28.395649,
   "lng": 129.494644,
   "geoLevel": "block"
  },
  {
   "id": "naze-236",
   "area": "naze",
   "num": 236,
   "name": "醗酵ドリンクの店 たゆたう",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町11-12 1C",
   "fullAddr": "鹿児島県奄美市名瀬末広町11-12 1C",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017362/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017362/",
   "asOf": "2026年12月",
   "lat": 28.378077,
   "lng": 129.495804,
   "geoLevel": "block"
  },
  {
   "id": "kasari-32",
   "area": "kasari",
   "num": 32,
   "name": "凪屋",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町川上1890",
   "fullAddr": "鹿児島県奄美市笠利町川上1890",
   "addrNote": null,
   "tel": "0997-55-2259",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016681/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016681/",
   "asOf": "2026年12月",
   "lat": 28.483088,
   "lng": 129.668854,
   "geoLevel": "village"
  },
  {
   "id": "naze-237",
   "area": "naze",
   "num": 237,
   "name": "美波鮓",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬長浜町12-1",
   "fullAddr": "鹿児島県奄美市名瀬長浜町12-1",
   "addrNote": null,
   "tel": "0997-52-6367",
   "hours": "月〜土 11:00〜22:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "11:00〜22:00",
    "dinner": "11:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004646/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004646/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004646/"
   },
   "lat": 28.393057,
   "lng": 129.494598,
   "geoLevel": "block"
  },
  {
   "id": "naze-238",
   "area": "naze",
   "num": 238,
   "name": "リマーレアマミ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬矢之脇町32-2 Hotel Yui-ness-Amami マリンタウン 1F",
   "fullAddr": "鹿児島県奄美市名瀬矢之脇町32-2 Hotel Yui-ness-Amami マリンタウン 1F",
   "addrNote": null,
   "tel": "090-5125-8141",
   "hours": "火〜日 8:00〜18:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "8:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018899/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018899/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018899/"
   },
   "lat": 28.383995,
   "lng": 129.491669,
   "geoLevel": "village"
  },
  {
   "id": "naze-239",
   "area": "naze",
   "num": 239,
   "name": "キャロット",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬浦上町41-2",
   "fullAddr": "鹿児島県奄美市名瀬浦上町41-2",
   "addrNote": null,
   "tel": "0997-52-3623",
   "hours": "10:00〜23:00",
   "holiday": null,
   "meal": {
    "lunch": "10:00〜23:00",
    "dinner": "10:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004546/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004546/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004546/"
   },
   "lat": 28.393429,
   "lng": 129.533829,
   "geoLevel": "village"
  },
  {
   "id": "kasari-33",
   "area": "kasari",
   "num": 33,
   "name": "波のり哲太",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町笠利3044-1",
   "fullAddr": "鹿児島県奄美市笠利町笠利3044-1",
   "addrNote": null,
   "tel": "090-9076-7248",
   "hours": "11:00〜15:30",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜15:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018620/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018620/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018620/"
   },
   "lat": 28.487978,
   "lng": 129.689621,
   "geoLevel": "village"
  },
  {
   "id": "naze-240",
   "area": "naze",
   "num": 240,
   "name": "もりくま屋",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬佐大熊町24-2",
   "fullAddr": "鹿児島県奄美市名瀬佐大熊町24-2",
   "addrNote": null,
   "tel": "0997-57-0078",
   "hours": "土・日 16:00〜19:00",
   "holiday": "月〜金",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016374/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016374/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016374/"
   },
   "lat": 28.39152,
   "lng": 129.506256,
   "geoLevel": "block"
  },
  {
   "id": "naze-241",
   "area": "naze",
   "num": 241,
   "name": "米処 五右衛門",
   "genre": "fast",
   "island": null,
   "addr": "名瀬浦上1128-15",
   "fullAddr": "鹿児島県奄美市名瀬浦上1128-15",
   "addrNote": null,
   "tel": "0997-52-0901",
   "hours": "月〜金 7:00〜13:00",
   "holiday": "土曜日・日曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016376/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016376/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016376/"
   },
   "lat": 28.386848,
   "lng": 129.543976,
   "geoLevel": "village",
   "meal": {
    "lunch": "7:00〜13:00（月〜金）"
   }
  },
  {
   "id": "naze-242",
   "area": "naze",
   "num": 242,
   "name": "焼肉五苑 奄美屋仁川店",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町18-1 ソシアルビル",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-1 ソシアルビル",
   "addrNote": null,
   "tel": "0997-53-2983",
   "hours": "月・土 11:00〜14:00(L.O.13:30)、17:00〜22:30(料理L.O.21:30、ドリンクL.O.22:00)/火〜金 17:00〜22:30/日 11:00〜14:00、17:00〜23:00(L.O.22:30)",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜22:30／17:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.y-goen.com/store/%E5%A5%84%E7%BE%8E%E5%B1%8B%E4%BB%81%E5%B7%9D%E5%BA%97/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004527/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004527/"
   },
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-243",
   "area": "naze",
   "num": 243,
   "name": "与那城つきあげ店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬港町22-28 与那城ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬港町22-28 与那城ビル 1F",
   "addrNote": null,
   "tel": "0997-52-2706",
   "hours": "月〜水・金・土 7:00〜14:00",
   "holiday": "木曜日・日曜日",
   "meal": {
    "lunch": "7:00〜14:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018541/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018541/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018541/"
   },
   "lat": 28.379654,
   "lng": 129.497299,
   "geoLevel": "block"
  },
  {
   "id": "naze-244",
   "area": "naze",
   "num": 244,
   "name": "サンセット大浜",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬大字小宿701-1",
   "fullAddr": "鹿児島県奄美市名瀬大字小宿701-1",
   "addrNote": null,
   "tel": "0997-54-8315",
   "hours": "9:30〜18:00",
   "holiday": null,
   "meal": {
    "lunch": "9:30〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016079/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016079/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016079/"
   },
   "lat": 28.38316,
   "lng": 129.467789,
   "geoLevel": "village"
  },
  {
   "id": "naze-245",
   "area": "naze",
   "num": 245,
   "name": "宝勢丸",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬大熊577-4",
   "fullAddr": "鹿児島県奄美市名瀬大熊577-4",
   "addrNote": null,
   "tel": "0997-52-1418",
   "hours": "8:30〜19:00(11月〜2月は〜18:00)",
   "holiday": "不定休",
   "meal": {
    "lunch": "8:30〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002390/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002390/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002390/"
   },
   "lat": 28.402708,
   "lng": 129.521149,
   "geoLevel": "block"
  },
  {
   "id": "naze-246",
   "area": "naze",
   "num": 246,
   "name": "とみや",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町1-24",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-24",
   "addrNote": null,
   "tel": "0997-52-0632",
   "hours": "月〜土 9:30〜19:00、日 10:00〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "9:30〜19:00／10:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46010788/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010788/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010788/"
   },
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-247",
   "area": "naze",
   "num": 247,
   "name": "なかむら",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬鳩浜町98-2",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町98-2",
   "addrNote": null,
   "tel": "0997-53-4443",
   "hours": "10:00〜22:00",
   "holiday": null,
   "meal": {
    "lunch": "10:00〜22:00",
    "dinner": "10:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004648/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004648/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004648/"
   },
   "lat": 28.398975,
   "lng": 129.519058,
   "geoLevel": "block"
  },
  {
   "id": "naze-248",
   "area": "naze",
   "num": 248,
   "name": "串焼島料理和み",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬港町3-9",
   "fullAddr": "鹿児島県奄美市名瀬港町3-9",
   "addrNote": null,
   "tel": "0997-52-9050",
   "hours": "月〜金 11:30〜14:00(L.O.13:30)、17:00〜23:00(L.O.22:30)/日 17:00〜23:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013582/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013582/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013582/"
   },
   "lat": 28.38031,
   "lng": 129.494476,
   "geoLevel": "block"
  },
  {
   "id": "naze-249",
   "area": "naze",
   "num": 249,
   "name": "堀口園",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町2-24",
   "fullAddr": "鹿児島県奄美市名瀬末広町2-24",
   "addrNote": null,
   "tel": "0997-52-0201",
   "hours": "9:00〜19:30",
   "holiday": "不定休",
   "meal": {
    "lunch": "9:00〜19:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004630/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004630/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004630/"
   },
   "lat": 28.379322,
   "lng": 129.494934,
   "geoLevel": "block"
  },
  {
   "id": "kasari-34",
   "area": "kasari",
   "num": 34,
   "name": "al mar（アルマール）",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町節田1648-8",
   "fullAddr": "鹿児島県奄美市笠利町節田1648-8",
   "addrNote": null,
   "tel": null,
   "hours": "月・火・金〜日 8:30〜16:00(朝食 8:30〜10:30、ランチ 11:00〜売り切れまで・テイクアウト可、6月は9:00〜16:00)",
   "holiday": "水曜日・木曜日",
   "meal": {
    "lunch": "8:30〜16:00／9:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017680/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017680/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017680/"
   },
   "lat": 28.421741,
   "lng": 129.693466,
   "geoLevel": "village"
  },
  {
   "id": "naze-250",
   "area": "naze",
   "num": 250,
   "name": "奄美アジアンカフェ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町1-11 グリーンストア末広店 1F",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-11 グリーンストア末広店 1F",
   "addrNote": null,
   "tel": "0997-57-1011",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018528/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018528/",
   "asOf": "2026年12月",
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-251",
   "area": "naze",
   "num": 251,
   "name": "ホリデイ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町2-6 堀口園ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬末広町2-6 堀口園ビル 1F",
   "addrNote": null,
   "tel": "070-4123-9656",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014956/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014956/",
   "asOf": "2026年12月",
   "lat": 28.379322,
   "lng": 129.494934,
   "geoLevel": "block"
  },
  {
   "id": "naze-252",
   "area": "naze",
   "num": 252,
   "name": "のげら～めん食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬大字浦上1324-3 T-MAX 奄美大島一号店敷地内",
   "fullAddr": "鹿児島県奄美市名瀬大字浦上1324-3 T-MAX 奄美大島一号店敷地内",
   "addrNote": null,
   "tel": null,
   "hours": "11:00〜16:00",
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018182/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018182/",
   "asOf": "2026年12月",
   "lat": 28.386848,
   "lng": 129.543976,
   "geoLevel": "village",
   "hoursSrc": {
    "name": "九州とんこつ のげら～ 公式サイト（会社概要の店舗一覧）",
    "url": "https://nogera.jp/company/"
   },
   "meal": {
    "lunch": "11:00〜16:00"
   }
  },
  {
   "id": "naze-253",
   "area": "naze",
   "num": 253,
   "name": "Noodle Shop 祐",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬真名津町4-5",
   "fullAddr": "鹿児島県奄美市名瀬真名津町4-5",
   "addrNote": null,
   "tel": "0997-54-3344",
   "hours": "月 11:00〜14:00、水〜金 11:00〜14:00・17:30〜20:30、土・日 11:00〜14:30",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜14:00／11:00〜14:30",
    "dinner": "17:30〜20:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014835/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014835/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014835/"
   },
   "lat": 28.367172,
   "lng": 129.498505,
   "geoLevel": "block"
  },
  {
   "id": "kasari-35",
   "area": "kasari",
   "num": 35,
   "name": "やみつきからあげ",
   "genre": "fast",
   "island": null,
   "addr": "笠利町大字喜瀬75",
   "fullAddr": "鹿児島県奄美市笠利町大字喜瀬75",
   "addrNote": null,
   "tel": "080-8367-9944",
   "hours": "10:30〜13:50、16:00〜18:50",
   "holiday": "不定休",
   "meal": {
    "lunch": "10:30〜13:50"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016386/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016386/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016386/"
   },
   "lat": 28.439337,
   "lng": 129.656418,
   "geoLevel": "village"
  },
  {
   "id": "naze-254",
   "area": "naze",
   "num": 254,
   "name": "あきつ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬仲勝1302-2",
   "fullAddr": "鹿児島県奄美市名瀬仲勝1302-2",
   "addrNote": null,
   "tel": "0997-54-7830",
   "hours": "12:00〜14:00、19:00〜21:30",
   "holiday": null,
   "meal": {
    "lunch": "12:00〜14:00",
    "dinner": "19:00〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002443/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002443/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002443/"
   },
   "lat": 28.386642,
   "lng": 129.524719,
   "geoLevel": "block"
  },
  {
   "id": "naze-255",
   "area": "naze",
   "num": 255,
   "name": "串金",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬柳町8-1",
   "fullAddr": "鹿児島県奄美市名瀬柳町8-1",
   "addrNote": null,
   "tel": "0997-52-1798",
   "hours": "17:30〜翌2:00",
   "holiday": "年中無休（臨時休業あり）",
   "meal": {
    "dinner": "17:30〜翌2:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004701/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004701/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004701/"
   },
   "lat": 28.379505,
   "lng": 129.49028,
   "geoLevel": "block"
  },
  {
   "id": "naze-256",
   "area": "naze",
   "num": 256,
   "name": "松月堂",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬伊津部町10-9",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町10-9",
   "addrNote": null,
   "tel": "0997-52-1559",
   "hours": "8:00〜18:00",
   "holiday": null,
   "meal": {
    "lunch": "8:00〜18:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004495/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004495/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004495/"
   },
   "lat": 28.378716,
   "lng": 129.49675,
   "geoLevel": "block"
  },
  {
   "id": "kasari-36",
   "area": "kasari",
   "num": 36,
   "name": "パーチェ",
   "genre": "fast",
   "island": null,
   "addr": "笠利町大字節田326-5",
   "fullAddr": "鹿児島県奄美市笠利町大字節田326-5",
   "addrNote": null,
   "tel": "090-6060-1852",
   "hours": "水〜金 10:30〜15:00、土 10:00〜15:00",
   "holiday": "月曜日・火曜日・日曜日",
   "meal": {
    "lunch": "10:30〜15:00／10:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016385/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016385/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016385/"
   },
   "lat": 28.421741,
   "lng": 129.693466,
   "geoLevel": "village"
  },
  {
   "id": "naze-257",
   "area": "naze",
   "num": 257,
   "name": "珈琲 こん日和 港町店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町22-18",
   "fullAddr": "鹿児島県奄美市名瀬港町22-18",
   "addrNote": null,
   "tel": "0997-69-4363",
   "hours": "水〜土 11:00〜17:00／日 13:00〜18:00",
   "holiday": "月曜・火曜・祝日",
   "meal": {
    "lunch": "11:00〜17:00（水〜土）、13:00〜18:00（日）"
   },
   "price": null,
   "kw": null,
   "url": "https://www.coffee-konnichiwa.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015319/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "珈琲こん日和 公式サイト",
    "url": "https://www.coffee-konnichiwa.com/minatomachi"
   },
   "lat": 28.379654,
   "lng": 129.497299,
   "geoLevel": "block"
  },
  {
   "id": "naze-258",
   "area": "naze",
   "num": 258,
   "name": "松喜",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町2-1",
   "fullAddr": "鹿児島県奄美市名瀬入舟町2-1",
   "addrNote": null,
   "tel": "0997-53-7877",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004539/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004539/",
   "asOf": "2026年12月",
   "lat": 28.381483,
   "lng": 129.49379,
   "geoLevel": "block"
  },
  {
   "id": "kasari-37",
   "area": "kasari",
   "num": 37,
   "name": "クル クル",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町用安1257-12",
   "fullAddr": "鹿児島県奄美市笠利町用安1257-12",
   "addrNote": null,
   "tel": "080-9108-8784",
   "hours": "月・水〜日 11:30〜14:00、18:00〜22:00",
   "holiday": "火曜",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013580/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013580/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013580/"
   },
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "naze-259",
   "area": "naze",
   "num": 259,
   "name": "やまと",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬鳩浜町71 1F",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町71 1F",
   "addrNote": null,
   "tel": "0997-52-7700",
   "hours": "月・火・木〜日 11:30〜14:30、17:00〜21:00",
   "holiday": "水曜、第3火曜",
   "meal": {
    "lunch": "11:30〜14:30",
    "dinner": "17:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004654/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004654/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004654/"
   },
   "lat": 28.39938,
   "lng": 129.519989,
   "geoLevel": "block"
  },
  {
   "id": "naze-260",
   "area": "naze",
   "num": 260,
   "name": "味竹ラーメン店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬幸町13-10",
   "fullAddr": "鹿児島県奄美市名瀬幸町13-10",
   "addrNote": null,
   "tel": "0997-52-1685",
   "hours": "月〜土 11:00〜19:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004614/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004614/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004614/"
   },
   "lat": 28.378756,
   "lng": 129.492218,
   "geoLevel": "block"
  },
  {
   "id": "naze-261",
   "area": "naze",
   "num": 261,
   "name": "マンゲツ（満月）",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町2-2",
   "fullAddr": "鹿児島県奄美市名瀬入舟町2-2",
   "addrNote": null,
   "tel": "0997-53-2052",
   "hours": "月・水 16:00〜22:50、木〜日 11:00〜22:50",
   "holiday": "火曜",
   "meal": {
    "lunch": "11:00〜22:50",
    "dinner": "16:00〜22:50／11:00〜22:50"
   },
   "price": null,
   "kw": null,
   "url": "https://o-mangetsu.com/shop/naze/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002385/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002385/"
   },
   "lat": 28.381483,
   "lng": 129.49379,
   "geoLevel": "block"
  },
  {
   "id": "naze-262",
   "area": "naze",
   "num": 262,
   "name": "すし まんてん 朝日店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬朝日町10-4",
   "fullAddr": "鹿児島県奄美市名瀬朝日町10-4",
   "addrNote": null,
   "tel": "0997-69-4810",
   "hours": "月〜金 11:00〜15:00、17:00〜21:00/土・日 11:00〜21:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜15:00／11:00〜21:00",
    "dinner": "17:00〜21:00／11:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-manten.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015107/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015107/"
   },
   "lat": 28.396042,
   "lng": 129.52681,
   "geoLevel": "block"
  },
  {
   "id": "naze-263",
   "area": "naze",
   "num": 263,
   "name": "喜多八",
   "genre": "kyodo",
   "island": null,
   "addr": "名瀬入舟町18-30",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-30",
   "addrNote": null,
   "tel": "0997-54-0586",
   "hours": "18:00〜21:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004518/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004518/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004518/"
   },
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-264",
   "area": "naze",
   "num": 264,
   "name": "寿司 いっちょう",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬鳩浜町58",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町58",
   "addrNote": null,
   "tel": "0997-53-3335",
   "hours": "11:15〜21:00(L.O.20:30)",
   "holiday": null,
   "meal": {
    "lunch": "11:15〜21:00",
    "dinner": "11:15〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017482/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017482/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017482/"
   },
   "lat": 28.399508,
   "lng": 129.51915,
   "geoLevel": "block"
  },
  {
   "id": "naze-265",
   "area": "naze",
   "num": 265,
   "name": "くろべえ",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町5-32",
   "fullAddr": "鹿児島県奄美市名瀬入舟町5-32",
   "addrNote": null,
   "tel": "0997-53-2677",
   "hours": "火〜日 11:00〜14:30、17:00〜20:30",
   "holiday": "月曜",
   "meal": {
    "lunch": "11:00〜14:30",
    "dinner": "17:00〜20:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012660/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012660/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012660/"
   },
   "lat": 28.382769,
   "lng": 129.49295,
   "geoLevel": "block"
  },
  {
   "id": "naze-266",
   "area": "naze",
   "num": 266,
   "name": "やきとり 鳥舗",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町4-5",
   "fullAddr": "鹿児島県奄美市名瀬金久町4-5",
   "addrNote": null,
   "tel": "0997-53-8585",
   "hours": "月〜土 17:30〜23:00",
   "holiday": "日曜",
   "meal": {
    "dinner": "17:30〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://yakitori-toriho.jp/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002379/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002379/"
   },
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
  },
  {
   "id": "naze-267",
   "area": "naze",
   "num": 267,
   "name": "南国飯店",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町5-7",
   "fullAddr": "鹿児島県奄美市名瀬入舟町5-7",
   "addrNote": null,
   "tel": "0997-52-5458",
   "hours": "火・水・金〜日 11:00〜14:00、17:00〜20:30",
   "holiday": "月曜、木曜",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜20:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012219/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012219/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012219/"
   },
   "lat": 28.382769,
   "lng": 129.49295,
   "geoLevel": "block"
  },
  {
   "id": "kasari-38",
   "area": "kasari",
   "num": 38,
   "name": "山一",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町里19-3",
   "fullAddr": "鹿児島県奄美市笠利町里19-3",
   "addrNote": null,
   "tel": "0997-63-1410",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004812/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004812/",
   "asOf": "2026年12月",
   "lat": 28.449841,
   "lng": 129.688873,
   "geoLevel": "village"
  },
  {
   "id": "naze-268",
   "area": "naze",
   "num": 268,
   "name": "すとれーと",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町12-14 宮之原ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町12-14 宮之原ビル 1F",
   "addrNote": null,
   "tel": "0997-54-0471",
   "hours": "11:00〜21:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004543/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004543/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004543/"
   },
   "lat": 28.380655,
   "lng": 129.493607,
   "geoLevel": "block"
  },
  {
   "id": "naze-269",
   "area": "naze",
   "num": 269,
   "name": "ピッコラ フォレスタ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬朝仁町14-1",
   "fullAddr": "鹿児島県奄美市名瀬朝仁町14-1",
   "addrNote": null,
   "tel": "0997-69-3776",
   "hours": "火〜金 11:00〜14:30、18:00〜21:00/土 18:00〜22:00",
   "holiday": "月曜、日曜",
   "meal": {
    "lunch": "11:00〜14:30",
    "dinner": "18:00〜21:00／18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46008580/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008580/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008580/"
   },
   "lat": 28.3979,
   "lng": 129.479965,
   "geoLevel": "block"
  },
  {
   "id": "naze-270",
   "area": "naze",
   "num": 270,
   "name": "さくらダイニング",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入船町9-1",
   "fullAddr": "鹿児島県奄美市名瀬入船町9-1",
   "addrNote": null,
   "tel": "0997-52-8080",
   "hours": "11:30〜14:00",
   "holiday": null,
   "meal": {
    "lunch": "11:30〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006558/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006558/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006558/"
   },
   "lat": 28.381813,
   "lng": 129.494934,
   "geoLevel": "village"
  },
  {
   "id": "naze-271",
   "area": "naze",
   "num": 271,
   "name": "伊勢屋",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬幸町7-1",
   "fullAddr": "鹿児島県奄美市名瀬幸町7-1",
   "addrNote": null,
   "tel": "0997-52-7517",
   "hours": "月・木〜日 18:00〜22:00",
   "holiday": "火曜、水曜",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002377/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002377/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002377/"
   },
   "lat": 28.379238,
   "lng": 129.493851,
   "geoLevel": "block"
  },
  {
   "id": "kasari-39",
   "area": "kasari",
   "num": 39,
   "name": "お食事処 ちゃいるど",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町大字中金久7",
   "fullAddr": "鹿児島県奄美市笠利町大字中金久7",
   "addrNote": null,
   "tel": "090-9567-3963",
   "hours": "火〜日 11:30〜14:00、18:00〜21:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016390/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016390/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016390/"
   },
   "lat": 28.444548,
   "lng": 129.682129,
   "geoLevel": "village"
  },
  {
   "id": "naze-272",
   "area": "naze",
   "num": 272,
   "name": "きんぐす豚",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬朝仁町22-5",
   "fullAddr": "鹿児島県奄美市名瀬朝仁町22-5",
   "addrNote": null,
   "tel": null,
   "hours": "水〜日 11:30〜14:30",
   "holiday": "月曜、火曜",
   "meal": {
    "lunch": "11:30〜14:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015136/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015136/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015136/"
   },
   "lat": 28.398388,
   "lng": 129.480225,
   "geoLevel": "block"
  },
  {
   "id": "naze-273",
   "area": "naze",
   "num": 273,
   "name": "有楽 縁",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬金久町13-3",
   "fullAddr": "鹿児島県奄美市名瀬金久町13-3",
   "addrNote": null,
   "tel": "080-3999-4228",
   "hours": "火・水 18:00〜22:00/木〜土 12:00〜13:30、18:00〜22:00",
   "holiday": "月曜、日曜",
   "meal": {
    "lunch": "12:00〜13:30",
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012033/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012033/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012033/"
   },
   "lat": 28.381067,
   "lng": 129.490936,
   "geoLevel": "block"
  },
  {
   "id": "naze-274",
   "area": "naze",
   "num": 274,
   "name": "港湾食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬塩浜町2278-1",
   "fullAddr": "鹿児島県奄美市名瀬塩浜町2278-1",
   "addrNote": null,
   "tel": "0997-69-3130",
   "hours": "6:00〜13:30、17:00〜19:30",
   "holiday": "お盆、年末年始",
   "meal": {
    "lunch": "6:00〜13:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014888/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014888/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014888/"
   },
   "lat": 28.38751,
   "lng": 129.493454,
   "geoLevel": "village"
  },
  {
   "id": "naze-275",
   "area": "naze",
   "num": 275,
   "name": "むら山",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬有屋町27-7",
   "fullAddr": "鹿児島県奄美市名瀬有屋町27-7",
   "addrNote": null,
   "tel": "0997-53-5231",
   "hours": "月〜土 11:00〜14:30、18:00〜21:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜14:30",
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004713/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004713/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004713/"
   },
   "lat": 28.39212,
   "lng": 129.528503,
   "geoLevel": "block"
  },
  {
   "id": "naze-276",
   "area": "naze",
   "num": 276,
   "name": "ソノカ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬浦上町17-1",
   "fullAddr": "鹿児島県奄美市名瀬浦上町17-1",
   "addrNote": null,
   "tel": "0997-58-4388",
   "hours": "月・火・木〜日 9:00(または11:00)〜20:00",
   "holiday": "水曜",
   "price": null,
   "kw": null,
   "url": "https://sonoka1005.jimdofree.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004932/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004932/"
   },
   "lat": 28.39477,
   "lng": 129.532211,
   "geoLevel": "block",
   "meal": {
    "lunch": "9:00（または11:00）〜20:00",
    "dinner": "〜20:00"
   }
  },
  {
   "id": "naze-277",
   "area": "naze",
   "num": 277,
   "name": "奄美油そば アヤナイ",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬浦上町4-22",
   "fullAddr": "鹿児島県奄美市名瀬浦上町4-22",
   "addrNote": null,
   "tel": null,
   "hours": "11:00〜20:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017221/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017221/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017221/"
   },
   "lat": 28.395205,
   "lng": 129.529602,
   "geoLevel": "block"
  },
  {
   "id": "naze-278",
   "area": "naze",
   "num": 278,
   "name": "すし 碧海",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬柳町11-1 泉ビル",
   "fullAddr": "鹿児島県奄美市名瀬柳町11-1 泉ビル",
   "addrNote": null,
   "tel": "0997-52-1575",
   "hours": "18:00〜",
   "holiday": "不定休（火曜が多い）",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014081/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014081/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014081/"
   },
   "lat": 28.380344,
   "lng": 129.490295,
   "geoLevel": "block",
   "meal": {
    "dinner": "18:00〜"
   }
  },
  {
   "id": "kasari-40",
   "area": "kasari",
   "num": 40,
   "name": "アイランド タイム",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町大字節田2158-4",
   "fullAddr": "鹿児島県奄美市笠利町大字節田2158-4",
   "addrNote": null,
   "tel": "0997-63-2929",
   "hours": "月・水・木・土・日 9:30〜18:00",
   "holiday": "火曜、金曜",
   "meal": {
    "lunch": "9:30〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.maruhiragrouppr.com/island",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014950/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014950/"
   },
   "lat": 28.421741,
   "lng": 129.693466,
   "geoLevel": "village"
  },
  {
   "id": "kasari-41",
   "area": "kasari",
   "num": 41,
   "name": "シートピア",
   "genre": "fast",
   "island": null,
   "addr": "笠利町和野字長濱金久374-4",
   "fullAddr": "鹿児島県奄美市笠利町和野字長濱金久374-4",
   "addrNote": "奄美空港2階の搭乗待合室（保安検査の先）",
   "tel": "0997-63-2251",
   "hours": "8:20〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "8:20〜19:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46010789/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010789/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010789/"
   },
   "lat": 28.430063,
   "lng": 129.70314,
   "geoLevel": "village"
  },
  {
   "id": "naze-279",
   "area": "naze",
   "num": 279,
   "name": "回転寿司まんてん 小浜店",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬小浜町27-6",
   "fullAddr": "鹿児島県奄美市名瀬小浜町27-6",
   "addrNote": null,
   "tel": "0997-53-3312",
   "hours": "11:00〜21:30",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜21:30",
    "dinner": "11:00〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-manten.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008087/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008087/"
   },
   "lat": 28.387156,
   "lng": 129.502548,
   "geoLevel": "block"
  },
  {
   "id": "kasari-42",
   "area": "kasari",
   "num": 42,
   "name": "オハナ",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町大字節田1664-1",
   "fullAddr": "鹿児島県奄美市笠利町大字節田1664-1",
   "addrNote": null,
   "tel": "0997-63-1063",
   "hours": "月・火・木〜日 11:30〜15:00、18:00〜22:00",
   "holiday": "水曜",
   "meal": {
    "lunch": "11:30〜15:00",
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://ohana-amami.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004482/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004482/"
   },
   "lat": 28.421741,
   "lng": 129.693466,
   "geoLevel": "village"
  },
  {
   "id": "naze-280",
   "area": "naze",
   "num": 280,
   "name": "SANDWICH CAFE 奄美",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町10-3",
   "fullAddr": "鹿児島県奄美市名瀬末広町10-3",
   "addrNote": null,
   "tel": "0997-52-1207",
   "hours": "月〜金 7:30〜19:00/土・日 7:30〜18:30",
   "holiday": null,
   "meal": {
    "lunch": "7:30〜19:00／7:30〜18:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018099/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018099/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018099/"
   },
   "lat": 28.378073,
   "lng": 129.495331,
   "geoLevel": "block"
  },
  {
   "id": "kasari-43",
   "area": "kasari",
   "num": 43,
   "name": "レスト＆ロッジ 翔",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町宇宿2152-1",
   "fullAddr": "鹿児島県奄美市笠利町宇宿2152-1",
   "addrNote": null,
   "tel": "0997-63-8588",
   "hours": "11:30〜15:00、18:30〜21:00(弁当予約は10:00まで)",
   "holiday": "無休",
   "meal": {
    "lunch": "11:30〜15:00",
    "dinner": "18:30〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002446/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002446/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002446/"
   },
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "naze-281",
   "area": "naze",
   "num": 281,
   "name": "バイ ザ ツリー コーヒー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬幸町4-1",
   "fullAddr": "鹿児島県奄美市名瀬幸町4-1",
   "addrNote": null,
   "tel": null,
   "hours": "月〜木・祝・祝前日・祝後日 7:30〜18:00/金〜日 7:30〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "7:30〜18:00／7:30〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.bythetreecoffee.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016107/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016107/"
   },
   "lat": 28.37985,
   "lng": 129.493393,
   "geoLevel": "block"
  },
  {
   "id": "naze-282",
   "area": "naze",
   "num": 282,
   "name": "だるまさんラーメン",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入船町15-9",
   "fullAddr": "鹿児島県奄美市名瀬入船町15-9",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017103/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017103/",
   "asOf": "2026年12月",
   "lat": 28.381813,
   "lng": 129.494934,
   "geoLevel": "village"
  },
  {
   "id": "naze-283",
   "area": "naze",
   "num": 283,
   "name": "奄美 きょら海工房 朝日通り店",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬広末町5-2",
   "fullAddr": "鹿児島県奄美市名瀬広末町5-2",
   "addrNote": null,
   "tel": "0997-52-7438",
   "hours": "月〜水・金〜日 7:00〜18:30",
   "holiday": "木曜、第2・第4水曜",
   "meal": {
    "lunch": "7:00〜18:30"
   },
   "price": null,
   "kw": null,
   "url": "https://kyoraumi.com/pages/asahidori",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014955/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014955/"
   },
   "lat": 28.330383,
   "lng": 129.4832,
   "geoLevel": "village"
  },
  {
   "id": "naze-284",
   "area": "naze",
   "num": 284,
   "name": "レストラン南風",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町9-2 ホテルニュー奄美",
   "fullAddr": "鹿児島県奄美市名瀬入舟町9-2 ホテルニュー奄美",
   "addrNote": null,
   "tel": "0997-52-2000",
   "hours": "朝食 6:30〜9:30（L.O. 9:00）／夕食 18:00〜21:00（L.O. 20:30）。昼食は休業中",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜21:00（L.O. 20:30）"
   },
   "price": null,
   "kw": null,
   "url": "https://www.newamami.com/restaurant.html",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46009180/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "ホテルニュー奄美 公式サイト",
    "url": "https://www.newamami.com/restaurant.html"
   },
   "lat": 28.381546,
   "lng": 129.492996,
   "geoLevel": "block"
  },
  {
   "id": "naze-285",
   "area": "naze",
   "num": 285,
   "name": "味の銀海",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬末広町11-6",
   "fullAddr": "鹿児島県奄美市名瀬末広町11-6",
   "addrNote": null,
   "tel": "0997-52-2831",
   "hours": "月〜水・金〜日 10:30〜17:00",
   "holiday": "木曜",
   "meal": {
    "lunch": "10:30〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004631/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004631/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004631/"
   },
   "lat": 28.378077,
   "lng": 129.495804,
   "geoLevel": "block"
  },
  {
   "id": "kasari-44",
   "area": "kasari",
   "num": 44,
   "name": "ISSON（イッソン）",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町節田1834 奄美パーク 2F",
   "fullAddr": "鹿児島県奄美市笠利町節田1834 奄美パーク 2F",
   "addrNote": null,
   "tel": "090-8918-7781",
   "hours": "月・火・木〜日 11:00〜16:00(L.O.15:30、土はフードL.O.15:00)",
   "holiday": "水曜",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017208/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017208/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017208/"
   },
   "lat": 28.421741,
   "lng": 129.693466,
   "geoLevel": "village"
  },
  {
   "id": "naze-286",
   "area": "naze",
   "num": 286,
   "name": "政味（まさみ）",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬柳町10-8",
   "fullAddr": "鹿児島県奄美市名瀬柳町10-8",
   "addrNote": null,
   "tel": "0997-52-3269",
   "hours": "18:00〜23:00",
   "holiday": "無休",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004686/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004686/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004686/"
   },
   "lat": 28.380009,
   "lng": 129.490845,
   "geoLevel": "block"
  },
  {
   "id": "kasari-45",
   "area": "kasari",
   "num": 45,
   "name": "北斗パン",
   "genre": "bakery",
   "island": null,
   "addr": "笠利町大字中金久108",
   "fullAddr": "鹿児島県奄美市笠利町大字中金久108",
   "addrNote": null,
   "tel": "0997-55-2835",
   "hours": "金 7:00〜18:00",
   "holiday": "月火水木土日",
   "meal": {
    "lunch": "7:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014911/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014911/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014911/"
   },
   "lat": 28.444548,
   "lng": 129.682129,
   "geoLevel": "village"
  },
  {
   "id": "naze-287",
   "area": "naze",
   "num": 287,
   "name": "隠れ家 とみた",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬金久町14-5 朝の海ビル 4F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-5 朝の海ビル 4F",
   "addrNote": null,
   "tel": "0997-52-0043",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014754/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014754/",
   "asOf": "2026年12月",
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "naze-288",
   "area": "naze",
   "num": 288,
   "name": "ポッポビーチカフェ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬鳩浜町201",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町201",
   "addrNote": null,
   "tel": "090-6773-3596",
   "hours": "月〜土 12:00〜19:00/日 14:00〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "12:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016049/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016049/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016049/"
   },
   "lat": 28.399258,
   "lng": 129.520737,
   "geoLevel": "block"
  },
  {
   "id": "naze-289",
   "area": "naze",
   "num": 289,
   "name": "gatagatakohi（ガタガタ屋）",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬古田町17-2",
   "fullAddr": "鹿児島県奄美市名瀬古田町17-2",
   "addrNote": null,
   "tel": null,
   "hours": "13:30頃〜17:30頃",
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017984/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017984/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017984/"
   },
   "lat": 28.369287,
   "lng": 129.498871,
   "geoLevel": "block"
  },
  {
   "id": "naze-290",
   "area": "naze",
   "num": 290,
   "name": "ちんちくりん",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬幸町23-28",
   "fullAddr": "鹿児島県奄美市名瀬幸町23-28",
   "addrNote": null,
   "tel": "090-5470-1757",
   "hours": "月〜土 11:00〜20:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018195/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018195/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018195/"
   },
   "lat": 28.377731,
   "lng": 129.492233,
   "geoLevel": "block"
  },
  {
   "id": "naze-291",
   "area": "naze",
   "num": 291,
   "name": "雨ノヒパン",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬安勝町2-16",
   "fullAddr": "鹿児島県奄美市名瀬安勝町2-16",
   "addrNote": null,
   "tel": "090-4275-2461",
   "hours": "木〜土 9:30〜売り切れまで",
   "holiday": "月曜、火曜、水曜、日曜",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016100/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016100/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016100/"
   },
   "lat": 28.375526,
   "lng": 129.499039,
   "geoLevel": "block"
  },
  {
   "id": "naze-292",
   "area": "naze",
   "num": 292,
   "name": "中村屋製菓店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬幸町24-1",
   "fullAddr": "鹿児島県奄美市名瀬幸町24-1",
   "addrNote": null,
   "tel": "0997-52-1578",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015109/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015109/",
   "asOf": "2026年12月",
   "lat": 28.377207,
   "lng": 129.492401,
   "geoLevel": "block"
  },
  {
   "id": "kasari-46",
   "area": "kasari",
   "num": 46,
   "name": "とんぱら",
   "genre": "izakaya",
   "island": null,
   "addr": "笠利町大字外金久148-2",
   "fullAddr": "鹿児島県奄美市笠利町大字外金久148-2",
   "addrNote": null,
   "tel": "0997-63-1030",
   "hours": "20:30〜翌2:00",
   "holiday": null,
   "meal": {
    "dinner": "20:30〜翌2:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018648/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018648/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018648/"
   },
   "lat": 28.463863,
   "lng": 129.677979,
   "geoLevel": "village"
  },
  {
   "id": "naze-293",
   "area": "naze",
   "num": 293,
   "name": "257COFFEE（ニコナコーヒー）",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬石橋町5-34",
   "fullAddr": "鹿児島県奄美市名瀬石橋町5-34",
   "addrNote": null,
   "tel": "090-6898-0999",
   "hours": "火〜日 9:00〜17:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "9:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015886/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015886/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015886/"
   },
   "lat": 28.375547,
   "lng": 129.497772,
   "geoLevel": "block"
  },
  {
   "id": "naze-294",
   "area": "naze",
   "num": 294,
   "name": "フレンド",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬入舟町16-10",
   "fullAddr": "鹿児島県奄美市名瀬入舟町16-10",
   "addrNote": null,
   "tel": "050-5242-5060",
   "hours": "11:00〜20:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011496/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011496/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011496/"
   },
   "lat": 28.38117,
   "lng": 129.492371,
   "geoLevel": "block"
  },
  {
   "id": "naze-295",
   "area": "naze",
   "num": 295,
   "name": "カフェ コボタナ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬大熊町1-8",
   "fullAddr": "鹿児島県奄美市名瀬大熊町1-8",
   "addrNote": null,
   "tel": "0997-58-7000",
   "hours": "11:30〜18:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:30〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.covotana.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004914/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004914/"
   },
   "lat": 28.403503,
   "lng": 129.52063,
   "geoLevel": "block"
  },
  {
   "id": "naze-296",
   "area": "naze",
   "num": 296,
   "name": "レストラン yui",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬大熊字鳩1382-1",
   "fullAddr": "鹿児島県奄美市名瀬大熊字鳩1382-1",
   "addrNote": null,
   "tel": "0997-54-5111",
   "hours": "朝食 7:00〜10:00／昼食 11:30〜14:30（L.O.14:00）／夕食 18:00〜21:30（L.O.20:30）",
   "holiday": "火・水曜（ランチのみ休み）",
   "meal": {
    "lunch": "11:30〜14:30",
    "dinner": "18:00〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016066/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016066/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "奄美山羊島ホテル 公式",
    "url": "https://yagijima.com/blog/238/"
   },
   "lat": 28.413351,
   "lng": 129.519318,
   "geoLevel": "village"
  },
  {
   "id": "naze-297",
   "area": "naze",
   "num": 297,
   "name": "はっぴーベーカリー",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬幸町5-5",
   "fullAddr": "鹿児島県奄美市名瀬幸町5-5",
   "addrNote": null,
   "tel": null,
   "hours": "月・水〜日 9:00〜17:00",
   "holiday": "火曜",
   "meal": {
    "lunch": "9:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016074/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016074/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016074/"
   },
   "lat": 28.379381,
   "lng": 129.492828,
   "geoLevel": "block"
  },
  {
   "id": "naze-298",
   "area": "naze",
   "num": 298,
   "name": "スイーツガーデン かぜのいろ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬和光町20-9",
   "fullAddr": "鹿児島県奄美市名瀬和光町20-9",
   "addrNote": null,
   "tel": "0997-53-8642",
   "hours": "月・火・金〜日 10:00〜18:00",
   "holiday": "水曜、木曜",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011654/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011654/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011654/"
   },
   "lat": 28.389601,
   "lng": 129.524704,
   "geoLevel": "block"
  },
  {
   "id": "naze-299",
   "area": "naze",
   "num": 299,
   "name": "ちょこっとばんざい",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬井根町3-7",
   "fullAddr": "鹿児島県奄美市名瀬井根町3-7",
   "addrNote": null,
   "tel": "0997-53-4867",
   "hours": "月〜土 11:00〜22:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜22:00",
    "dinner": "11:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018626/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018626/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018626/"
   },
   "lat": 28.378088,
   "lng": 129.491379,
   "geoLevel": "block"
  },
  {
   "id": "naze-300",
   "area": "naze",
   "num": 300,
   "name": "上原鮮魚 つきあげ店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬幸町16-18",
   "fullAddr": "鹿児島県奄美市名瀬幸町16-18",
   "addrNote": null,
   "tel": "0997-52-1780",
   "hours": "月〜土 9:00〜18:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "9:00〜18:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46010795/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010795/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010795/"
   },
   "lat": 28.378239,
   "lng": 129.493011,
   "geoLevel": "block"
  },
  {
   "id": "kasari-47",
   "area": "kasari",
   "num": 47,
   "name": "1616pico 奄美",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町大字用安891-1",
   "fullAddr": "鹿児島県奄美市笠利町大字用安891-1",
   "addrNote": null,
   "tel": "090-3706-1616",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017476/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017476/",
   "asOf": "2026年12月",
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "naze-301",
   "area": "naze",
   "num": 301,
   "name": "キッチンパルム",
   "genre": "fast",
   "island": null,
   "addr": "名瀬真名津町4-20 1F",
   "fullAddr": "鹿児島県奄美市名瀬真名津町4-20 1F",
   "addrNote": null,
   "tel": "0997-54-3210",
   "hours": "月〜水・金〜日 10:00〜17:30",
   "holiday": "木曜",
   "meal": {
    "lunch": "10:00〜17:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46008092/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008092/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008092/"
   },
   "lat": 28.367172,
   "lng": 129.498505,
   "geoLevel": "block"
  },
  {
   "id": "kasari-48",
   "area": "kasari",
   "num": 48,
   "name": "Cafe8（カフェハチ）",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町須野94 アイリス内",
   "fullAddr": "鹿児島県奄美市笠利町須野94 アイリス内",
   "addrNote": null,
   "tel": "0997-63-8538",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017660/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017660/",
   "asOf": "2026年12月",
   "lat": 28.468012,
   "lng": 129.703079,
   "geoLevel": "village"
  },
  {
   "id": "naze-302",
   "area": "naze",
   "num": 302,
   "name": "アマミ アイランド コーヒー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町13-3-2 末広市場 1F",
   "fullAddr": "鹿児島県奄美市名瀬末広町13-3-2 末広市場 1F",
   "addrNote": null,
   "tel": null,
   "hours": "月・火・木〜日 10:00〜18:00",
   "holiday": "水曜",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016067/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016067/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016067/"
   },
   "lat": 28.377386,
   "lng": 129.496338,
   "geoLevel": "block"
  },
  {
   "id": "naze-303",
   "area": "naze",
   "num": 303,
   "name": "桃源郷 たぬき",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬柳町15-8",
   "fullAddr": "鹿児島県奄美市名瀬柳町15-8",
   "addrNote": null,
   "tel": "0997-53-3930",
   "hours": "火〜日 18:00〜22:00",
   "holiday": "月曜",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004699/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004699/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004699/"
   },
   "lat": 28.380642,
   "lng": 129.489731,
   "geoLevel": "block"
  },
  {
   "id": "naze-304",
   "area": "naze",
   "num": 304,
   "name": "ハルユネ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町23-15 豊食品",
   "fullAddr": "鹿児島県奄美市名瀬港町23-15 豊食品",
   "addrNote": null,
   "tel": "090-7530-2813",
   "hours": "月〜土 15:00〜18:00",
   "holiday": "日曜",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016442/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016442/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016442/"
   },
   "lat": 28.380087,
   "lng": 129.497314,
   "geoLevel": "block"
  },
  {
   "id": "naze-305",
   "area": "naze",
   "num": 305,
   "name": "ベアード コーヒー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬入舟町1-6 ブランハウスビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬入舟町1-6 ブランハウスビル 1F",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016072/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016072/",
   "asOf": "2026年12月",
   "lat": 28.38125,
   "lng": 129.493912,
   "geoLevel": "block"
  },
  {
   "id": "naze-306",
   "area": "naze",
   "num": 306,
   "name": "ちきちきばんばん",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町1-4",
   "fullAddr": "鹿児島県奄美市名瀬入舟町1-4",
   "addrNote": null,
   "tel": "0997-53-8897",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004510/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004510/",
   "asOf": "2026年12月",
   "lat": 28.38125,
   "lng": 129.493912,
   "geoLevel": "block"
  },
  {
   "id": "kasari-49",
   "area": "kasari",
   "num": 49,
   "name": "あまみのあまやどり",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町大字和野464-1",
   "fullAddr": "鹿児島県奄美市笠利町大字和野464-1",
   "addrNote": null,
   "tel": null,
   "hours": "11:00〜18:00",
   "holiday": "月・火曜",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018214/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018214/",
   "asOf": "2026年12月",
   "lat": 28.430063,
   "lng": 129.70314,
   "geoLevel": "village",
   "hoursSrc": {
    "name": "公式サイト",
    "url": "https://amamikakigori.com/"
   },
   "meal": {
    "lunch": "11:00〜18:00"
   }
  },
  {
   "id": "sumiyou-11",
   "area": "sumiyou",
   "num": 11,
   "name": "アンサンブル ジュース",
   "genre": "cafe",
   "island": null,
   "addr": "住用町東仲間947-4",
   "fullAddr": "鹿児島県奄美市住用町東仲間947-4",
   "addrNote": null,
   "tel": null,
   "hours": "11:00〜18:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018310/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018310/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018310/"
   },
   "lat": 28.288986,
   "lng": 129.426666,
   "geoLevel": "village"
  },
  {
   "id": "naze-307",
   "area": "naze",
   "num": 307,
   "name": "ミショランバー ススムーチョ",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬末広町16-9 進屋ビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬末広町16-9 進屋ビル 1F",
   "addrNote": null,
   "tel": "0997-53-5077",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46010549/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010549/",
   "asOf": "2026年12月",
   "lat": 28.377562,
   "lng": 129.495392,
   "geoLevel": "block"
  },
  {
   "id": "naze-308",
   "area": "naze",
   "num": 308,
   "name": "カフェダイナー Go Action",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬井根町9-1",
   "fullAddr": "鹿児島県奄美市名瀬井根町9-1",
   "addrNote": null,
   "tel": "0997-58-8832",
   "hours": "火〜日 11:00〜15:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016424/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016424/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016424/"
   },
   "lat": 28.37682,
   "lng": 129.492416,
   "geoLevel": "block"
  },
  {
   "id": "kasari-50",
   "area": "kasari",
   "num": 50,
   "name": "ホットペッパー",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町喜瀬560-2",
   "fullAddr": "鹿児島県奄美市笠利町喜瀬560-2",
   "addrNote": null,
   "tel": "0997-63-2116",
   "hours": "月・水〜日 11:30〜17:00",
   "holiday": "火曜",
   "meal": {
    "lunch": "11:30〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002445/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002445/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002445/"
   },
   "lat": 28.439337,
   "lng": 129.656418,
   "geoLevel": "village"
  },
  {
   "id": "naze-309",
   "area": "naze",
   "num": 309,
   "name": "北斗星",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬鳩浜町55-1",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町55-1",
   "addrNote": null,
   "tel": "0997-53-7497",
   "hours": "月〜土 11:30〜14:00、18:00〜21:00/日 11:00〜14:00、18:00〜20:30",
   "holiday": null,
   "meal": {
    "lunch": "11:30〜14:00／11:00〜14:00",
    "dinner": "18:00〜21:00／18:00〜20:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018539/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018539/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018539/"
   },
   "lat": 28.399658,
   "lng": 129.518204,
   "geoLevel": "block"
  },
  {
   "id": "naze-311",
   "area": "naze",
   "num": 311,
   "name": "ジャルディーノ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬幸町16-24",
   "fullAddr": "鹿児島県奄美市名瀬幸町16-24",
   "addrNote": null,
   "tel": null,
   "hours": "火〜日 17:30〜23:30",
   "holiday": "月曜",
   "meal": {
    "dinner": "17:30〜23:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007148/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007148/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007148/"
   },
   "lat": 28.378239,
   "lng": 129.493011,
   "geoLevel": "block"
  },
  {
   "id": "naze-312",
   "area": "naze",
   "num": 312,
   "name": "テオリア",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬伊津部町19-27",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町19-27",
   "addrNote": null,
   "tel": "0997-54-1549",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004496/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004496/",
   "asOf": "2026年12月",
   "lat": 28.377958,
   "lng": 129.497299,
   "geoLevel": "block"
  },
  {
   "id": "naze-313",
   "area": "naze",
   "num": 313,
   "name": "シューベル",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町5-26",
   "fullAddr": "鹿児島県奄美市名瀬港町5-26",
   "addrNote": null,
   "tel": "0997-53-8383",
   "hours": "月〜土 9:30〜21:00頃",
   "holiday": "日曜",
   "meal": {
    "lunch": "9:30〜21:00",
    "dinner": "9:30〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.shubell.net/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004675/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004675/"
   },
   "lat": 28.380295,
   "lng": 129.495026,
   "geoLevel": "block"
  },
  {
   "id": "naze-314",
   "area": "naze",
   "num": 314,
   "name": "だれやめ処 はなまる",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬金久町14-3 玉城ビル 2F",
   "fullAddr": "鹿児島県奄美市名瀬金久町14-3 玉城ビル 2F",
   "addrNote": null,
   "tel": null,
   "hours": "月〜土 19:00〜翌2:00",
   "holiday": "日曜",
   "meal": {
    "dinner": "19:00〜翌2:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016076/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016076/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016076/"
   },
   "lat": 28.380548,
   "lng": 129.490997,
   "geoLevel": "block"
  },
  {
   "id": "kasari-51",
   "area": "kasari",
   "num": 51,
   "name": "アンティーナ アマミ",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町和野276-1",
   "fullAddr": "鹿児島県奄美市笠利町和野276-1",
   "addrNote": null,
   "tel": "0997-57-1492",
   "hours": "8:30〜18:00",
   "holiday": null,
   "meal": {
    "lunch": "8:30〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017318/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017318/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017318/"
   },
   "lat": 28.430063,
   "lng": 129.70314,
   "geoLevel": "village"
  },
  {
   "id": "naze-315",
   "area": "naze",
   "num": 315,
   "name": "夢来夢来テラス",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬浜里町167-2",
   "fullAddr": "鹿児島県奄美市名瀬浜里町167-2",
   "addrNote": null,
   "tel": "0997-57-1795",
   "hours": "火〜土 9:30〜17:30",
   "holiday": "月曜、日曜、祝日",
   "meal": {
    "lunch": "9:30〜17:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018555/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018555/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018555/"
   },
   "lat": 28.39736,
   "lng": 129.472855,
   "geoLevel": "block"
  },
  {
   "id": "naze-316",
   "area": "naze",
   "num": 316,
   "name": "えんむすび",
   "genre": "fast",
   "island": null,
   "addr": "名瀬入舟町5-19",
   "fullAddr": "鹿児島県奄美市名瀬入舟町5-19",
   "addrNote": null,
   "tel": "0997-53-8555",
   "hours": "7:00〜16:00",
   "holiday": null,
   "meal": {
    "lunch": "7:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46008085/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008085/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008085/"
   },
   "lat": 28.382769,
   "lng": 129.49295,
   "geoLevel": "block"
  },
  {
   "id": "naze-317",
   "area": "naze",
   "num": 317,
   "name": "海峡",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町17-14",
   "fullAddr": "鹿児島県奄美市名瀬入舟町17-14",
   "addrNote": null,
   "tel": "0997-53-5300",
   "hours": "17:00〜23:30",
   "holiday": null,
   "meal": {
    "dinner": "17:00〜23:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004507/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004507/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004507/"
   },
   "lat": 28.38077,
   "lng": 129.492584,
   "geoLevel": "block"
  },
  {
   "id": "naze-318",
   "area": "naze",
   "num": 318,
   "name": "レッチリ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町18-3",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-3",
   "addrNote": null,
   "tel": "080-2729-0701",
   "hours": "18:00〜24:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016051/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016051/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016051/"
   },
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-319",
   "area": "naze",
   "num": 319,
   "name": "ビクトリー 名瀬末広店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬末広町8-11",
   "fullAddr": "鹿児島県奄美市名瀬末広町8-11",
   "addrNote": null,
   "tel": "0997-52-7801",
   "hours": "9:00〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "9:00〜19:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007763/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007763/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007763/"
   },
   "lat": 28.378605,
   "lng": 129.495255,
   "geoLevel": "block"
  },
  {
   "id": "naze-320",
   "area": "naze",
   "num": 320,
   "name": "ランドリーカフェ Ananas",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町2-10",
   "fullAddr": "鹿児島県奄美市名瀬末広町2-10",
   "addrNote": null,
   "tel": "0997-58-8345",
   "hours": null,
   "holiday": "日曜、祝日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016078/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016078/",
   "asOf": "2026年12月",
   "lat": 28.379322,
   "lng": 129.494934,
   "geoLevel": "block"
  },
  {
   "id": "naze-321",
   "area": "naze",
   "num": 321,
   "name": "手造りおかし すすむ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬金久町3-9",
   "fullAddr": "鹿児島県奄美市名瀬金久町3-9",
   "addrNote": null,
   "tel": null,
   "hours": "15:00頃〜23:00",
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012629/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012629/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012629/"
   },
   "lat": 28.380617,
   "lng": 129.492264,
   "geoLevel": "block"
  },
  {
   "id": "naze-322",
   "area": "naze",
   "num": 322,
   "name": "ナナコ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬有屋町28-7",
   "fullAddr": "鹿児島県奄美市名瀬有屋町28-7",
   "addrNote": null,
   "tel": "0997-53-9828",
   "hours": "火〜日 10:00〜18:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004712/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004712/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004712/"
   },
   "lat": 28.391258,
   "lng": 129.527252,
   "geoLevel": "block"
  },
  {
   "id": "naze-323",
   "area": "naze",
   "num": 323,
   "name": "アマミ パティスリー モトノ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬長浜町4-14",
   "fullAddr": "鹿児島県奄美市名瀬長浜町4-14",
   "addrNote": null,
   "tel": "070-4680-0920",
   "hours": "11:00〜20:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46019030/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46019030/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46019030/"
   },
   "lat": 28.390806,
   "lng": 129.493851,
   "geoLevel": "block"
  },
  {
   "id": "naze-324",
   "area": "naze",
   "num": 324,
   "name": "うちだ屋",
   "genre": "fast",
   "island": null,
   "addr": "名瀬長浜町29-18",
   "fullAddr": "鹿児島県奄美市名瀬長浜町29-18",
   "addrNote": null,
   "tel": "0997-57-6003",
   "hours": "月〜金 8:00〜10:30",
   "holiday": "土曜、日曜",
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46008084/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46008084/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46008084/"
   },
   "lat": 28.396675,
   "lng": 129.493866,
   "geoLevel": "block"
  },
  {
   "id": "naze-325",
   "area": "naze",
   "num": 325,
   "name": "おしゃべりキッチン",
   "genre": "fast",
   "island": null,
   "addr": "名瀬古田町2-53",
   "fullAddr": "鹿児島県奄美市名瀬古田町2-53",
   "addrNote": null,
   "tel": "0997-54-0893",
   "hours": "月・水〜土 10:00〜20:00/火 10:00〜18:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "10:00〜20:00／10:00〜18:00",
    "dinner": "10:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016770/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016770/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016770/"
   },
   "lat": 28.371836,
   "lng": 129.498795,
   "geoLevel": "block"
  },
  {
   "id": "naze-326",
   "area": "naze",
   "num": 326,
   "name": "ムーミン",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬港町26-1",
   "fullAddr": "鹿児島県奄美市名瀬港町26-1",
   "addrNote": null,
   "tel": "0997-53-3185",
   "hours": "月〜土 11:00〜18:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004670/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004670/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004670/"
   },
   "lat": 28.37969,
   "lng": 129.497986,
   "geoLevel": "block"
  },
  {
   "id": "naze-327",
   "area": "naze",
   "num": 327,
   "name": "プッセ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町17-10",
   "fullAddr": "鹿児島県奄美市名瀬入舟町17-10",
   "addrNote": null,
   "tel": "0997-69-3922",
   "hours": "月 18:00〜22:30/火〜土 11:30〜14:30、18:00〜22:30",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:30〜14:30",
    "dinner": "18:00〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013214/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013214/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013214/"
   },
   "lat": 28.38077,
   "lng": 129.492584,
   "geoLevel": "block"
  },
  {
   "id": "naze-328",
   "area": "naze",
   "num": 328,
   "name": "さくらキッチン",
   "genre": "fast",
   "island": null,
   "addr": "名瀬小湊209",
   "fullAddr": "鹿児島県奄美市名瀬小湊209",
   "addrNote": null,
   "tel": null,
   "hours": "月〜土 10:00〜18:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018672/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018672/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018672/"
   },
   "lat": 28.30909,
   "lng": 129.519791,
   "geoLevel": "village"
  },
  {
   "id": "naze-329",
   "area": "naze",
   "num": 329,
   "name": "伊田製菓店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬伊津部町12-1",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町12-1",
   "addrNote": null,
   "tel": "0997-52-1153",
   "hours": "9:30〜20:30",
   "holiday": "不定休",
   "meal": {
    "lunch": "9:30〜20:30",
    "dinner": "9:30〜20:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004497/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004497/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004497/"
   },
   "lat": 28.37833,
   "lng": 129.497269,
   "geoLevel": "block"
  },
  {
   "id": "kasari-52",
   "area": "kasari",
   "num": 52,
   "name": "Pono（ポノ）",
   "genre": "restaurant",
   "island": null,
   "addr": "笠利町大字中金久62",
   "fullAddr": "鹿児島県奄美市笠利町大字中金久62",
   "addrNote": null,
   "tel": "0997-69-4124",
   "hours": "月・水〜日 11:00〜20:00(L.O.19:30)",
   "holiday": "火曜",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016393/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016393/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016393/"
   },
   "lat": 28.444548,
   "lng": 129.682129,
   "geoLevel": "village"
  },
  {
   "id": "naze-330",
   "area": "naze",
   "num": 330,
   "name": "ハニー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬平松町456",
   "fullAddr": "鹿児島県奄美市名瀬平松町456",
   "addrNote": null,
   "tel": "0997-57-6668",
   "hours": "11:00〜22:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜22:00",
    "dinner": "11:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004707/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004707/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004707/"
   },
   "lat": 28.398199,
   "lng": 129.468658,
   "geoLevel": "block"
  },
  {
   "id": "naze-331",
   "area": "naze",
   "num": 331,
   "name": "あまみ～る",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬伊津部町20-4",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町20-4",
   "addrNote": null,
   "tel": "0997-57-0210",
   "hours": "月・火・木〜日 10:00〜14:00",
   "holiday": "水曜",
   "meal": {
    "lunch": "10:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007767/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007767/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007767/"
   },
   "lat": 28.377401,
   "lng": 129.496841,
   "geoLevel": "block"
  },
  {
   "id": "naze-332",
   "area": "naze",
   "num": 332,
   "name": "島ラーメン ハレルヤ食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬末広町13-8",
   "fullAddr": "鹿児島県奄美市名瀬末広町13-8",
   "addrNote": null,
   "tel": "090-8913-8068",
   "hours": null,
   "holiday": "土曜",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016092/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016092/",
   "asOf": "2026年12月",
   "lat": 28.377386,
   "lng": 129.496338,
   "geoLevel": "block"
  },
  {
   "id": "kasari-53",
   "area": "kasari",
   "num": 53,
   "name": "奄美ラッキー海の家",
   "genre": "fast",
   "island": null,
   "addr": "笠利町用安字長川1236-5",
   "fullAddr": "鹿児島県奄美市笠利町用安字長川1236-5",
   "addrNote": null,
   "tel": "0997-69-3220",
   "hours": "11:00〜16:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017392/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017392/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017392/"
   },
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
  },
  {
   "id": "naze-333",
   "area": "naze",
   "num": 333,
   "name": "カフェ 大ちゃん",
   "genre": "fast",
   "island": null,
   "addr": "名瀬幸町25-8 役所 2F",
   "fullAddr": "鹿児島県奄美市名瀬幸町25-8 役所 2F",
   "addrNote": null,
   "tel": "080-2788-7287",
   "hours": "月〜金 11:00〜18:00(L.O.15:00)",
   "holiday": "土曜、日曜",
   "meal": {
    "lunch": "11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014977/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014977/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014977/"
   },
   "lat": 28.377209,
   "lng": 129.493423,
   "geoLevel": "block"
  },
  {
   "id": "naze-334",
   "area": "naze",
   "num": 334,
   "name": "前川水産",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬港町6-16",
   "fullAddr": "鹿児島県奄美市名瀬港町6-16",
   "addrNote": null,
   "tel": "0997-52-1022",
   "hours": "月〜土 10:00〜17:00",
   "holiday": "日曜、祝日、年末年始、お盆",
   "meal": {
    "lunch": "10:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018680/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018680/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018680/"
   },
   "lat": 28.380806,
   "lng": 129.495224,
   "geoLevel": "block"
  },
  {
   "id": "naze-335",
   "area": "naze",
   "num": 335,
   "name": "ミスタードーナツ 奄美大島ショップ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬小浜町34",
   "fullAddr": "鹿児島県奄美市名瀬小浜町34",
   "addrNote": null,
   "tel": "0997-55-0092",
   "hours": "火〜日 10:00〜19:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "10:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006981/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006981/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006981/"
   },
   "lat": 28.384645,
   "lng": 129.502594,
   "geoLevel": "block"
  },
  {
   "id": "naze-336",
   "area": "naze",
   "num": 336,
   "name": "おむすび屋 鳩浜店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬鳩浜町301-2",
   "fullAddr": "鹿児島県奄美市名瀬鳩浜町301-2",
   "addrNote": null,
   "tel": "0997-52-0705",
   "hours": "月・火・木〜日 6:30〜14:00",
   "holiday": "水曜",
   "meal": {
    "lunch": "6:30〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018640/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018640/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018640/"
   },
   "lat": 28.39908,
   "lng": 129.521851,
   "geoLevel": "block"
  },
  {
   "id": "naze-337",
   "area": "naze",
   "num": 337,
   "name": "春風堂",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬久里町2-16",
   "fullAddr": "鹿児島県奄美市名瀬久里町2-16",
   "addrNote": null,
   "tel": "0997-53-3638",
   "hours": "月〜土 9:00〜20:00/日 9:00〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "9:00〜20:00／9:00〜19:00",
    "dinner": "9:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46006534/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006534/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006534/"
   },
   "lat": 28.37546,
   "lng": 129.497284,
   "geoLevel": "block"
  },
  {
   "id": "kasari-54",
   "area": "kasari",
   "num": 54,
   "name": "まにゃ堂",
   "genre": "cafe",
   "island": null,
   "addr": "笠利町大字万屋183",
   "fullAddr": "鹿児島県奄美市笠利町大字万屋183",
   "addrNote": null,
   "tel": "080-7744-7318",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017252/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017252/",
   "asOf": "2026年12月",
   "lat": 28.44241,
   "lng": 129.704346,
   "geoLevel": "village"
  },
  {
   "id": "naze-338",
   "area": "naze",
   "num": 338,
   "name": "Kazu",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬港町4-13",
   "fullAddr": "鹿児島県奄美市名瀬港町4-13",
   "addrNote": null,
   "tel": "0997-53-5036",
   "hours": "10:00〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "10:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004671/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004671/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004671/"
   },
   "lat": 28.37986,
   "lng": 129.494919,
   "geoLevel": "block"
  },
  {
   "id": "naze-339",
   "area": "naze",
   "num": 339,
   "name": "まこタコヤキ",
   "genre": "fast",
   "island": null,
   "addr": "名瀬古田町8-15",
   "fullAddr": "鹿児島県奄美市名瀬古田町8-15",
   "addrNote": null,
   "tel": "0997-52-6732",
   "hours": "16:00〜19:40",
   "holiday": null,
   "meal": {
    "dinner": "16:00〜19:40"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004656/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004656/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004656/"
   },
   "lat": 28.3713,
   "lng": 129.498459,
   "geoLevel": "block"
  },
  {
   "id": "naze-340",
   "area": "naze",
   "num": 340,
   "name": "そば処 夢や",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬末広町1-29",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-29",
   "addrNote": null,
   "tel": "0997-53-7356",
   "hours": "月〜土 11:30〜14:00、18:00〜20:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011623/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011623/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011623/"
   },
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-341",
   "area": "naze",
   "num": 341,
   "name": "カヌー",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬幸町3-22",
   "fullAddr": "鹿児島県奄美市名瀬幸町3-22",
   "addrNote": null,
   "tel": "0997-52-0876",
   "hours": "月〜土 10:00〜20:00頃(和食モーニング10:00〜13:00)",
   "holiday": "日曜",
   "meal": {
    "lunch": "10:00〜20:00",
    "dinner": "10:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004608/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004608/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004608/"
   },
   "lat": 28.379795,
   "lng": 129.493973,
   "geoLevel": "block"
  },
  {
   "id": "naze-342",
   "area": "naze",
   "num": 342,
   "name": "マルコポーロ",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬柳町10-11",
   "fullAddr": "鹿児島県奄美市名瀬柳町10-11",
   "addrNote": null,
   "tel": "0997-52-0878",
   "hours": "月・木〜日 16:00〜20:00",
   "holiday": "火曜、水曜",
   "meal": {
    "dinner": "16:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016110/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016110/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016110/"
   },
   "lat": 28.380009,
   "lng": 129.490845,
   "geoLevel": "block"
  },
  {
   "id": "naze-343",
   "area": "naze",
   "num": 343,
   "name": "なおちゃんすいーつ",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町1-1",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-1",
   "addrNote": null,
   "tel": "070-3354-7070",
   "hours": "木・土・日 12:00〜18:00",
   "holiday": "月曜、火曜、水曜、金曜",
   "meal": {
    "lunch": "12:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017626/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017626/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017626/"
   },
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "kasari-55",
   "area": "kasari",
   "num": 55,
   "name": "ゆらい処 かんもぉーれ",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町節田1894",
   "fullAddr": "鹿児島県奄美市笠利町節田1894",
   "addrNote": null,
   "tel": null,
   "hours": "月〜土 17:00〜22:00(L.O.21:30)",
   "holiday": "日曜",
   "meal": {
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018619/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018619/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018619/"
   },
   "lat": 28.421741,
   "lng": 129.693466,
   "geoLevel": "village"
  },
  {
   "id": "kasari-56",
   "area": "kasari",
   "num": 56,
   "name": "バル サキバル",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町大字須野146",
   "fullAddr": "鹿児島県奄美市笠利町大字須野146",
   "addrNote": null,
   "tel": "090-9195-5900",
   "hours": "土・日 11:30〜14:00",
   "holiday": "月曜〜金曜",
   "meal": {
    "lunch": "11:30〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016395/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016395/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016395/"
   },
   "lat": 28.468012,
   "lng": 129.703079,
   "geoLevel": "village"
  },
  {
   "id": "naze-344",
   "area": "naze",
   "num": 344,
   "name": "てるまに珈琲",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬幸町12-22 もとじビル 1F",
   "fullAddr": "鹿児島県奄美市名瀬幸町12-22 もとじビル 1F",
   "addrNote": null,
   "tel": "080-8388-8080",
   "hours": "火〜日 11:00〜18:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013905/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013905/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013905/"
   },
   "lat": 28.378868,
   "lng": 129.492554,
   "geoLevel": "block"
  },
  {
   "id": "naze-345",
   "area": "naze",
   "num": 345,
   "name": "東米蔵商店",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬幸町12-17",
   "fullAddr": "鹿児島県奄美市名瀬幸町12-17",
   "addrNote": null,
   "tel": "0997-52-1132",
   "hours": "8:00〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "8:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46010807/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010807/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010807/"
   },
   "lat": 28.378868,
   "lng": 129.492554,
   "geoLevel": "block"
  },
  {
   "id": "naze-346",
   "area": "naze",
   "num": 346,
   "name": "OMUSUBIYA",
   "genre": "fast",
   "island": null,
   "addr": "名瀬入舟町13",
   "fullAddr": "鹿児島県奄美市名瀬入舟町13",
   "addrNote": null,
   "tel": null,
   "hours": "月〜金 9:00〜14:00",
   "holiday": "土曜、日曜",
   "meal": {
    "lunch": "9:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017930/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017930/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017930/"
   },
   "lat": 28.380474,
   "lng": 129.49321,
   "geoLevel": "block"
  },
  {
   "id": "naze-347",
   "area": "naze",
   "num": 347,
   "name": "おお気に",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬浜里町65",
   "fullAddr": "鹿児島県奄美市名瀬浜里町65",
   "addrNote": null,
   "tel": "0997-53-3829",
   "hours": "水〜日 17:00〜22:00",
   "holiday": "月曜、火曜",
   "meal": {
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004706/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004706/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004706/"
   },
   "lat": 28.398235,
   "lng": 129.47139,
   "geoLevel": "block"
  },
  {
   "id": "naze-348",
   "area": "naze",
   "num": 348,
   "name": "オ・パッキャマラド",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬伊津部町17-24 1F",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町17-24 1F",
   "addrNote": null,
   "tel": "0997-58-8689",
   "hours": "火・水・金・土 11:30〜14:00、16:00〜22:00(L.O.21:00)/木 11:30〜14:00/日祝 12:00〜20:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "11:30〜14:00／12:00〜20:00",
    "dinner": "16:00〜22:00／12:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012034/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012034/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012034/"
   },
   "lat": 28.377993,
   "lng": 129.498352,
   "geoLevel": "block"
  },
  {
   "id": "naze-349",
   "area": "naze",
   "num": 349,
   "name": "松島商店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬伊津部町10-11",
   "fullAddr": "鹿児島県奄美市名瀬伊津部町10-11",
   "addrNote": null,
   "tel": "0997-52-5650",
   "hours": "12:00〜21:30",
   "holiday": null,
   "meal": {
    "lunch": "12:00〜21:30",
    "dinner": "12:00〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007758/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007758/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007758/"
   },
   "lat": 28.378716,
   "lng": 129.49675,
   "geoLevel": "block"
  },
  {
   "id": "naze-350",
   "area": "naze",
   "num": 350,
   "name": "ふく福",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬入舟町1-6",
   "fullAddr": "鹿児島県奄美市名瀬入舟町1-6",
   "addrNote": null,
   "tel": "0997-53-2929",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004533/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004533/",
   "asOf": "2026年12月",
   "lat": 28.38125,
   "lng": 129.493912,
   "geoLevel": "block"
  },
  {
   "id": "naze-351",
   "area": "naze",
   "num": 351,
   "name": "おむすび屋 長浜店",
   "genre": "fast",
   "island": null,
   "addr": "名瀬長浜町18-10",
   "fullAddr": "鹿児島県奄美市名瀬長浜町18-10",
   "addrNote": null,
   "tel": "0997-52-0936",
   "hours": "月〜土 9:00〜14:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "9:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018639/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018639/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018639/"
   },
   "lat": 28.394716,
   "lng": 129.494568,
   "geoLevel": "block"
  },
  {
   "id": "sumiyou-12",
   "area": "sumiyou",
   "num": 12,
   "name": "お食事処 たこ福",
   "genre": "shokudo",
   "island": null,
   "addr": "住用町神屋322",
   "fullAddr": "鹿児島県奄美市住用町神屋322",
   "addrNote": null,
   "tel": "0997-69-2341",
   "hours": "金〜日 10:00〜19:00",
   "holiday": "月曜、火曜、水曜、木曜",
   "meal": {
    "lunch": "10:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004720/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004720/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004720/"
   },
   "lat": 28.287556,
   "lng": 129.389862,
   "geoLevel": "village"
  },
  {
   "id": "naze-352",
   "area": "naze",
   "num": 352,
   "name": "珈琲屋 アラジン",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町1-8",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-8",
   "addrNote": null,
   "tel": null,
   "hours": "9:00〜19:00",
   "holiday": null,
   "meal": {
    "lunch": "9:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000849/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000849/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46000849/"
   },
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-353",
   "area": "naze",
   "num": 353,
   "name": "T-BIRD（ティーバード）",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬末広町1-8 ビックビル 2F",
   "fullAddr": "鹿児島県奄美市名瀬末広町1-8 ビックビル 2F",
   "addrNote": null,
   "tel": "0997-52-3666",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004626/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004626/",
   "asOf": "2026年12月",
   "lat": 28.378939,
   "lng": 129.494629,
   "geoLevel": "block"
  },
  {
   "id": "naze-354",
   "area": "naze",
   "num": 354,
   "name": "ドゥルガダイニング 屋仁川店",
   "genre": "restaurant",
   "island": null,
   "addr": "名瀬入舟町14-15",
   "fullAddr": "鹿児島県奄美市名瀬入舟町14-15",
   "addrNote": null,
   "tel": "0997-52-3536",
   "hours": "11:00〜翌2:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜翌2:00",
    "dinner": "11:00〜翌2:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018108/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018108/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018108/"
   },
   "lat": 28.380938,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-355",
   "area": "naze",
   "num": 355,
   "name": "奄美タピオカ専門店 Chidori",
   "genre": "cafe",
   "island": null,
   "addr": "名瀬柳町12-5",
   "fullAddr": "鹿児島県奄美市名瀬柳町12-5",
   "addrNote": null,
   "tel": null,
   "hours": "火〜日 11:00〜19:00",
   "holiday": "月曜",
   "meal": {
    "lunch": "11:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016063/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016063/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016063/"
   },
   "lat": 28.379948,
   "lng": 129.489807,
   "geoLevel": "block"
  },
  {
   "id": "kasari-57",
   "area": "kasari",
   "num": 57,
   "name": "レストラン COPA",
   "genre": "shokudo",
   "island": null,
   "addr": "笠利町宇宿2520",
   "fullAddr": "鹿児島県奄美市笠利町宇宿2520",
   "addrNote": null,
   "tel": "0997-63-8111",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016011/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016011/",
   "asOf": "2026年12月",
   "lat": 28.455927,
   "lng": 129.709244,
   "geoLevel": "village"
  },
  {
   "id": "naze-356",
   "area": "naze",
   "num": 356,
   "name": "定食屋 光",
   "genre": "shokudo",
   "island": null,
   "addr": "名瀬末広町13-8 永田橋市場",
   "fullAddr": "鹿児島県奄美市名瀬末広町13-8 永田橋市場",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011326/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011326/",
   "asOf": "2026年12月",
   "lat": 28.377386,
   "lng": 129.496338,
   "geoLevel": "block"
  },
  {
   "id": "kasari-58",
   "area": "kasari",
   "num": 58,
   "name": "サンドヤワラジ",
   "genre": "bakery",
   "island": null,
   "addr": "笠利町手花部3294",
   "fullAddr": "鹿児島県奄美市笠利町手花部3294",
   "addrNote": null,
   "tel": "080-6079-1724",
   "hours": "月〜土 11:00〜15:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016762/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016762/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016762/"
   },
   "lat": 28.444433,
   "lng": 129.673874,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-13",
   "area": "tatsugo",
   "num": 13,
   "name": "創作料理 ルーツ",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町瀬留玉里1492",
   "fullAddr": "鹿児島県大島郡龍郷町瀬留玉里1492",
   "addrNote": null,
   "tel": "070-8583-2894",
   "hours": "火〜木・土・日 11:30〜15:00、18:00〜23:00/金 18:00〜23:00",
   "holiday": "月曜日（祝日の月曜は営業し振替休日の場合あり）",
   "meal": {
    "lunch": "11:30〜15:00",
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017545/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017545/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017545/"
   },
   "lat": 28.421967,
   "lng": 129.59111,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-14",
   "area": "tatsugo",
   "num": 14,
   "name": "ネサリ チョコレート アマミ",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町赤尾木1945 大島紬村園",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1945 大島紬村園",
   "addrNote": null,
   "tel": "0997-62-3100",
   "hours": "月〜日 9:00〜17:00",
   "holiday": null,
   "meal": {
    "lunch": "9:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://nesarichocolate.jp/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014134/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014134/"
   },
   "lat": 28.404531,
   "lng": 129.612625,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-15",
   "area": "tatsugo",
   "num": 15,
   "name": "一番軒 中勝本店",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町中勝2295-1",
   "fullAddr": "鹿児島県大島郡龍郷町中勝2295-1",
   "addrNote": null,
   "tel": "0997-62-5190",
   "hours": "月・水〜金 11:00〜14:50/土・日 11:00〜14:50、16:00〜19:20",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜14:50"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46005056/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005056/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46005056/"
   },
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-16",
   "area": "tatsugo",
   "num": 16,
   "name": "イゾラ ブルー カフェ",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町芦徳431-1",
   "fullAddr": "鹿児島県大島郡龍郷町芦徳431-1",
   "addrNote": null,
   "tel": "0997-58-8308",
   "hours": "火〜日 10:00〜20:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "10:00〜20:00",
    "dinner": "10:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016932/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016932/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016932/"
   },
   "lat": 28.422201,
   "lng": 129.618805,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-17",
   "area": "tatsugo",
   "num": 17,
   "name": "あまみん&トロピカ アマミ",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町大勝578",
   "fullAddr": "鹿児島県大島郡龍郷町大勝578",
   "addrNote": null,
   "tel": "0997-62-5260",
   "hours": "火〜土 11:00〜16:00",
   "holiday": "月曜日、日曜日。12月〜3月は冬季休業（公式サイトのお知らせ）",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://reefedge.co.jp/gelateria/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016303/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016303/"
   },
   "lat": 28.39506,
   "lng": 129.582214,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-18",
   "area": "tatsugo",
   "num": 18,
   "name": "アマナリ（Miru Amami）",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町芦徳800",
   "fullAddr": "鹿児島県大島郡龍郷町芦徳800",
   "addrNote": null,
   "tel": "0997-55-4066",
   "hours": "月〜土・祝 11:30〜14:00(L.O.13:00)/ディナー 18:00〜22:00(完全予約制・2部制、Hotpepper)",
   "holiday": "不定休、年末年始",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://mirucollection.com/miruamami/ja/amanari-jpn/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012989/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012989/"
   },
   "lat": 28.422201,
   "lng": 129.618805,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-19",
   "area": "tatsugo",
   "num": 19,
   "name": "サントクカフェ",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町戸口785",
   "fullAddr": "鹿児島県大島郡龍郷町戸口785",
   "addrNote": null,
   "tel": "090-5471-5636",
   "hours": "月〜金 11:30〜16:30/土・日 11:30〜15:00",
   "holiday": null,
   "meal": {
    "lunch": "11:30〜16:30／11:30〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016030/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016030/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016030/"
   },
   "lat": 28.367895,
   "lng": 129.582016,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-20",
   "area": "tatsugo",
   "num": 20,
   "name": "大勝うなぎ",
   "genre": "shokudo",
   "island": null,
   "addr": "龍郷町大勝987-2",
   "fullAddr": "鹿児島県大島郡龍郷町大勝987-2",
   "addrNote": null,
   "tel": "0997-62-2227",
   "hours": "火〜金 10:30〜14:30/土・日 10:30〜14:30、17:00〜19:30",
   "holiday": "月曜日",
   "meal": {
    "lunch": "10:30〜14:30"
   },
   "price": null,
   "kw": null,
   "url": "https://ogachiunagi.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016687/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016687/"
   },
   "lat": 28.39506,
   "lng": 129.582214,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-21",
   "area": "tatsugo",
   "num": 21,
   "name": "麦の実",
   "genre": "bakery",
   "island": null,
   "addr": "龍郷町中勝2840",
   "fullAddr": "鹿児島県大島郡龍郷町中勝2840",
   "addrNote": null,
   "tel": "0997-62-3993",
   "hours": "月・火・金〜日 10:00〜19:00",
   "holiday": "水曜日、木曜日",
   "meal": {
    "lunch": "10:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46007363/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007363/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007363/"
   },
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-22",
   "area": "tatsugo",
   "num": 22,
   "name": "グリーンヒルサーフアンドカフェ",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町赤尾木1747-5",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1747-5",
   "addrNote": null,
   "tel": "0997-58-6555",
   "hours": "10:00〜19:00（土日は9:00〜）。ランチは11:00〜（L.O.15:00）。夜の営業は休止中",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "http://greenhill-amami.com/cafe/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010988/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "公式サイト",
    "url": "http://greenhill-amami.com/cafe/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-23",
   "area": "tatsugo",
   "num": 23,
   "name": "万寿果",
   "genre": "izakaya",
   "island": null,
   "addr": "龍郷町浦514-1",
   "fullAddr": "鹿児島県大島郡龍郷町浦514-1",
   "addrNote": null,
   "tel": "090-7472-2725",
   "hours": "月〜水・金〜日 11:30〜16:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:30〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013592/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013592/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013592/"
   },
   "lat": 28.408747,
   "lng": 129.586792,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-24",
   "area": "tatsugo",
   "num": 24,
   "name": "お食事処 松乃家",
   "genre": "shokudo",
   "island": null,
   "addr": "龍郷町中勝809-6",
   "fullAddr": "鹿児島県大島郡龍郷町中勝809-6",
   "addrNote": null,
   "tel": "0997-62-5055",
   "hours": "月〜水・金〜日 11:00〜21:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016028/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016028/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016028/"
   },
   "lat": 28.381882,
   "lng": 129.578964,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-25",
   "area": "tatsugo",
   "num": 25,
   "name": "水間黒糖",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町中勝1400",
   "fullAddr": "鹿児島県大島郡龍郷町中勝1400",
   "addrNote": null,
   "tel": "0997-62-2431",
   "hours": "月〜土 8:30〜18:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "8:30〜18:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://www.mizumakokutou.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46006853/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46006853/"
   },
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-26",
   "area": "tatsugo",
   "num": 26,
   "name": "西郷松本舗",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町久場886",
   "fullAddr": "鹿児島県大島郡龍郷町久場886",
   "addrNote": null,
   "tel": "0997-62-2163",
   "hours": "月〜日 9:00〜18:00",
   "holiday": null,
   "meal": {
    "lunch": "9:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012450/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012450/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012450/"
   },
   "lat": 28.433889,
   "lng": 129.595932,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-27",
   "area": "tatsugo",
   "num": 27,
   "name": "とくとく亭",
   "genre": "shokudo",
   "island": null,
   "addr": "龍郷町中勝580",
   "fullAddr": "鹿児島県大島郡龍郷町中勝580",
   "addrNote": null,
   "tel": "0997-62-5239",
   "hours": "月・水〜日 11:00〜14:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46005051/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005051/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46005051/"
   },
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-28",
   "area": "tatsugo",
   "num": 28,
   "name": "CAFE 安処",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町芦徳339-2",
   "fullAddr": "鹿児島県大島郡龍郷町芦徳339-2",
   "addrNote": null,
   "tel": "090-7468-4621",
   "hours": "月・火・木〜日 9:00〜17:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "9:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016032/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016032/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016032/"
   },
   "lat": 28.422201,
   "lng": 129.618805,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-29",
   "area": "tatsugo",
   "num": 29,
   "name": "こっこ家",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町中勝2878-1",
   "fullAddr": "鹿児島県大島郡龍郷町中勝2878-1",
   "addrNote": null,
   "tel": "0997-62-5511",
   "hours": "月・水〜日 10:00〜18:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "http://www.kokkoya.jp/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46009094/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46009094/"
   },
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-30",
   "area": "tatsugo",
   "num": 30,
   "name": "タビビトノキ",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町中勝字奥間前580",
   "fullAddr": "鹿児島県大島郡龍郷町中勝字奥間前580",
   "addrNote": null,
   "tel": null,
   "hours": "木〜日 10:00〜18:00",
   "holiday": "月曜日、火曜日、水曜日",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016778/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016778/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016778/"
   },
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-31",
   "area": "tatsugo",
   "num": 31,
   "name": "ヘルシーアイランドカフェ 奄美店",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町赤尾木1346-1 それいゆ農園",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1346-1 それいゆ農園",
   "addrNote": null,
   "tel": "0997-69-4802",
   "hours": "月〜日 10:00〜17:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "10:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "http://soleilsmile.com/sp/cafe.html",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46010070/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46010070/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-32",
   "area": "tatsugo",
   "num": 32,
   "name": "たぐちうどん店",
   "genre": "shokudo",
   "island": null,
   "addr": "龍郷町瀬留1477",
   "fullAddr": "鹿児島県大島郡龍郷町瀬留1477",
   "addrNote": null,
   "tel": "0997-69-4897",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46012277/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012277/",
   "asOf": "2026年12月",
   "lat": 28.421967,
   "lng": 129.59111,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-33",
   "area": "tatsugo",
   "num": 33,
   "name": "BLUE SEAL 奄美代理店",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町中勝480 ビッグツー",
   "fullAddr": "鹿児島県大島郡龍郷町中勝480 ビッグツー",
   "addrNote": null,
   "tel": "0997-62-2368",
   "hours": "月〜日 10:00〜19:30頃",
   "holiday": "ビッグツーに準ずる",
   "meal": {
    "lunch": "10:00〜19:30"
   },
   "price": null,
   "kw": null,
   "url": "https://maedaya.work/shop/tatsugo/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005049/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46005049/"
   },
   "lat": 28.384666,
   "lng": 129.573242,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-34",
   "area": "tatsugo",
   "num": 34,
   "name": "キッチンハウスPADA",
   "genre": "izakaya",
   "island": null,
   "addr": "龍郷町瀬留1055-12",
   "fullAddr": "鹿児島県大島郡龍郷町瀬留1055-12",
   "addrNote": null,
   "tel": "0997-58-8012",
   "hours": "月・火・木〜日 11:30〜14:00、17:30〜22:00",
   "holiday": "水曜日",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "17:30〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://r.goope.jp/amamipada/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46012760/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46012760/"
   },
   "lat": 28.421967,
   "lng": 129.59111,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-35",
   "area": "tatsugo",
   "num": 35,
   "name": "得田農園",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町嘉渡430",
   "fullAddr": "鹿児島県大島郡龍郷町嘉渡430",
   "addrNote": null,
   "tel": "0997-62-4431",
   "hours": "月〜日 13:00〜18:00",
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016098/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016098/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016098/"
   },
   "lat": 28.455561,
   "lng": 129.568085,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-36",
   "area": "tatsugo",
   "num": 36,
   "name": "Stoked DONUT",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町赤尾木1747-5",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1747-5",
   "addrNote": null,
   "tel": "080-4019-2356",
   "hours": "水〜日 12:00〜17:00",
   "holiday": "月曜日、火曜日",
   "meal": {
    "lunch": "12:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018368/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018368/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018368/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-37",
   "area": "tatsugo",
   "num": 37,
   "name": "めんくい",
   "genre": "shokudo",
   "island": null,
   "addr": "龍郷町中勝819-3",
   "fullAddr": "鹿児島県大島郡龍郷町中勝819-3",
   "addrNote": null,
   "tel": "0997-62-5543",
   "hours": "月〜日 11:00〜21:00(L.O.20:30)",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46005053/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005053/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46005053/"
   },
   "lat": 28.380543,
   "lng": 129.562103,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-38",
   "area": "tatsugo",
   "num": 38,
   "name": "ジオ ピザ",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町浦116-4",
   "fullAddr": "鹿児島県大島郡龍郷町浦116-4",
   "addrNote": null,
   "tel": "080-6454-5425",
   "hours": "火〜日 11:30〜20:00(L.O.19:30)",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:30〜20:00",
    "dinner": "11:30〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016029/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016029/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016029/"
   },
   "lat": 28.409689,
   "lng": 129.587921,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-39",
   "area": "tatsugo",
   "num": 39,
   "name": "グリグリ",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町赤尾木411-1",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木411-1",
   "addrNote": null,
   "tel": "070-8949-3445",
   "hours": "月〜日 18:00〜23:00(L.O.22:00)",
   "holiday": "不定休（主に水曜）",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-island-bbq-amarythm.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017728/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017728/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-40",
   "area": "tatsugo",
   "num": 40,
   "name": "けさらんぱさらん",
   "genre": "fast",
   "island": null,
   "addr": "龍郷町浦1458-1",
   "fullAddr": "鹿児島県大島郡龍郷町浦1458-1",
   "addrNote": null,
   "tel": "090-2337-1088",
   "hours": "水〜日 11:30〜13:30",
   "holiday": "月曜日、火曜日",
   "meal": {
    "lunch": "11:30〜13:30"
   },
   "price": null,
   "kw": null,
   "url": "https://r.goope.jp/kesarannpasarann/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016361/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016361/"
   },
   "lat": 28.408747,
   "lng": 129.586792,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-41",
   "area": "tatsugo",
   "num": 41,
   "name": "ナギ",
   "genre": "izakaya",
   "island": null,
   "addr": "龍郷町赤尾木182",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木182",
   "addrNote": null,
   "tel": "080-7886-9787",
   "hours": "月〜土 18:30〜22:00/日 18:30〜21:30",
   "holiday": null,
   "meal": {
    "dinner": "18:30〜22:00／18:30〜21:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017519/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017519/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017519/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-42",
   "area": "tatsugo",
   "num": 42,
   "name": "プランコ",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町芦徳377",
   "fullAddr": "鹿児島県大島郡龍郷町芦徳377",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017570/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017570/",
   "asOf": "2026年12月",
   "lat": 28.422201,
   "lng": 129.618805,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-43",
   "area": "tatsugo",
   "num": 43,
   "name": "fan fan",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町赤尾木1330-1 宿うふた",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1330-1 宿うふた",
   "addrNote": null,
   "tel": "090-6209-6642",
   "hours": "月〜水 11:00〜15:00/金〜日 18:00〜21:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018628/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018628/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018628/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-44",
   "area": "tatsugo",
   "num": 44,
   "name": "Amami Island Coffee",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町龍郷1719-1",
   "fullAddr": "鹿児島県大島郡龍郷町龍郷1719-1",
   "addrNote": null,
   "tel": "090-9377-9778",
   "hours": "月〜日 13:00〜18:00",
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018616/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018616/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018616/"
   },
   "lat": 28.45105,
   "lng": 129.604355,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-45",
   "area": "tatsugo",
   "num": 45,
   "name": "アート ジャズ カフェ ベーエスベー",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町芦徳318",
   "fullAddr": "鹿児島県大島郡龍郷町芦徳318",
   "addrNote": null,
   "tel": "090-7136-0312",
   "hours": "月〜水・金〜日 12:00〜14:00、18:00〜23:00/木 18:00〜23:00",
   "holiday": null,
   "meal": {
    "lunch": "12:00〜14:00",
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015554/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015554/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015554/"
   },
   "lat": 28.422201,
   "lng": 129.618805,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-46",
   "area": "tatsugo",
   "num": 46,
   "name": "こっち",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町瀬留466-3",
   "fullAddr": "鹿児島県大島郡龍郷町瀬留466-3",
   "addrNote": null,
   "tel": "0997-55-4885",
   "hours": "金〜日・月 11:30〜20:00",
   "holiday": "火曜日、水曜日、木曜日、お盆、年末年始",
   "meal": {
    "lunch": "11:30〜20:00",
    "dinner": "11:30〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46005045/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46005045/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46005045/"
   },
   "lat": 28.421967,
   "lng": 129.59111,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-47",
   "area": "tatsugo",
   "num": 47,
   "name": "和・カフェ 花うさぎ",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町赤尾木1665-1",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1665-1",
   "addrNote": null,
   "tel": "090-9594-3131",
   "hours": "月〜日 11:00〜17:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002444/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002444/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002444/"
   },
   "lat": 28.406523,
   "lng": 129.617554,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-48",
   "area": "tatsugo",
   "num": 48,
   "name": "オーベルジュテビロイチナナサンニ（Auberge Tebiro 1732）",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町赤尾木1732-2",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木1732-2",
   "addrNote": null,
   "tel": "0997-69-3388",
   "hours": "ランチ 12:00〜(予約制)/ディナー 18:00・19:00の2部制(予約制)",
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://www.tebiro1732.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016252/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016252/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village",
   "meal": {
    "lunch": "12:00〜（予約制）",
    "dinner": "18:00・19:00の2部制（予約制）"
   }
  },
  {
   "id": "tatsugo-49",
   "area": "tatsugo",
   "num": 49,
   "name": "アン スリール",
   "genre": "cafe",
   "island": null,
   "addr": "龍郷町浦14-7",
   "fullAddr": "鹿児島県大島郡龍郷町浦14-7",
   "addrNote": null,
   "tel": "090-1275-1519",
   "hours": "火・水・金・土 12:00〜16:00",
   "holiday": "月曜日、木曜日、日曜日",
   "meal": {
    "lunch": "12:00〜16:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://r.goope.jp/unsourire2021",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016377/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016377/"
   },
   "lat": 28.408747,
   "lng": 129.586792,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-50",
   "area": "tatsugo",
   "num": 50,
   "name": "マーレ ブルー レストラン",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町龍郷字碇濱1949-1",
   "fullAddr": "鹿児島県大島郡龍郷町龍郷字碇濱1949-1",
   "addrNote": null,
   "tel": "0997-58-9090",
   "hours": "月・木〜日 11:30〜15:00(L.O.14:00)、18:00〜21:00",
   "holiday": "火曜日、水曜日",
   "meal": {
    "lunch": "11:30〜15:00",
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://mare-blu.co.jp",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018828/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018828/"
   },
   "lat": 28.45105,
   "lng": 129.604355,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-51",
   "area": "tatsugo",
   "num": 51,
   "name": "ブラッセリー テイラ",
   "genre": "restaurant",
   "island": null,
   "addr": "龍郷町大勝994-5",
   "fullAddr": "鹿児島県大島郡龍郷町大勝994-5",
   "addrNote": null,
   "tel": null,
   "hours": "月・水〜日 11:30〜14:00、18:00〜23:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016780/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016780/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016780/"
   },
   "lat": 28.39506,
   "lng": 129.582214,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-52",
   "area": "tatsugo",
   "num": 52,
   "name": "ドーネ・パン",
   "genre": "bakery",
   "island": null,
   "addr": "龍郷町浦305-1",
   "fullAddr": "鹿児島県大島郡龍郷町浦305-1",
   "addrNote": null,
   "tel": "090-7174-0581",
   "hours": "日 10:00〜17:00",
   "holiday": "月〜土曜日",
   "meal": {
    "lunch": "10:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://donebakery.amamin.jp/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014291/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014291/"
   },
   "lat": 28.408747,
   "lng": 129.586792,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-53",
   "area": "tatsugo",
   "num": 53,
   "name": "Pokka Pokka",
   "genre": "bakery",
   "island": null,
   "addr": "龍郷町大勝1270-1",
   "fullAddr": "鹿児島県大島郡龍郷町大勝1270-1",
   "addrNote": null,
   "tel": "080-2705-7270",
   "hours": "月・金〜日 12:00〜18:00",
   "holiday": "火曜日、水曜日、木曜日（営業日の記載なし）",
   "meal": {
    "lunch": "12:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014990/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014990/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014990/"
   },
   "lat": 28.395485,
   "lng": 129.583344,
   "geoLevel": "block"
  },
  {
   "id": "tatsugo-54",
   "area": "tatsugo",
   "num": 54,
   "name": "てっぱん 彩海",
   "genre": "izakaya",
   "island": null,
   "addr": "龍郷町赤尾木196",
   "fullAddr": "鹿児島県大島郡龍郷町赤尾木196",
   "addrNote": null,
   "tel": "0997-62-3933",
   "hours": "月〜水・金〜日 18:00〜22:00",
   "holiday": "木曜日",
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014742/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014742/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014742/"
   },
   "lat": 28.412792,
   "lng": 129.629883,
   "geoLevel": "village"
  },
  {
   "id": "tatsugo-55",
   "area": "tatsugo",
   "num": 55,
   "name": "かぁちゃん弁当 !",
   "genre": "fast",
   "island": null,
   "addr": "龍郷町浦451-3",
   "fullAddr": "鹿児島県大島郡龍郷町浦451-3",
   "addrNote": null,
   "tel": "0997-62-2161",
   "hours": "月〜日 7:00〜20:00(木曜は弁当販売なし)",
   "holiday": null,
   "meal": {
    "lunch": "7:00〜20:00",
    "dinner": "7:00〜20:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018629/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018629/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018629/"
   },
   "lat": 28.408747,
   "lng": 129.586792,
   "geoLevel": "village"
  },
  {
   "id": "yamato-10",
   "area": "yamato",
   "num": 10,
   "name": "大和まほろば館",
   "genre": "cafe",
   "island": null,
   "addr": "大和村大棚49",
   "fullAddr": "鹿児島県大島郡大和村大棚49",
   "addrNote": null,
   "tel": "0997-57-2980",
   "hours": "月〜日 9:00〜17:00(L.O.16:45、7・8月は18:00まで)",
   "holiday": "12月29日〜1月3日",
   "meal": {
    "lunch": "9:00〜17:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://www.vill.yamato.lg.jp/kikaku/shisetsu/kankoannaijo/002.html",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013848/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013848/"
   },
   "lat": 28.338531,
   "lng": 129.355026,
   "geoLevel": "village"
  },
  {
   "id": "uken-2",
   "area": "uken",
   "num": 2,
   "name": "やどんカフェ いちのいち",
   "genre": "cafe",
   "island": null,
   "addr": "宇検村屋鈍1-1",
   "fullAddr": "鹿児島県大島郡宇検村屋鈍1-1",
   "addrNote": null,
   "tel": "090-4243-3298",
   "hours": "月・土・日 12:00〜16:00/金 12:00〜17:00",
   "holiday": "火曜日、水曜日、木曜日",
   "meal": {
    "lunch": "12:00〜16:00／12:00〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014752/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014752/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014752/"
   },
   "lat": 28.26041,
   "lng": 129.182877,
   "geoLevel": "village"
  },
  {
   "id": "uken-3",
   "area": "uken",
   "num": 3,
   "name": "パン&カフェ 木果",
   "genre": "cafe",
   "island": null,
   "addr": "宇検村宇検85-8",
   "fullAddr": "鹿児島県大島郡宇検村宇検85-8",
   "addrNote": null,
   "tel": "090-5329-9697",
   "hours": "金〜日 11:00〜16:00",
   "holiday": "月曜日、火曜日、水曜日、木曜日（臨時休業あり）",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016007/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016007/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016007/"
   },
   "lat": 28.306761,
   "lng": 129.239685,
   "geoLevel": "village"
  },
  {
   "id": "uken-4",
   "area": "uken",
   "num": 4,
   "name": "味処 花狸",
   "genre": "restaurant",
   "island": null,
   "addr": "宇検村湯湾711",
   "fullAddr": "鹿児島県大島郡宇検村湯湾711",
   "addrNote": null,
   "tel": "0997-58-8585",
   "hours": "月・火・木〜土 11:00〜15:00、17:00〜21:00",
   "holiday": "水曜日、日曜日",
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "17:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018676/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018676/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018676/"
   },
   "lat": 28.265137,
   "lng": 129.338379,
   "geoLevel": "village"
  },
  {
   "id": "uken-5",
   "area": "uken",
   "num": 5,
   "name": "がじまる茶屋",
   "genre": "cafe",
   "island": null,
   "addr": "宇検村湯湾69",
   "fullAddr": "鹿児島県大島郡宇検村湯湾69",
   "addrNote": null,
   "tel": "080-1750-5221",
   "hours": "月〜日 9:00〜16:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "9:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016006/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016006/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016006/"
   },
   "lat": 28.265137,
   "lng": 129.338379,
   "geoLevel": "village"
  },
  {
   "id": "uken-6",
   "area": "uken",
   "num": 6,
   "name": "フウバテ",
   "genre": "cafe",
   "island": null,
   "addr": "宇検村湯湾字大畑1869-4",
   "fullAddr": "鹿児島県大島郡宇検村湯湾字大畑1869-4",
   "addrNote": null,
   "tel": "0997-69-4091",
   "hours": "火・水・金〜日 10:00〜18:00",
   "holiday": "月曜日、木曜日",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018754/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018754/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018754/"
   },
   "lat": 28.265137,
   "lng": 129.338379,
   "geoLevel": "village"
  },
  {
   "id": "uken-7",
   "area": "uken",
   "num": 7,
   "name": "いかり家",
   "genre": "shokudo",
   "island": null,
   "addr": "宇検村平田字タエン浜",
   "fullAddr": "鹿児島県大島郡宇検村平田字タエン浜",
   "addrNote": null,
   "tel": "0997-67-6811",
   "hours": "月〜日 8:00〜20:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "8:00〜20:00",
    "dinner": "8:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014749/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014749/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014749/"
   },
   "lat": 28.2558,
   "lng": 129.2202,
   "geoLevel": "village"
  },
  {
   "id": "uken-8",
   "area": "uken",
   "num": 8,
   "name": "メロー ショップ",
   "genre": "cafe",
   "island": null,
   "addr": "宇検村屋鈍400-1",
   "fullAddr": "鹿児島県大島郡宇検村屋鈍400-1",
   "addrNote": null,
   "tel": "090-8583-6103",
   "hours": "月・火・金〜日 10:00〜18:00",
   "holiday": "水曜日、木曜日",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016136/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016136/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016136/"
   },
   "lat": 28.26041,
   "lng": 129.182877,
   "geoLevel": "village"
  },
  {
   "id": "uken-9",
   "area": "uken",
   "num": 9,
   "name": "まんま食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "宇検村湯湾712-5",
   "fullAddr": "鹿児島県大島郡宇検村湯湾712-5",
   "addrNote": null,
   "tel": "0997-58-8234",
   "hours": "火・水・金 11:00〜14:00",
   "holiday": "月曜日、木曜日、土曜日、日曜日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://mammasyokudo.com/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017321/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017321/"
   },
   "lat": 28.265137,
   "lng": 129.338379,
   "geoLevel": "village"
  },
  {
   "id": "uken-10",
   "area": "uken",
   "num": 10,
   "name": "おかずっ子",
   "genre": "fast",
   "island": null,
   "addr": "宇検村大字湯湾34",
   "fullAddr": "鹿児島県大島郡宇検村大字湯湾34",
   "addrNote": null,
   "tel": "0997-67-2346",
   "hours": "月〜土 5:30〜13:00",
   "holiday": "日曜日",
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011039/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011039/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011039/"
   },
   "lat": 28.265137,
   "lng": 129.338379,
   "geoLevel": "village",
   "meal": {
    "lunch": "5:30〜13:00（月〜土）"
   }
  },
  {
   "id": "setouchi-18",
   "area": "setouchi",
   "num": 18,
   "name": "焼肉たつや",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋春日11-15",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日11-15",
   "addrNote": null,
   "tel": "050-3574-4129",
   "hours": "月〜日 18:00〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017003/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017003/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017003/"
   },
   "lat": 28.148794,
   "lng": 129.310806,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-19",
   "area": "setouchi",
   "num": 19,
   "name": "リトル ベイ",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町古仁屋船津22-6 1F",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋船津22-6 1F",
   "addrNote": null,
   "tel": "0997-76-3530",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015340/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015340/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-20",
   "area": "setouchi",
   "num": 20,
   "name": "田原製菓店",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町古仁屋松江12-8",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋松江12-8",
   "addrNote": null,
   "tel": "0997-72-0654",
   "hours": "月〜土 12:00〜14:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "12:00〜14:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46002438/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46002438/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46002438/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-21",
   "area": "setouchi",
   "num": 21,
   "name": "TORI（トリ）",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋松江6-6",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋松江6-6",
   "addrNote": null,
   "tel": "070-8445-5055",
   "hours": "火〜日 18:00〜23:00",
   "holiday": "月曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017814/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017814/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017814/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-22",
   "area": "setouchi",
   "num": 22,
   "name": "大丸製菓店",
   "genre": "bakery",
   "island": null,
   "addr": "瀬戸内町古仁屋春日6-6",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日6-6",
   "addrNote": null,
   "tel": "0997-72-0213",
   "hours": "月〜土 9:00〜18:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "9:00〜18:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014834/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014834/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014834/"
   },
   "lat": 28.147928,
   "lng": 129.31073,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-23",
   "area": "setouchi",
   "num": 23,
   "name": "カズちゃん",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字松江17-12",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字松江17-12",
   "addrNote": null,
   "tel": "0997-72-0074",
   "hours": "火〜金 11:30〜14:00、18:00〜23:00/土 11:30〜14:00",
   "holiday": "月曜日、日曜日",
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004841/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004841/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004841/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-24",
   "area": "setouchi",
   "num": 24,
   "name": "喜納惣菜店",
   "genre": "fast",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字大湊8-6",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字大湊8-6",
   "addrNote": null,
   "tel": "0997-72-0248",
   "hours": "月・水〜土 6:00〜14:00",
   "holiday": "火曜日、日曜日",
   "meal": {
    "lunch": "6:00〜14:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011729/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011729/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011729/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "rito-13",
   "area": "rito",
   "num": 13,
   "name": "南國",
   "genre": "izakaya",
   "island": "加計呂麻島",
   "addr": "瀬戸内町瀬相118",
   "fullAddr": "鹿児島県大島郡瀬戸内町瀬相118",
   "addrNote": null,
   "tel": "080-6718-6266",
   "hours": "月〜土 18:00〜23:00/日 18:00〜22:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜23:00／18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017035/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017035/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017035/"
   },
   "lat": 28.124254,
   "lng": 129.240494,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-25",
   "area": "setouchi",
   "num": 25,
   "name": "カナウカフェ",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋春日7-10",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日7-10",
   "addrNote": null,
   "tel": "0997-76-3739",
   "hours": "月・火・木〜日 11:30〜18:00/水 11:30〜17:00",
   "holiday": null,
   "meal": {
    "lunch": "11:30〜18:00／11:30〜17:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46019011/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46019011/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46019011/"
   },
   "lat": 28.148392,
   "lng": 129.310776,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-26",
   "area": "setouchi",
   "num": 26,
   "name": "美喜",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字春日4-2",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字春日4-2",
   "addrNote": null,
   "tel": "0997-72-1308",
   "hours": "月〜土 17:30〜22:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:30〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004866/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004866/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004866/"
   },
   "lat": 28.147276,
   "lng": 129.31102,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-27",
   "area": "setouchi",
   "num": 27,
   "name": "しょう家",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字春日7-4",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字春日7-4",
   "addrNote": null,
   "tel": "0997-76-3570",
   "hours": "月〜金 10:00〜18:00/土 10:00〜14:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "10:00〜18:00／10:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011688/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011688/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011688/"
   },
   "lat": 28.148392,
   "lng": 129.310776,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-28",
   "area": "setouchi",
   "num": 28,
   "name": "Sea-bar",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町阿木名",
   "fullAddr": "鹿児島県大島郡瀬戸内町阿木名",
   "addrNote": null,
   "tel": "080-2982-4933",
   "hours": "金〜日 11:00〜15:00",
   "holiday": "月曜日、火曜日、水曜日、木曜日",
   "meal": {
    "lunch": "11:00〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018659/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018659/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018659/"
   },
   "lat": 28.17498,
   "lng": 129.327271,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-29",
   "area": "setouchi",
   "num": 29,
   "name": "チルチルカフェ",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町阿木名2",
   "fullAddr": "鹿児島県大島郡瀬戸内町阿木名2",
   "addrNote": null,
   "tel": "0997-72-4010",
   "hours": "木・金 11:00〜14:30/土・日 11:00〜18:00",
   "holiday": "月曜日、火曜日、水曜日",
   "meal": {
    "lunch": "11:00〜14:30／11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://chiruchirucafe.wixsite.com/chiruchirucafe",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46007882/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46007882/"
   },
   "lat": 28.17498,
   "lng": 129.327271,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-30",
   "area": "setouchi",
   "num": 30,
   "name": "いそしぎ",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町蘇刈ヤドリ浜972-8",
   "fullAddr": "鹿児島県大島郡瀬戸内町蘇刈ヤドリ浜972-8",
   "addrNote": null,
   "tel": "090-8220-8929",
   "hours": "月〜日 11:00〜14:00、18:00〜21:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "18:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000783/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000783/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46000783/"
   },
   "lat": 28.130217,
   "lng": 129.369476,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-31",
   "area": "setouchi",
   "num": 31,
   "name": "キッチン マッチボックス",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋春日6-10 フラワーショップたしろ",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日6-10 フラワーショップたしろ",
   "addrNote": null,
   "tel": "0997-72-0127",
   "hours": "月〜日 18:00〜22:00",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014942/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014942/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014942/"
   },
   "lat": 28.147928,
   "lng": 129.31073,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-32",
   "area": "setouchi",
   "num": 32,
   "name": "ことぶき食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "瀬戸内町古仁屋大湊3-2",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋大湊3-2",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017358/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017358/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-33",
   "area": "setouchi",
   "num": 33,
   "name": "ルアナ クレープ",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町古仁屋船津32-4",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋船津32-4",
   "addrNote": null,
   "tel": "080-1500-3186",
   "hours": "月・水・木・土・日 14:00〜18:00",
   "holiday": "火曜日、金曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013653/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013653/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013653/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-34",
   "area": "setouchi",
   "num": 34,
   "name": "味処 松竹",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋松江13-12",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋松江13-12",
   "addrNote": null,
   "tel": "0997-72-3872",
   "hours": null,
   "holiday": "火曜日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015134/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015134/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-35",
   "area": "setouchi",
   "num": 35,
   "name": "スヌーピー",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字大湊3-1",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字大湊3-1",
   "addrNote": null,
   "tel": "0997-72-3420",
   "hours": null,
   "holiday": "火〜日曜日（Tabelog表記のまま）",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004825/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004825/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-36",
   "area": "setouchi",
   "num": 36,
   "name": "リブ",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋松江6-7 朝日工業ビル 1F",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋松江6-7 朝日工業ビル 1F",
   "addrNote": null,
   "tel": "0997-76-3970",
   "hours": "月・火・木〜土 11:00〜14:00、17:30〜21:00",
   "holiday": "水曜日、日曜日",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:30〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.rib-amami.net/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014101/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014101/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-37",
   "area": "setouchi",
   "num": 37,
   "name": "とみ食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "瀬戸内町古仁屋松江2-4",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋松江2-4",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016019/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016019/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-38",
   "area": "setouchi",
   "num": 38,
   "name": "中華料理 栄屋",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋春日12-3 1F",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日12-3 1F",
   "addrNote": null,
   "tel": "0997-72-2100",
   "hours": "月〜日 11:00〜14:00、17:30〜21:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:30〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46015156/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46015156/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46015156/"
   },
   "lat": 28.149181,
   "lng": 129.310837,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-39",
   "area": "setouchi",
   "num": 39,
   "name": "味華",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋松江5-2",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋松江5-2",
   "addrNote": null,
   "tel": "0997-72-5535",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46013559/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013559/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-40",
   "area": "setouchi",
   "num": 40,
   "name": "らびっと",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字大湊8-6",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字大湊8-6",
   "addrNote": null,
   "tel": "0997-72-0988",
   "hours": "月〜水・金〜日 7:00〜19:00",
   "holiday": "木曜日",
   "meal": {
    "lunch": "7:00〜19:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004867/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004867/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46004867/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-41",
   "area": "setouchi",
   "num": 41,
   "name": "パン工房イマジン",
   "genre": "bakery",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字春日3-12",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字春日3-12",
   "addrNote": null,
   "tel": "0997-72-0067",
   "hours": "月〜日 7:38〜19:07",
   "holiday": "不定休",
   "meal": {
    "lunch": "7:38〜19:07"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011730/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011730/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011730/"
   },
   "lat": 28.147346,
   "lng": 129.310654,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-42",
   "area": "setouchi",
   "num": 42,
   "name": "TANTE",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町手安470-2",
   "fullAddr": "鹿児島県大島郡瀬戸内町手安470-2",
   "addrNote": null,
   "tel": "080-8832-5845",
   "hours": "月・金〜日 11:00〜18:00",
   "holiday": "火曜日、水曜日、木曜日",
   "meal": {
    "lunch": "11:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018655/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018655/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018655/"
   },
   "lat": 28.15686,
   "lng": 129.301682,
   "geoLevel": "village"
  },
  {
   "id": "rito-14",
   "area": "rito",
   "num": 14,
   "name": "カフェゆいゆい",
   "genre": "cafe",
   "island": "加計呂麻島",
   "addr": "瀬戸内町実久",
   "fullAddr": "鹿児島県大島郡瀬戸内町実久",
   "addrNote": null,
   "tel": "090-2665-5226",
   "hours": "火・木・土・日 11:00〜16:00",
   "holiday": "月曜日、水曜日、金曜日",
   "meal": {
    "lunch": "11:00〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017822/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017822/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017822/"
   },
   "lat": 28.173931,
   "lng": 129.190369,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-43",
   "area": "setouchi",
   "num": 43,
   "name": "呑喰処 ソウル フード 三丁目",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋1114-59",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋1114-59",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016129/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016129/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-44",
   "area": "setouchi",
   "num": 44,
   "name": "島めし屋 かのう",
   "genre": "kyodo",
   "island": null,
   "addr": "瀬戸内町篠川173-4",
   "fullAddr": "鹿児島県大島郡瀬戸内町篠川173-4",
   "addrNote": null,
   "tel": "090-8918-0259",
   "hours": "土・日 11:30〜15:00",
   "holiday": "月〜金曜日",
   "meal": {
    "lunch": "11:30〜15:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016128/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016128/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016128/"
   },
   "lat": 28.230421,
   "lng": 129.299667,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-45",
   "area": "setouchi",
   "num": 45,
   "name": "春日亭",
   "genre": "fast",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字大湊15-11",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字大湊15-11",
   "addrNote": null,
   "tel": "0997-72-4116",
   "hours": "6:00〜(売り切れ次第終了)",
   "holiday": "不定休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011681/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011681/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011681/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-46",
   "area": "setouchi",
   "num": 46,
   "name": "満天堂",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋船津3-1",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋船津3-1",
   "addrNote": null,
   "tel": "0997-76-3880",
   "hours": "月・木・土・日 18:00〜翌3:00/水・金 12:00〜15:00、18:00〜翌3:00",
   "holiday": "火曜日",
   "meal": {
    "lunch": "12:00〜15:00",
    "dinner": "18:00〜翌3:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017682/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017682/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46017682/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-47",
   "area": "setouchi",
   "num": 47,
   "name": "うらしまや",
   "genre": "fast",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字春日2-7",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字春日2-7",
   "addrNote": null,
   "tel": "0997-72-3694",
   "hours": "月〜土 7:00〜14:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "7:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011680/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011680/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011680/"
   },
   "lat": 28.146805,
   "lng": 129.310745,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-48",
   "area": "setouchi",
   "num": 48,
   "name": "くれよん",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字松江3-2",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字松江3-2",
   "addrNote": null,
   "tel": "0997-72-2794",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004848/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004848/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-49",
   "area": "setouchi",
   "num": 49,
   "name": "ピッツアハウス清水ヴィラ",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町清水122",
   "fullAddr": "鹿児島県大島郡瀬戸内町清水122",
   "addrNote": null,
   "tel": "0997-76-3901",
   "hours": "火〜日 11:00〜15:00、17:00〜22:30",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "17:00〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011544/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011544/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011544/"
   },
   "lat": 28.141169,
   "lng": 129.33017,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-50",
   "area": "setouchi",
   "num": 50,
   "name": "イッキュウ（一球）",
   "genre": "fast",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字春日12-2",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字春日12-2",
   "addrNote": null,
   "tel": "0997-72-3401",
   "hours": "〜11:00",
   "holiday": "土曜日、日曜日、祝日",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011679/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011679/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011679/"
   },
   "lat": 28.149181,
   "lng": 129.310837,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-51",
   "area": "setouchi",
   "num": 51,
   "name": "Totomaru Kitchen",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋春日3-9",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日3-9",
   "addrNote": null,
   "tel": "090-7908-8595",
   "hours": "月〜日 11:00〜14:00、17:30〜22:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:30〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018652/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018652/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018652/"
   },
   "lat": 28.147346,
   "lng": 129.310654,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-52",
   "area": "setouchi",
   "num": 52,
   "name": "カフェ エンジェル",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町大字古仁屋船津16-8",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋船津16-8",
   "addrNote": null,
   "tel": "0997-72-4586",
   "hours": "火〜日 10:00〜18:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "10:00〜18:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014887/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014887/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014887/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-53",
   "area": "setouchi",
   "num": 53,
   "name": "あけぼの食堂",
   "genre": "shokudo",
   "island": null,
   "addr": "瀬戸内町大字古仁屋松江1-1",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋松江1-1",
   "addrNote": null,
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014833/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014833/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-54",
   "area": "setouchi",
   "num": 54,
   "name": "洋食屋 Recto",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋大湊8-7 2F",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋大湊8-7 2F",
   "addrNote": null,
   "tel": "0997-73-1355",
   "hours": "火〜土 18:00〜23:00",
   "holiday": "月曜日、日曜日",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46000870/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46000870/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46000870/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-55",
   "area": "setouchi",
   "num": 55,
   "name": "一角",
   "genre": "restaurant",
   "island": null,
   "addr": "瀬戸内町古仁屋春日2-4",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日2-4",
   "addrNote": null,
   "tel": "080-2730-4862",
   "hours": "月〜日 11:00〜14:00、17:00〜22:00",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜22:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46018651/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46018651/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46018651/"
   },
   "lat": 28.146805,
   "lng": 129.310745,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-56",
   "area": "setouchi",
   "num": 56,
   "name": "まるけん",
   "genre": "fast",
   "island": null,
   "addr": "瀬戸内町古仁屋高丘6-5",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋高丘6-5",
   "addrNote": null,
   "tel": "080-5491-1998",
   "hours": "月〜日 6:30〜12:30、16:00〜17:30",
   "holiday": null,
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016132/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016132/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016132/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village",
   "meal": {
    "lunch": "6:30〜12:30"
   }
  },
  {
   "id": "setouchi-57",
   "area": "setouchi",
   "num": 57,
   "name": "居酒屋 ふくちゃん",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町大字古仁屋松江16-4",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋松江16-4",
   "addrNote": null,
   "tel": "0997-72-1648",
   "hours": "月〜日 18:00〜23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜23:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016023/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016023/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016023/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-58",
   "area": "setouchi",
   "num": 58,
   "name": "よろこぶ屋",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋大湊15-7",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋大湊15-7",
   "addrNote": null,
   "tel": "090-9329-6439",
   "hours": "月〜日 18:00〜22:30",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016131/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016131/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016131/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-59",
   "area": "setouchi",
   "num": 59,
   "name": "きゅら島カフェ",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字船津33",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字船津33",
   "addrNote": null,
   "tel": "0997-72-0363",
   "hours": "月〜日 10:00〜16:30",
   "holiday": null,
   "meal": {
    "lunch": "10:00〜16:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46014840/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46014840/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46014840/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-60",
   "area": "setouchi",
   "num": 60,
   "name": "よしみ屋",
   "genre": "fast",
   "island": null,
   "addr": "瀬戸内町篠川543",
   "fullAddr": "鹿児島県大島郡瀬戸内町篠川543",
   "addrNote": null,
   "tel": "0997-74-0268",
   "hours": "月〜日 7:00〜19:30",
   "holiday": null,
   "meal": {
    "lunch": "7:00〜19:30"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016133/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016133/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016133/"
   },
   "lat": 28.230421,
   "lng": 129.299667,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-61",
   "area": "setouchi",
   "num": 61,
   "name": "やぐら鮨",
   "genre": "shokudo",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字大湊13-6 1F",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字大湊13-6 1F",
   "addrNote": null,
   "tel": "0997-72-0029",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46004873/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004873/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-62",
   "area": "setouchi",
   "num": 62,
   "name": "池田製菓",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町古仁屋大湊11-1",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋大湊11-1",
   "addrNote": null,
   "tel": "0997-72-0239",
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46017209/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46017209/",
   "asOf": "2026年12月",
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-63",
   "area": "setouchi",
   "num": 63,
   "name": "528酒房",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋船津2-3",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋船津2-3",
   "addrNote": null,
   "tel": "080-3956-3047",
   "hours": "月〜日 17:00〜22:30(L.O.22:00)",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016667/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016667/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016667/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-64",
   "area": "setouchi",
   "num": 64,
   "name": "大城もちや",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字船津23-2",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字船津23-2",
   "addrNote": null,
   "tel": "0997-72-0328",
   "hours": "月〜土 9:00〜18:00",
   "holiday": "日曜日",
   "meal": {
    "lunch": "9:00〜18:00"
   },
   "price": null,
   "kw": "テイクアウト 持ち帰り",
   "url": "https://r.goope.jp/amami-ooshiro/",
   "linkType": "official",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011726/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011726/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  },
  {
   "id": "setouchi-65",
   "area": "setouchi",
   "num": 65,
   "name": "酒場 HIBIKI",
   "genre": "izakaya",
   "island": null,
   "addr": "瀬戸内町古仁屋春日7-13",
   "fullAddr": "鹿児島県大島郡瀬戸内町古仁屋春日7-13",
   "addrNote": null,
   "tel": "080-8392-4908",
   "hours": "月〜土 11:00〜14:00、17:30〜24:00/日 17:30〜24:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:30〜24:00"
   },
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46016021/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016021/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016021/"
   },
   "lat": 28.148392,
   "lng": 129.310776,
   "geoLevel": "block"
  },
  {
   "id": "setouchi-66",
   "area": "setouchi",
   "num": 66,
   "name": "のむら・かぼちゃアンダーギ",
   "genre": "cafe",
   "island": null,
   "addr": "瀬戸内町大字古仁屋字船津5-1",
   "fullAddr": "鹿児島県大島郡瀬戸内町大字古仁屋字船津5-1",
   "addrNote": null,
   "tel": "0997-72-4322",
   "hours": "不定",
   "holiday": "無休",
   "price": null,
   "kw": null,
   "url": "https://tabelog.com/kagoshima/A4605/A460502/46011725/",
   "linkType": "tabelog",
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46011725/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46011725/"
   },
   "lat": 28.152178,
   "lng": 129.318085,
   "geoLevel": "village"
  }
 ]
};
