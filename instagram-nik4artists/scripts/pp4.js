const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2]; const B = '#2337FF';
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const S = (d, w) => `<path d="${d}" fill="none" stroke="${B}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const spiky = (x, y, r, n = 5, inner = .3, rot = 0) => { const pts = [];
  for (let i = 0; i < n * 2; i++) { const rr = i % 2 ? r * inner * (0.85 + rnd() * .3) : r * (0.8 + rnd() * .35);
    const a = rot * Math.PI / 180 - Math.PI / 2 + i * Math.PI / n; pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }
  return `<path d="M ${pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L ')} Z" fill="${B}"/>`; };
// Crown sitting on the cap, tilted with the head
const crown = `<g transform="rotate(-17 430 130)">` + S("M 300 205 L 330 95 L 380 175 L 430 65 L 482 172 L 532 92 L 562 207 C 480 232, 380 232, 300 205 Z", 17)
  + `<circle cx="330" cy="86" r="12" fill="${B}"/><circle cx="430" cy="54" r="13" fill="${B}"/><circle cx="532" cy="83" r="12" fill="${B}"/></g>`;
const stars = spiky(880, 175, 66, 5, .3, 8) + spiky(1000, 335, 30, 4, .25, 20) + spiky(765, 95, 26, 4, .26, -8)
            + spiky(150, 230, 40, 5, .32, -10) + spiky(160, 820, 76, 5, .3, -6) + spiky(300, 965, 32, 4, .26, 12);
const html = `<!doctype html><meta charset="utf-8"><style>*{margin:0}body{width:1080px;height:1080px;position:relative;overflow:hidden}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}svg{position:absolute;inset:0;width:1080px;height:1080px;overflow:visible}</style>
<svg width="0" height="0"><defs><filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4" result="wob"/>
<feDisplacementMap in="SourceGraphic" in2="wob" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="g"/>
<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -0.42" result="mask"/>
<feComposite in="d" in2="mask" operator="in"/></filter></defs></svg>
<body><img src="file://${path.join(W,'src.jpg')}"><svg><g filter="url(#crayon)">${crown}${stars}</g></svg></body>`;
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
  const hp = path.join(W, 'tmp.html'); fs.writeFileSync(hp, html);
  await page.goto('file://' + hp, { waitUntil: 'networkidle' }); await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(W, 'pp_H_photo_couronne_etoiles.jpg'), type: 'jpeg', quality: 95 }); console.log('ok');
  fs.unlinkSync(hp); await browser.close();
})();
