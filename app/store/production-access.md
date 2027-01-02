# 製品版の申請（「製品版へのアクセスを申請」）の答えの下書き

個人のデベロッパー アカウントでは、クローズドテストで **12人以上が14日間続けて参加**したあとに、Play Console のダッシュボードから製品版を申請する。そのときに聞かれる質問への答えの下書き。

- 質問は3つのまとまりで8つ（Google のヘルプ「新しい個人デベロッパー アカウントのアプリのテスト要件」より。2027年1月に確認）。
- 選ぶ質問（1・6）は、選択肢がヘルプに載っていないので、申請の画面で近いものを選ぶ。
- 書く質問は、日本語でも英語でもよい。両方の下書きを置く。
- 【 】の所は、テストが進んでから埋める。もらった声と直したことは `closed-test.md` に記録していく。
- 一言だけの答えは通りにくいと言われる。人数・国・機種・日付・直したことを、具体的に書く。

場所：Play Console https://play.google.com/console/ →「奄美大好き」→「ダッシュボード」→「製品版へのアクセスを申請」（12人・14日を満たすと押せるようになる）

---

## 1. クローズドテストについて

### 1-1. テスターを集めるのは、どのくらい簡単でしたか（選ぶ）

「難しい」に近いものを選ぶ。身近に頼める人がいなかったので、海外のテスター交換の集まり（Reddit など）で募集した、というのがそのままの事実。

### 1-2. テスト中のテスターの使い方（使える機能を全部使ったか・本番の使い方と合っていたか・違いがあればその中身）

**日本語**

【N】人のテスターが、【国名】から、【機種やAndroidの版の幅】で参加しました。テスターは Google グループと Reddit のテスター交換の投稿で集め、参加のときに、近い順の一覧・地図・電話と道案内のボタン・言語の切り替え・お気に入り・詳しいページのシェアを試してもらうよう頼みました。7日目に、もう一度開いて気づいたことを教えてほしいと、お願いしました。

本番の使い方との違い：本番で使うのは、奄美大島にいる旅行者や、旅行の計画を立てている人です。テスターのほとんどは島の外にいるため、「今いる場所から近い順」と、観光地で押す GPS スタンプは、本番と同じ形では試せていません。そこで、これらは開発者が自分の端末で確かめています（【確かめた日と中身】）。宿・食事・観光・レンタカー・買い物・酒蔵の一覧と地図、言語の切り替えは、島の外でも本番と同じように使えるため、テスターに試してもらいました。

**English**

【N】 testers from 【countries】 took part, on 【range of devices / Android versions】. I recruited them through a Google Group and a tester-swap post on Reddit, and asked each of them to try the main features: the list sorted by distance, the map, the call and directions buttons, the language switch, favourites and sharing a detail page. On day 7 I asked them to open the app again and tell me what they noticed.

Difference from production use: the real users will be travellers on Amami Oshima or people planning a trip there. Most testers were not on the island, so "nearest to me" sorting and the GPS stamps at sights could not be tested as real users will use them. I checked those on my own device (【dates and what was checked】). The lists and maps of stays, food, sights, rental cars, shops and distilleries, and the language switch, work the same anywhere, so testers tried those.

### 1-3. テスターからの声のまとめと、声の集め方

**日本語**

声は、Google Play の非公開のフィードバック、フィードバック用のメール、Reddit の投稿へのコメント、テスターとの交換のやりとりで集め、日付・機種・中身・対応を一覧に記録しました。

主な声：
- 【声1（機種・Androidの版）→ 対応】
- 【声2 → 対応】
- 【声3 → 対応】

**English**

Feedback came through Google Play private feedback, the feedback e-mail address, comments on the Reddit post and messages with the testers I swapped with. I logged each item with the date, device, what was reported and what I did about it.

Main feedback:
- 【item 1 (device, Android version) → what I did】
- 【item 2 → what I did】
- 【item 3 → what I did】

---

## 2. アプリについて（この答えは公開されない。見つかりやすさや機能には関係しない）

### 2-1. 対象の人（できるだけ具体的に）

**日本語**

奄美大島・加計呂麻島へ旅行する人と、旅行を計画している人です。国内の旅行者に加え、20言語に対応しているので、海外からの旅行者も対象です。特に、レンタカーで島を回り、宿や食事の場所を旅行中にスマホで探す個人旅行者を想定しています。黒糖焼酎の蔵元の情報を載せているため、対象年齢は18歳以上にしています。

**English**

Travellers visiting Amami Oshima and Kakeroma Island in southern Japan, and people planning a trip there. Because the app works in 20 languages, it is for overseas visitors as well as travellers from within Japan. It is aimed especially at independent travellers who drive a rental car around the island and look for places to stay and eat on their phone during the trip. The target age is 18+ because the app includes information on shochu distilleries.

### 2-2. アプリが使う人にどう役立つか

**日本語**

奄美大島の小さな宿の多くは大手の予約サイトに載っておらず、料金も電話でしか分からないことがよくあります。このアプリは、島の宿約330軒を、大人2名・1泊・素泊まりの料金、電話と道案内のボタン、今いる場所から近い順の並びと地図でまとめています。飲食店約500店（ランチ・夜ご飯で絞り込み、営業時間つき）、観光と体験約170か所、レンタカー、スーパーとお土産の店、黒糖焼酎の蔵元も同じ画面でさがせます。初めての人にも分かるよう地区の案内を付け、20言語に対応しています。ログインは要らず、無料で使えます。

**English**

Many small inns on Amami Oshima are not listed on the big booking sites, and often the only way to learn the price is to phone them. This app brings together about 330 places to stay on the island, each with a price for two adults, one night, room only, call and directions buttons, and sorting by distance from where you are, plus a map. In the same screens you can also search about 500 places to eat (with lunch and dinner filters and opening hours), about 170 sights and activities, rental cars, supermarkets and souvenir shops, and the island's brown-sugar shochu distilleries. Area guides help first-time visitors, and the whole app works in 20 languages. It is free and needs no sign-in.

### 2-3. 最初の1年のインストール数の見込み（選ぶ）

いちばん小さい幅か、その次を選ぶ。奄美大島への旅行者向けの、地域を絞ったアプリなので。

---

## 3. 製品版の準備について

### 3-1. テストで分かったことをもとに、アプリをどう変えたか

**日本語**

- Play Console のリリース前の確認で、コードの難読化の割合が低いという注意が出たため、R8 によるコードの縮小と難読化を入れました（版の番号 111 で入れ、開く・広告・地図・言語の切り替え・シェア・電話の6つが動くことを実機で確かめ、同じ中身をクローズドテストにも出しました）。
- 【テスターの声をもとに直したこと1（版の番号）】
- 【テスターの声をもとに直したこと2（版の番号）】

**English**

- Play Console warned that too little of the code was obfuscated, so I turned on R8 code shrinking and obfuscation. I shipped it in version code 111, checked on a real device that opening the app, the ad, the map, the language switch, sharing and calling all worked, and released the same build to the closed test.
- 【change 1 based on tester feedback (version code)】
- 【change 2 based on tester feedback (version code)】

### 3-2. 製品版に出せると、どう判断したか

**日本語**

【N】人のテスターが【国の数】か国から14日間以上参加し、その間に【版の数】回、直した版をクローズドテストに出しました。新しい版を出すたびに、自分の端末で、開く・広告・地図・言語の切り替え・シェア・電話が動くことを確かめました。Play Console の Android Vitals とリリース前レポートで、クラッシュと ANR が【なし／件数】であることを確かめ、テスターから受けた問題はすべて対応済みです。宿や飲食店の情報は公開中のウェブ版と同じもので、2026年12月から公式サイトなどと照らして直してきました。データ セーフティ、コンテンツのレーティング、対象年齢の設定も済ませています。

**English**

【N】 testers from 【number】 countries used the app for more than 14 days, and during that time I released 【number】 updated builds to the closed test. After every build I checked on my own device that opening the app, the ad, the map, the language switch, sharing and calling all worked. Android Vitals and the pre-launch report in Play Console show 【no / number of】 crashes or ANRs, and every problem testers reported has been dealt with. The information on stays and restaurants is the same as on the public web version, which I have been checking against official sources since December 2026. The data safety form, content rating and target age are all completed.

---

## 申請の前に確かめること

- [ ] ダッシュボードで、12人以上が14日間続けて参加している（途中で抜けた人は、戻った日から数え直し）
- [ ] テスターの声をもとに直した版を、少なくとも1回クローズドテストに出した（`app/store/whatsnew/` の文を直してから上げる）
- [ ] Android Vitals とリリース前レポートに、クラッシュや止まる不具合が出ていない
  - 場所：Play Console https://play.google.com/console/ →「奄美大好き」→「モニタリングと改善」→「Android Vitals」、「テストとリリース」→「テスト」→「リリース前レポート」
- [ ] 上の【 】をすべて埋め、`closed-test.md` の記録と数字が合っている
- [ ] 審査は、ふつう7日以内（長くかかることもある）
