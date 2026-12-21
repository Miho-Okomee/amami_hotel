/* 奄美大島 飲食店データ（2026年12月20日調査）
   出典：あまみの（奄美大島DMO・WEBマガジン）／奄美せとうち観光協会／まるごと大和村／鹿児島県「かごしま食の健康応援店」「和牛日本一鹿児島応援店」／かごしまの旅／九州の道の駅
   meal：ランチ（lunch）・夜ご飯（dinner）に営業している時間。片方だけのお店は片方だけ、同じ時間なら昼から夜まで通し。meal がないお店は営業時間が分からないお店
   名瀬の居酒屋（naze-46〜）：2026年12月に追加。候補は鹿児島県「飲食店第三者認証」の認証店一覧（2023年5月時点）と飲食店の掲載サイトから集め、2025〜2026年に営業している様子を2か所以上で確かめたお店だけを載せる（店名・住所・電話・営業時間などの事実のみ。文章・写真は使わない）
   名瀬の居酒屋（naze-74〜）：2026年12月に追加。食べログの奄美市の居酒屋一覧（名瀬120件）のうち、まだ載っていなかったお店。各店のページで閉店・移転・休業の印がないことを確かめ、店名・住所・電話・営業時間・定休日の事実だけを載せる（src: tabelog。文章・写真は使わない）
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
  "dmo": {
   "name": "あまみの（奄美大島DMO）",
   "url": "https://www.amami-tourism.org/gourmet/"
  },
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
  "mag": {
   "name": "あまみの（奄美大島DMO）WEBマガジン",
   "url": "https://www.amami-tourism.org/magazine/"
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
   "name": "食べログ（奄美市の居酒屋の一覧と各店のページ。2026年12月に確認）",
   "url": "https://tabelog.com/en/kagoshima/A4605/A460502/rstLst/izakaya/"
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
   "hours": "日~木17:00~23:00/金、土17:00~24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:00〜23:00（金・土は24:00まで）"
   },
   "price": null,
   "kw": "魚",
   "url": "https://www.instagram.com/roots_naze/",
   "linkType": "instagram",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/25236/",
   "asOf": null,
   "lat": 28.381483,
   "lng": 129.49379,
   "geoLevel": "block"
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
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/25213/",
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
   "holiday": "なし",
   "meal": {
    "dinner": "15:00〜22:30"
   },
   "price": null,
   "kw": "魚",
   "url": "https://www.amami-tourism.org/gourmet/24915/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/24915/",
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
   "url": "https://www.instagram.com/nominchusuisan/?hl=ja",
   "linkType": "instagram",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/24901/",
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
   "addr": "名瀬平松町458",
   "fullAddr": "鹿児島県奄美市名瀬平松町458",
   "addrNote": null,
   "tel": "0997-54-2608",
   "hours": "11:00~21:00",
   "holiday": "なし",
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-tourism.org/gourmet/23786/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23786/",
   "asOf": null,
   "lat": 28.398199,
   "lng": 129.468658,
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
   "hours": "7:30~16:00",
   "holiday": "日曜日、月曜日",
   "meal": {
    "lunch": "7:30〜16:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-tourism.org/gourmet/23406/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23406/",
   "asOf": null,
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
   "url": "https://www.amami-tourism.org/gourmet/23404/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23404/",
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
   "hours": "8:00~21:00",
   "holiday": "不定休",
   "meal": {
    "lunch": "8:00〜21:00",
    "dinner": "8:00〜21:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-tourism.org/gourmet/23403/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23403/",
   "asOf": null,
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
   "hours": "11:00~14:00",
   "holiday": "月曜日",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-tourism.org/gourmet/23401/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23401/",
   "asOf": null,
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
   "addr": "名瀬有屋町17-8",
   "fullAddr": "鹿児島県奄美市名瀬有屋町17-8",
   "addrNote": null,
   "tel": "0997-52-5008",
   "hours": "17:00~24:00",
   "holiday": "無休",
   "meal": {
    "dinner": "17:00〜24:00"
   },
   "price": null,
   "kw": "魚",
   "url": "https://www.amami-tourism.org/gourmet/19328/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19328/",
   "asOf": null,
   "lat": 28.393419,
   "lng": 129.529327,
   "geoLevel": "block"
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
   "hours": "11:30~22:30(FOOD&BEER) 9:00~17:00(コワーク)",
   "holiday": "不定休",
   "meal": {
    "lunch": "11:30〜22:30",
    "dinner": "11:30〜22:30"
   },
   "price": null,
   "kw": null,
   "url": "https://amamibrewpub.jp/",
   "linkType": "official",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19322/",
   "asOf": null,
   "lat": 28.380859,
   "lng": 129.494232,
   "geoLevel": "block"
  },
  {
   "id": "naze-12",
   "area": "naze",
   "num": 12,
   "name": "夢来夢来 むくむく",
   "genre": "bakery",
   "island": null,
   "addr": "名瀬西仲勝314番地6",
   "fullAddr": "鹿児島県奄美市名瀬西仲勝314番地6",
   "addrNote": null,
   "tel": "0997-69-3055",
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
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19320/",
   "asOf": null,
   "lat": 28.319143,
   "lng": 129.509766,
   "geoLevel": "village"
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
   "url": "https://www.amami-tourism.org/gourmet/19318/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19318/",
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
   "url": "https://www.amami-tourism.org/gourmet/19314/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19314/",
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
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19312/",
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
   "url": "https://www.amami-tourism.org/gourmet/19307/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19307/",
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
   "hours": "11:00-22:30",
   "holiday": "水曜",
   "meal": {
    "lunch": "11:00〜22:30",
    "dinner": "11:00〜22:30"
   },
   "price": null,
   "kw": "鶏飯 黒豚 島料理 郷土料理 黒糖焼酎 焼酎 黒糖 丼 鶏飯 けいはん",
   "url": "http://www.torishin.co.jp",
   "linkType": "official",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19305/",
   "asOf": null,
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
   "lat": 28.380938,
   "lng": 129.49469,
   "geoLevel": "block"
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
   "holiday": "なし",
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
   "url": null,
   "linkType": null,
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
   "hours": "11:00〜21:00（朝はホテル宿泊者の朝食のみ）",
   "holiday": null,
   "meal": {
    "lunch": "11:00〜21:00",
    "dinner": "11:00〜21:00"
   },
   "hoursSrc": {
    "name": "ジョイフル 店舗情報",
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
   "tel": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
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
   "tel": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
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
   "url": null,
   "linkType": null,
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
   "hours": "11:00～14:00、17:00～21:00",
   "holiday": "日曜",
   "meal": {
    "lunch": "11:00〜14:00",
    "dinner": "17:00〜21:00"
   },
   "price": null,
   "kw": "うなぎ 鰻",
   "url": "https://www.amami-tourism.org/magazine/5540/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/5540/",
   "asOf": "2017年5月",
   "lat": 28.379732,
   "lng": 129.490723,
   "geoLevel": "block"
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
   "hours": "17:30～22:30（L.O.22:00）",
   "holiday": "日曜（翌月曜が祝日なら日曜も営業）",
   "meal": {
    "dinner": "17:30〜22:30"
   },
   "price": null,
   "kw": "島料理 創作料理 島食材",
   "url": "https://www.amami-tourism.org/magazine/5059/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/5059/",
   "asOf": "2017年3月",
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
   "url": "https://www.amami-tourism.org/magazine/12923/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/12923/",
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
   "hours": "17:30～23:30（ラストオーダー）",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:30〜23:30"
   },
   "price": null,
   "kw": "島料理 郷土料理 黒糖焼酎",
   "url": "https://www.amami-izakaya-wakadaishou.com/",
   "linkType": "official",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/12875/",
   "asOf": "2019年4月",
   "lat": 28.3811,
   "lng": 129.49205,
   "geoLevel": "block"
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
   "hours": "19:00～翌2:30",
   "holiday": "不定休",
   "meal": {
    "dinner": "19:00〜翌2:30"
   },
   "price": null,
   "kw": "お好み焼き",
   "url": "https://www.amami-tourism.org/magazine/10143/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/10143/",
   "asOf": "2018年11月",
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
   "url": "https://www.amami-tourism.org/magazine/5223/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/5223/",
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
   "hours": "17:00～23:00（L.O.22:00）",
   "holiday": "水曜",
   "meal": {
    "dinner": "17:00〜23:00"
   },
   "price": null,
   "kw": "郷土料理",
   "url": "https://www.amami-tourism.org/magazine/1194/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/1194/",
   "asOf": "2016年3月",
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
   "tel": "070-5817-0493",
   "hours": "18:00〜深夜",
   "holiday": "不定休（行く前に電話での確認がおすすめ）",
   "meal": {
    "dinner": "18:00〜深夜"
   },
   "price": null,
   "kw": "黒豚 島豚 洋食",
   "url": "https://www.amami-tourism.org/magazine/1030/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/1030/",
   "asOf": "2016年3月",
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block"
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
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/14253/",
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
   "addr": "住用町大字摺勝555−11(三太郎の里内)",
   "fullAddr": "鹿児島県奄美市住用町大字摺勝555−11(三太郎の里内)",
   "addrNote": null,
   "tel": "0997-69-5077",
   "hours": "11:00-14:00(お食事) 14:00-17:00(喫茶)",
   "holiday": "旧盆15日・年末年始",
   "meal": {
    "lunch": "11:00〜14:00"
   },
   "price": null,
   "kw": "そば 島料理 薬膳",
   "url": "http://tsumugian.amamisp.net/",
   "linkType": "official",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19324/",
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
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/11146/",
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
   "hours": "昼 11:00〜15:00／夜 17:00〜19:00（夜は予約制）",
   "holiday": "水曜",
   "meal": {
    "lunch": "11:00〜15:00",
    "dinner": "17:00〜19:00（予約制）"
   },
   "price": null,
   "kw": "ランチ",
   "url": "https://www.amami-tourism.org/magazine/4838/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/4838/",
   "asOf": "2017年3月",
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
   "hours": "11:00~20:00",
   "holiday": "年中無休",
   "meal": {
    "lunch": "11:00〜20:00",
    "dinner": "11:00〜20:00"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-tourism.org/gourmet/23780/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23780/",
   "asOf": null,
   "lat": 28.405819,
   "lng": 129.649109,
   "geoLevel": "village"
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
   "hours": "10:30~17:30",
   "holiday": "不定休",
   "meal": {
    "lunch": "10:30〜17:30"
   },
   "price": null,
   "kw": "テイクアウト ジュース",
   "url": "https://www.instagram.com/amami.sunnyside.cafe/",
   "linkType": "instagram",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/20640/",
   "asOf": null,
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
   "url": "https://minatoya.amamin.jp/",
   "linkType": "official",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19303/",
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
   "url": "https://www.amami-tourism.org/magazine/24430/",
   "linkType": "mag",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/24430/",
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
   "url": "https://ameblo.jp/hareru-bakery/",
   "linkType": "official",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/3297/",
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
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/5438/",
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
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/4954/",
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
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19316/",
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
   "url": "https://www.amami-tourism.org/gourmet/23781/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23781/",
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
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/20630/",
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
   "addr": "秋名1767-1",
   "fullAddr": "鹿児島県大島郡龍郷町秋名1767-1",
   "addrNote": null,
   "tel": "0997-58-8842",
   "hours": "11:30~14:00(L.O.13:30 ) カフェ14:00~17:30",
   "holiday": "水、木曜日",
   "meal": {
    "lunch": "11:30〜14:00"
   },
   "price": null,
   "kw": "定食",
   "url": "https://yado.e-akina.com/shima-syoku/",
   "linkType": "official",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19326/",
   "asOf": null,
   "lat": 28.447042,
   "lng": 129.558365,
   "geoLevel": "village"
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
   "url": "https://www.amami-tourism.org/gourmet/19309/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/19309/",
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
   "url": "https://fiore.amamin.jp/",
   "linkType": "official",
   "src": [
    "mag"
   ],
   "srcPage": "https://www.amami-tourism.org/magazine/1484/",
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
   "hours": "10:00 ~ 22:00(21:30 L.O.)",
   "holiday": "無休",
   "meal": {
    "lunch": "10:00〜22:00",
    "dinner": "10:00〜22:00"
   },
   "price": null,
   "kw": "鶏飯 カレー 島豚 郷土料理 ビール 黒糖焼酎 焼酎 黒糖 鶏飯 けいはん",
   "url": "https://www.amamihanahana.com/kawasemitoogla",
   "linkType": "official",
   "src": [
    "dmo",
    "ym"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/20346/",
   "asOf": null,
   "lat": 28.338531,
   "lng": 129.355026,
   "geoLevel": "village"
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
   "tel": "0997-55-8711",
   "hours": "10:00 ~ 22:00(21:30 L.O.)",
   "holiday": "無休",
   "meal": {
    "lunch": "10:00〜22:00",
    "dinner": "10:00〜22:00"
   },
   "price": null,
   "kw": "鶏飯 カレー ステーキ 島料理 魚 BBQ 鶏飯 けいはん",
   "url": "https://www.amamihanahana.com/gajutoogla",
   "linkType": "official",
   "src": [
    "dmo",
    "ym"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/20296/",
   "asOf": null,
   "lat": 28.338531,
   "lng": 129.355026,
   "geoLevel": "village"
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
    "dmo",
    "sw"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/23784/",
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
   "hours": "金・土・日・祝日 11:00~16:00(L.O.15:00)",
   "holiday": "月~木",
   "meal": {
    "lunch": "11:00〜16:00（金・土・日・祝日）"
   },
   "price": null,
   "kw": null,
   "url": "https://www.amami-tourism.org/gourmet/21153/",
   "linkType": "dmo",
   "src": [
    "dmo"
   ],
   "srcPage": "https://www.amami-tourism.org/gourmet/21153/",
   "asOf": null,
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
   "holiday": null,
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
   "holiday": null,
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
   "holiday": null,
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
   "hours": null,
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
   "geoLevel": "village"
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "hours": null,
   "holiday": "無休",
   "price": null,
   "kw": "郷土料理 島料理 豚の角煮 油そうめん",
   "url": null,
   "linkType": null,
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004536/",
   "asOf": "2026年12月",
   "lat": 28.380226,
   "lng": 129.492889,
   "geoLevel": "block"
  },
  {
   "id": "naze-59",
   "area": "naze",
   "num": 59,
   "name": "TIDA PARAISO（ティダ パライソ）",
   "genre": "izakaya",
   "island": null,
   "addr": "名瀬入舟町18-13",
   "fullAddr": "鹿児島県奄美市名瀬入舟町18-13",
   "addrNote": null,
   "tel": "090-7878-6022",
   "hours": "火〜土 18:00〜23:00（L.O.22:00）／日 15:00〜22:00",
   "holiday": "月曜日（月1回火曜休みあり）",
   "meal": {
    "dinner": "18:00〜23:00／15:00〜22:00"
   },
   "price": null,
   "kw": "スペイン料理 パエリア ワイン カクテル",
   "url": null,
   "linkType": null,
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016056/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46016056/"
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
   "holiday": null,
   "meal": {
    "lunch": "11:30〜14:00",
    "dinner": "17:30〜24:00"
   },
   "price": null,
   "kw": "島料理 油そうめん 海鮮",
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "hours": null,
   "holiday": null,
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
   "geoLevel": "block"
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
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": "焼き鳥 刺身 日本酒",
   "url": null,
   "linkType": null,
   "src": [
    "ninsho"
   ],
   "srcPage": "https://tabelog.com/kagoshima/A4605/A460502/46013655/dtlrvwlst/",
   "asOf": "2026年12月",
   "lat": 28.379616,
   "lng": 129.491608,
   "geoLevel": "block"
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "hours": "月〜土・祝 18:00〜翌3:00（L.O.翌2:00）／日 17:00〜24:00（L.O.23:00）",
   "holiday": null,
   "meal": {
    "dinner": "18:00〜翌3:00／17:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46009729/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46009729/"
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": "18:00〜24:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46013539/",
   "asOf": "2026年12月",
   "hoursSrc": {
    "name": "食べログ",
    "url": "https://tabelog.com/en/kagoshima/A4605/A460502/46013539/"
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": "18:00〜24:00",
   "holiday": "不定休（要電話確認）",
   "meal": {
    "dinner": "18:00〜24:00"
   },
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": "17:30〜23:00",
   "holiday": "不定休",
   "meal": {
    "dinner": "17:30〜23:00"
   },
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": "月〜土 17:00〜翌1:00",
   "holiday": "日曜日",
   "meal": {
    "dinner": "17:00〜翌1:00"
   },
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46016369/",
   "asOf": "2026年12月",
   "lat": 28.400412,
   "lng": 129.523224,
   "geoLevel": "block"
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "geoLevel": "block"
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "url": null,
   "linkType": null,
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
   "tel": null,
   "hours": null,
   "holiday": null,
   "price": null,
   "kw": null,
   "url": null,
   "linkType": null,
   "src": [
    "tabelog"
   ],
   "srcPage": "https://tabelog.com/en/kagoshima/A4605/A460502/46004902/",
   "asOf": "2026年12月",
   "lat": 28.379541,
   "lng": 129.492477,
   "geoLevel": "block"
  }
 ]
};
