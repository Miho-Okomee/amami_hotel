# アプリ版（Android・のちに iOS）

サイトのページ（このリポジトリのいちばん上の階）を、そのままアプリの中に入れて動かす仕組みです。
サイトを直して main に入れれば、次に組み立てたアプリにもそのまま入ります。

## 中身

| ファイル | 役目 |
|---|---|
| `build-www.sh` | サイトのページを `www/` にまとめ、地図の部品（Leaflet）をアプリに入れ、アプリのときだけ使う部品（`shell/`）を各ページに足す |
| `shell/app-shell.js` | 広告の帯を画面のいちばん上に出し、その高さの分だけ画面を下げる。広告の同意が要る国の人には 🌐 のメニューに「広告の設定」を足す |
| `shell/app-shell.css` | 広告の帯の分だけ、上の帯や開く画面をずらす |
| `shell/app-config.js` | 広告の番号（今は Google のテスト用）など |
| `remote-config.json` | 広告のオン・オフ（下を見てください） |
| `android/` | Android アプリの作り（Capacitor が作ったもの） |
| `icon/make-icons.js` | アプリのアイコン・起動画面・Google Play 用のアイコンの画像を作る |
| `store/` | Google Play に出すときの素材（アイコンなど） |

## 広告を止める・出す

`app/remote-config.json` の `"ads"` を `false` にして main に入れると、次にアプリを開いた人から広告が出なくなります。`true` に戻すと出ます。アプリの更新はいりません。
この設定が読めないとき（電波がないなど）は、アプリに入れてある設定（`shell/app-config.js` の `ads`、ふだんは `true`）に従います。

## 試しのアプリを作る

main に入れると GitHub の Actions で自動で組み立てます（`.github/workflows/android-test.yml`）。
Actions の画面で「Android test app」の実行を開き、いちばん下の Artifacts からダウンロードします。この版に出るのはテスト用の広告だけです。

アプリの名前は「奄美大好き」（2026年12月26日に「奄美大島ガイド」から変更。サイトの上の帯の題字も同じ）。日本語以外のスマホでは、その言語に訳した名前がホーム画面に出る（英語は I Love Amami など。`android/app/src/main/res/values-*/strings.xml`。サイトの各言語の題字と同じ訳）。Google Play に出すタイトルは、検索されやすい言葉を足した長い形（`store/listing-ja.md`）。
アイコンは A 案「海の青×丸文字」（2026年12月26日に決定。海の青のグラデーションに、白い丸文字の「奄美」と波）。起動画面も同じ色とロゴ。
パッケージ名は `jp.ritoguide.amami`（2026年12月26日に決定。Google Play に出したあとは変えられない）。試しの版（GitHub で組み立てる APK）だけは `jp.ritoguide.amami.test` になり、本番の版とは別のアプリとして入る。

## 友だちにシェア

- 詳しいページの［シェア］ボタンは、アプリの中ではアプリの共有の部品（`@capacitor/share`）で LINE・メールなどの共有の画面を開く
- 送るリンクは公開中のサイトの同じページ。サイトのアドレスは組み立てのときに `SITE_URL` から `shell/app-config.js` の `siteUrl` に入る（GitHub の Actions が自動で渡す）

## 広告の番号

- 本物の番号（2026年12月26日に AdMob で登録）：アプリ `ca-app-pub-9448363013118734~4956535821`、上の帯のバナー `ca-app-pub-9448363013118734/4517552121`
- 試しの版（GitHub で組み立てる APK）は、今までどおり Google のテスト用の広告を出す。自分の本物の広告を押すと不正なクリックと見なされ、AdMob のアカウントを止められるおそれがあるため
- Google Play に出す版は、`APP_RELEASE=1 bash build-www.sh` でサイトをまとめ、`./gradlew bundleRelease` で組み立てると本物の番号になる（アプリの番号は `android/app/build.gradle`、バナーの番号は `shell/app-config.js`）

## Google Play に出す版を作る

`.github/workflows/android-release.yml` で組み立てる。Actions の画面で「Android release (Google Play)」を選び、［Run workflow］を押す（版の名前、例 `1.0` を入れる）。終わったら、実行の画面のいちばん下の Artifacts（`amami-guide-release-aab`）から `.aab` をダウンロードし、Play Console に上げる。

- 本物の広告の番号を使い、署名つきで組み立てる
- 署名の鍵（アップロード鍵）は、GitHub の Settings → Secrets and variables → Actions に置く2つ（`AMAMI_KEYSTORE_BASE64`・`AMAMI_KEYSTORE_PASSWORD`）。鍵のファイルとパスワードはリポジトリには入れない（2026年12月26日に作成。控えは持ち主が自分で保管）
- 2つがまだ登録されていないときは署名なしで組み立てる（組み立ての確かめ用で、Google Play には出せない）
- 鍵の名前（別名）は、組み立ての前に鍵のファイルから読み取る（決め打ちにしない）。鍵が開けないとき（パスワード違い・base64 が切れている）は、実行の結果のページのいちばん上に、日本語で理由を出して止まる
- 版の番号（versionCode）は、このワークフローを動かした回数に 100 を足した数。動かすたびに増える
- Google Play では「Play アプリ署名」を使う（Google がストア用の鍵を持ち、こちらの鍵は上げるときにだけ使う）。アップロード鍵をなくしたときは、Play Console から作り直しを頼める
- 出す版は R8 で Java の部品を縮め、名前を短くする（難読化）。2026年12月、Play Console の「DEX コードの最適化」で難読化の割合が 7%（25% 未満）と注意が出たため（直す期限は2027年2月）。広告・共有のプラグインは名前ごと残す（`app/android/app/proguard-rules.pro`）。入れたあとは、内部テストの版で、広告・シェア・地図・言語の切り替えが動くかを確かめる（2027年1月1日、版の番号 111 をスマホに入れ、開く・広告・地図・言語・シェア・電話の6つが動くことを確かめた）
- Play Console の「エッジ ツー エッジで非推奨の API またはパラメータを使用しています」は、画面の端まで使うための部品（androidx の `EdgeToEdge`、最新の 1.13.0）や広告の部品の中にある、古い Android 向けの呼び出しで出る。アプリのコードでは使っていない。期限はなく、部品が新しくなったら見直す

### Play に自動で上げる（API）

［Run workflow］の「上げる先」で `internal`（内部テスト）か `alpha`（クローズドテスト）を選ぶと、組み立てたあと `app/play-upload.py` が Google Play Developer API で `.aab` を上げ、そのトラックに新しいリリースを入れる。`none` を選ぶとファイルを作るだけ。製品版にはこの仕組みでは上げない（製品版は Play Console で人が出す）。

- 使うのは Google Cloud の「サービス アカウント」の鍵（JSON）。GitHub の Secrets の `PLAY_SERVICE_ACCOUNT_JSON` に、ファイルの中身をまるごと入れる。鍵のファイルはリポジトリにもチャットにも入れない
- サービス アカウントは、Play Console の「ユーザーと権限」に招待し、このアプリだけに「アプリ情報の閲覧（読み取り専用）」と「テスト版トラックとしてのアプリのリリース」の2つの権限を付ける（製品版の権限は付けない）
- 2026年12月30日に設定（Google Cloud のプロジェクト `amami-play-upload`・サービス アカウント `play-upload`）。内部テストに上げられることを確かめた。鍵のファイルの控えは持ち主が自分で保管
- リリースノートは `app/store/whatsnew/ja-JP.txt` など（ファイルの名前が言語。1つ500文字まで）。版を出す前に書きかえる
- リリース名は「版の名前」（例 `1.0`）。リリースは「公開」（completed）で入る。ほかの変更が審査待ちで自動で審査に回せないときは、確定だけして、実行の結果のページに「Play Console から審査に送る」と出す
- main に入れたときの確かめの実行では、Play には上げない

## まだのこと

- iOS 版
