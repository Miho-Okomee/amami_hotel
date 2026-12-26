# Google Play に出すときの素材

| ファイル | 使う場所 |
|---|---|
| `listing-ja.md` | 「ストアの掲載情報」のアプリ名・簡単な説明・詳しい説明（日本語の下書き） |
| `icon-512.png` | Play Console の「ストアの掲載情報」→「アプリのアイコン」（512×512・32 ビット PNG。角の丸めは Google Play がする） |

## app-ads.txt に書く1行

```
google.com, pub-9448363013118734, DIRECT, f08c47fec0942fa0
```

ストアに載せる「ウェブサイト」のいちばん上の場所（例：`https://〇〇/app-ads.txt`）に置く。置き場所はまだ決まっていない。

## アイコン

アイコンは A 案「海の青×丸文字」（2026年12月26日に決定）。作り直すときは `app/icon/make-icons.js` を動かす（書体は Zen Maru Gothic。SIL Open Font License で、無料で商用にも使える）。
