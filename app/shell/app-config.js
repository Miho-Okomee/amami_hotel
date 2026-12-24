/* アプリの設定
   - testing / bannerId：今は Google が配っている「テスト用の広告」の番号（本物の広告は出ない・お金も発生しない）
   - ads：アプリに入れておく広告のオン・オフ（サイトの設定が読めないときに使う）
   - remoteConfig：サイトの持ち主が広告を止めたり出したりする設定ファイル（公開中のサイトの app/remote-config.json。"ads": true / false）。
     ここは空のままにして、組み立てのときに build-www.sh が REMOTE_CONFIG_URL から入れる */
window.AMAMI_APP = {
  testing: true,
  bannerId: 'ca-app-pub-3940256099942544/9214589741',
  ads: true,
  remoteConfig: ''
};
