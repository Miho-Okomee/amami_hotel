#!/bin/bash
# サイト（このリポジトリのいちばん上の階）のファイルを、アプリの中身（www）にまとめる
#  - 表示に使うファイルだけを写す（README・docs・古い入口は入れない）
#  - 地図の部品（Leaflet）はネットから読まずにアプリに入れる
#  - アプリのときだけ使う設定・広告の部品（shell/）を各ページに足す
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
SITE=${SITE:-$HERE/..}
OUT=$HERE/www
LEAF=${LEAF:-$HERE/node_modules/leaflet/dist}
rm -rf "$OUT"; mkdir -p "$OUT/assets/vendor/leaflet"
cp "$SITE"/{index,eat,kanko,sake,car,shop,fav,ikimono,quiz,about}.html "$OUT/"
cp -r "$SITE/assets/." "$OUT/assets/"
cp "$LEAF/leaflet.js" "$LEAF/leaflet.css" "$OUT/assets/vendor/leaflet/"
cp -r "$LEAF/images" "$OUT/assets/vendor/leaflet/"
cp "$HERE"/shell/app-shell.css "$HERE"/shell/app-shell.js "$HERE"/shell/app-config.js "$OUT/assets/"
# 広告のオン・オフの設定ファイルの場所（公開中のサイトの app/remote-config.json）。組み立てのときに渡す
if [ -n "${REMOTE_CONFIG_URL:-}" ]; then
  sed -i "s#remoteConfig: ''#remoteConfig: '${REMOTE_CONFIG_URL}'#" "$OUT/assets/app-config.js"
  grep -q "remoteConfig: 'https://" "$OUT/assets/app-config.js" || { echo "remoteConfig を入れられなかった" >&2; exit 1; }
fi
# ［シェア］で送るリンクの元になる、公開中のサイトのアドレス。組み立てのときに渡す
if [ -n "${SITE_URL:-}" ]; then
  sed -i "s#siteUrl: ''#siteUrl: '${SITE_URL}'#" "$OUT/assets/app-config.js"
  grep -q "siteUrl: 'https://" "$OUT/assets/app-config.js" || { echo "siteUrl を入れられなかった" >&2; exit 1; }
fi
# Google Play に出す版は APP_RELEASE=1 で組み立てる：本物の広告の番号を使う（試しの版はテスト用の広告のまま）
if [ "${APP_RELEASE:-}" = 1 ]; then
  sed -i "s#testing: true,#testing: false,#" "$OUT/assets/app-config.js"
  grep -q "testing: false," "$OUT/assets/app-config.js" || { echo "本物の広告に切り替えられなかった" >&2; exit 1; }
fi
for f in "$OUT"/*.html; do
  sed -i -E \
    -e 's#<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"[^>]*>#<link rel="stylesheet" href="assets/vendor/leaflet/leaflet.css">#' \
    -e 's#<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"[^>]*></script>#<script src="assets/vendor/leaflet/leaflet.js"></script>#' \
    -e 's#</head>#<link rel="stylesheet" href="assets/app-shell.css">\n</head>#' \
    -e 's#</body>#<script src="assets/app-config.js"></script>\n<script src="assets/app-shell.js"></script>\n</body>#' "$f"
done
if grep -l "unpkg.com" "$OUT"/*.html; then echo "unpkg が残っている" >&2; exit 1; fi
echo "www: $(du -sh "$OUT" | cut -f1)"
