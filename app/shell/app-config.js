/* アプリの設定
   - testing：true のあいだは Google が配っている「テスト用の広告」を出す（本物の広告は出ない・お金も発生しない）。
     試しの版（GitHub で組み立てる APK）は true のまま。Google Play に出す版は、build-www.sh を APP_RELEASE=1 で動かすと false になる
     （自分の本物の広告を押すと不正なクリックと見なされ、AdMob のアカウントを止められるおそれがあるため、試しの版では本物を出さない）
   - testBannerId：テスト用の広告の番号（Google が配っているもの）
   - bannerId：本物の広告の番号（AdMob の「上の帯」のバナー。2026年12月26日に作成）
   - ads：アプリに入れておく広告のオン・オフ（サイトの設定が読めないときに使う）
   - remoteConfig：サイトの持ち主が広告を止めたり出したりする設定ファイル（公開中のサイトの app/remote-config.json。"ads": true / false）。
     ここは空のままにして、組み立てのときに build-www.sh が REMOTE_CONFIG_URL から入れる
   - siteUrl：公開中のサイトのいちばん上のアドレス（［シェア］で友だちに送るリンクに使う）。
     ここも空のままにして、組み立てのときに build-www.sh が SITE_URL から入れる */
window.AMAMI_APP = {
  testing: true,
  testBannerId: 'ca-app-pub-3940256099942544/9214589741',
  bannerId: 'ca-app-pub-9448363013118734/4517552121',
  ads: true,
  remoteConfig: '',
  siteUrl: ''
};
