# クローズドテストの記録帳

製品版の申請（`production-access.md`）の答えは、この記録をもとに書く。テスターの数・もらった声・直したことを、その日のうちに書き足していく。

## あらまし

- トラック：クローズド テスト - Alpha
- テスターの集め方：Google グループ https://groups.google.com/g/amami-daisuki-testers （誰でも参加できる。メンバーの一覧は管理者だけが見られる）
- 参加のリンク：https://play.google.com/apps/testing/jp.ritoguide.amami （ここで［テスターになる］→「Google Play でダウンロード」）
- 国：すべての国
- 2027年1月1日：グループでの参加・新しい版の公開が審査を通った
- 募集した場所：Reddit のテスター交換の集まり（r/AndroidAppTesters）
- 製品版の申請ができるのは、12人目が参加した日から14日後（その間、12人を下回らないこと）

## テスター数

Play Console https://play.google.com/console/ →「奄美大好き」→「ダッシュボード」で見た数を書く。

| 日付 | 人数 | 増えたきっかけ・メモ |
|---|---|---|
| 2027-01-02 | 2 | Reddit の募集への最初の応募 |
|  |  |  |

## もらった声と対応

| 日付 | どこから（Play の非公開フィードバック・メール・Reddit など） | 機種・Android の版 | 中身 | 対応（直した版の番号） |
|---|---|---|---|---|
| 2027-01-02 | 【どこから】 | 【機種・版】 | 英語のスマホでも、最初は日本語で開く | スマホの言語に合わせて開くようにした（20言語のどれでもないときは英語）（【版の番号】） |
| 2027-01-02 | 【どこから】 | 【機種・版】 | 英語の画面でも、住所が日本語だけ | 日本語以外の画面で、住所の下にローマ字を出すようにした（日本郵便の郵便番号データのローマ字を使用）（【版の番号】） |
| 2027-01-02 | 【どこから】 | 【機種・版】 | アプリなのに「ブラウザに保存」と出る | アプリの中では「アプリに保存」「スマホの設定」と出るようにした（20言語）（【版の番号】） |
| 2027-01-02 | 【どこから】 | 【機種・版】 | 上の広告が、アプリのボタンに見える | 広告の下に「広告」と書いた帯と余白を付けた（20言語）（【版の番号】） |

## 出した版

| 日付 | 版の番号（名前） | トラック | 中身 |
|---|---|---|---|
| 2026-12-28 | 108（1.0） | クローズド テスト | はじめての版 |
| 2026-12-31 | 111（1.0） | 内部テスト | R8 による縮小と難読化。実機で6つ（開く・広告・地図・言語・シェア・電話）を確認（2027-01-01） |
| 2027-01-01 | 【番号】（1.0） | クローズド テスト | 111 と同じ中身（難読化入り）。審査は 2027-01-01 に通過 |
| 2027-01-02 | 【番号】（1.0） | クローズド テスト | テスターの声から4つ直した版（スマホの言語で開く・住所のローマ字・「アプリに保存」・広告の印）。審査は 2027-01-02 に通過 |

## 交換で入れた相手のアプリ

交換のお約束で入れたアプリ。相手と同じく、14日間は消さずに置いておく。

| 入れた日 | アプリ名 | 相手（Reddit の名前など） | 14日目 | メモ |
|---|---|---|---|---|
|  |  |  |  |  |

## テスターさんへのお願い文

### 7日目ごろ（グループの投稿や、Reddit のコメントへの返信で）

**English**

```
Hi everyone, thank you so much for testing I Love Amami! 🙏
We're about halfway through the 14 days. If you have a minute, could you open the app again and try a couple of things?
- Switch the language (🌐 at the top)
- Open the map and tap a place
- Open a place's page and try the Share button
If anything looks wrong or confusing, please tell me – a comment here, a message, or "Send private feedback" on the app's Google Play page all work.
Please keep the app installed until the 14 days are over. Thank you!
```

**日本語**

```
テスターのみなさん、「奄美大好き」を試していただき、ありがとうございます！
14日間のちょうど半分まで来ました。お手すきのときに、もう一度開いて、次のことを試していただけるとうれしいです。
・上の🌐で言語を切り替える
・地図を開いて、場所を押してみる
・場所の詳しいページで、シェアのボタンを押してみる
おかしな所や分かりにくい所があれば、ここへの書き込みや、Google Play のアプリのページの「非公開のフィードバックを送信」で教えてください。
14日間が終わるまで、アプリは消さずに置いておいてください。よろしくお願いします！
```

### 14日間が終わったとき（お礼）

**English**

```
The 14-day test is complete – thank you all so much! Your feedback helped me fix 【what was fixed】. Once the app is approved for production, I'll share the store link here. You're welcome to uninstall it now, or keep it for your next trip to Japan 🏝️
```

**日本語**

```
14日間のテストが終わりました。ご協力、本当にありがとうございました！いただいた声で【直したこと】を直せました。製品版が出せたら、ここでお知らせします。アプリは消していただいて大丈夫です。奄美の旅の計画に使っていただけたら、もっとうれしいです🏝️
```

## 気をつけること

- 「広告を押して」とは頼まない（AdMob の決まり）。
- お金を払ってテスターを集めたり、実在しない人を入れたりしない。
- 申請の前に、テスターの声をもとに直した版を、少なくとも1回クローズドテストに出す。
