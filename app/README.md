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

アプリの名前は「奄美大島ガイド」（2026年12月26日に決定。サイトと同じ名前）。
アイコンは A 案「海の青×丸文字」（2026年12月26日に決定。海の青のグラデーションに、白い丸文字の「奄美」と波）。起動画面も同じ色とロゴ。
パッケージ名は `jp.ritoguide.amami`（2026年12月26日に決定。Google Play に出したあとは変えられない）。試しの版（GitHub で組み立てる APK）だけは `jp.ritoguide.amami.test` になり、本番の版とは別のアプリとして入る。

## 広告の番号

- 本物の番号（2026年12月26日に AdMob で登録）：アプリ `ca-app-pub-9448363013118734~4956535821`、上の帯のバナー `ca-app-pub-9448363013118734/4517552121`
- 試しの版（GitHub で組み立てる APK）は、今までどおり Google のテスト用の広告を出す。自分の本物の広告を押すと不正なクリックと見なされ、AdMob のアカウントを止められるおそれがあるため
- Google Play に出す版は、`APP_RELEASE=1 bash build-www.sh` でサイトをまとめ、`./gradlew bundleRelease` で組み立てると本物の番号になる（アプリの番号は `android/app/build.gradle`、バナーの番号は `shell/app-config.js`）

## まだのこと

- Google Play に出す版（署名つき）の組み立て
- iOS 版
