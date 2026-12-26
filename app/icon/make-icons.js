// アプリのアイコン（A案「海の青×丸文字」）とスプラッシュ画面の画像を作る
// 使い方：node make-icons.js <Zen Maru Gothic の 900.css のパス>
//   書体は Zen Maru Gothic（SIL Open Font License。無料で商用にも使える）。
//   例：一時フォルダで npm i @fontsource/zen-maru-gothic をして、
//       node make-icons.js /一時フォルダ/node_modules/@fontsource/zen-maru-gothic/900.css
//   Playwright（Chromium）が要る。できた画像は android/ の res と store/ に書き込む
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const css = process.argv[2];
if (!css || !fs.existsSync(css)) { console.error('Zen Maru Gothic の 900.css のパスを渡してください'); process.exit(1); }
const RES = path.join(__dirname, '../android/app/src/main/res');
const STORE = path.join(__dirname, '../store');

// 512×512 の枠で描いた「奄美」と波（white=true なら波も白）
const logo = (white) => `
  <text x="256" y="276" text-anchor="middle" font-family="'Zen Maru Gothic'" font-weight="900" font-size="148" fill="#fff" letter-spacing="4">奄美</text>
  <path d="M150 336 q26 -22 52 0 t52 0 t52 0 t52 0" fill="none" stroke="${white ? '#fff' : '#a3d4e6'}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
const grad = `<defs><linearGradient id="g" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#2f97b0"/><stop offset="1" stop-color="#16506e"/></linearGradient></defs>`;

// w×h の画像。bg：背景のグラデーション、logoScale：ロゴの大きさ（短い辺に対する割合。0 ならロゴなし）、shape：square / rounded / circle
function svg(w, h, { bg = true, logoScale = 1, white = false, shape = 'square' } = {}) {
  const s = Math.min(w, h) * logoScale / 512;
  const tx = (w - 512 * s) / 2, ty = (h - 512 * s) / 2;
  const clip = shape === 'circle' ? `<clipPath id="c"><circle cx="${w / 2}" cy="${h / 2}" r="${Math.min(w, h) / 2}"/></clipPath>`
    : shape === 'rounded' ? `<clipPath id="c"><rect width="${w}" height="${h}" rx="${w * 0.18}"/></clipPath>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${grad}<defs>${clip}</defs>
    <g ${clip ? 'clip-path="url(#c)"' : ''}>${bg ? `<rect width="${w}" height="${h}" fill="url(#g)"/>` : ''}
    ${logoScale ? `<g transform="translate(${tx} ${ty}) scale(${s})">${logo(white)}</g>` : ''}</g></svg>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  const tmp = path.join(require('os').tmpdir(), 'amami-icon-' + process.pid + '.html');
  async function draw(file, w, h, opt) {
    await p.setViewportSize({ width: w, height: h });
    fs.writeFileSync(tmp, `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${path.resolve(css)}"><style>html,body{margin:0;background:transparent}svg{display:block}</style></head><body>${svg(w, h, opt)}</body></html>`);
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.load('900 100px "Zen Maru Gothic"', '奄美'));
    await p.evaluate(() => document.fonts.ready);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await p.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  }
  // Google Play に出すアイコン（512×512。角の丸めは Google Play がする）
  await draw(path.join(STORE, 'icon-512.png'), 512, 512, {});
  // Google Play は 32 ビット（透明度つき）の PNG を求めるので、RGBA で保存し直す
  require('child_process').execSync(`python3 -c "from PIL import Image;Image.open('${path.join(STORE, 'icon-512.png')}').convert('RGBA').save('${path.join(STORE, 'icon-512.png')}')"`);
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [d, k] of Object.entries(dens)) {
    const a = Math.round(108 * k), l = Math.round(48 * k);
    // 形の変わるアイコン（Android 8 以降）：背景・前景・テーマ用の白（見える範囲は真ん中の 72/108）
    await draw(`${RES}/mipmap-${d}/ic_launcher_background.png`, a, a, { logoScale: 0 });
    await draw(`${RES}/mipmap-${d}/ic_launcher_foreground.png`, a, a, { bg: false, logoScale: 72 / 108 });
    await draw(`${RES}/mipmap-${d}/ic_launcher_monochrome.png`, a, a, { bg: false, logoScale: 72 / 108, white: true });
    // 古い形のアイコン（角丸・丸）
    await draw(`${RES}/mipmap-${d}/ic_launcher.png`, l, l, { shape: 'rounded' });
    await draw(`${RES}/mipmap-${d}/ic_launcher_round.png`, l, l, { shape: 'circle' });
  }
  // スプラッシュ画面（起動したときの画面）：今ある splash.png と同じ大きさで作り直す
  const { execSync } = require('child_process');
  for (const dir of fs.readdirSync(RES).filter(n => /^drawable/.test(n) && fs.existsSync(`${RES}/${n}/splash.png`))) {
    const f = `${RES}/${dir}/splash.png`;
    const [w, h] = execSync(`python3 -c "from PIL import Image;print(*Image.open('${f}').size)"`).toString().trim().split(' ').map(Number);
    await draw(f, w, h, { logoScale: 0.42 });
  }
  await b.close();
  fs.unlinkSync(tmp);
  console.log('done');
})();
