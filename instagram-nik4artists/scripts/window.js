const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2]; const B = '#2337FF', C = '#F3EEE3';
const cfg = JSON.parse(process.argv[3]);
const photo = 'file://' + path.join(W, cfg.img);
const lines = cfg.lines.map(l => `<text x="${l.x}" y="${l.y}" font-size="${l.s}" transform="rotate(${l.r||-8} ${l.x} ${l.y})">${l.t}</text>`).join('');
const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wght@800&display=block">
<style>*{margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;background:${B}}
.mottle{position:absolute;inset:0;background:radial-gradient(ellipse 60% 40% at 20% 15%, rgba(255,255,255,.10), transparent 70%),radial-gradient(ellipse 50% 45% at 85% 80%, rgba(0,0,40,.22), transparent 70%),radial-gradient(ellipse 40% 30% at 70% 30%, rgba(0,0,60,.12), transparent 70%)}
.grain{position:absolute;inset:0;opacity:.35;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.specks{position:absolute;inset:0;opacity:.5;mix-blend-mode:screen;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1080' height='1350'%3E%3Cfilter id='s'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.6' numOctaves='2' seed='9'/%3E%3CfeColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 9 -7.6'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23s)'/%3E%3C/svg%3E");-webkit-mask:radial-gradient(ellipse 45% 35% at 88% 12%,#000,transparent 70%)}
svg.main{position:absolute;inset:0;width:1080px;height:1350px}
.caps{position:absolute;font:800 18px/1 Archivo,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:${C};opacity:.92}
</style>
<body><div class="mottle"></div><div class="grain"></div><div class="specks"></div>
<svg class="main" viewBox="0 0 1080 1350"><defs>
  <filter id="brush" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
  <mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350"><g filter="url(#brush)" fill="#fff" stroke="#fff" stroke-width="${cfg.stroke}" stroke-linejoin="round" font-family="Mr Dafoe">${lines}</g></mask>
  <filter id="depth" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#000628" flood-opacity=".45"/></filter></defs>
  <g filter="url(#depth)"><image href="${photo}" x="${cfg.x}" y="${cfg.y}" width="${cfg.w}" height="${cfg.h}" preserveAspectRatio="none" mask="url(#m)" style="filter:contrast(1.05) saturate(1.05)"/></g>
</svg>
${(cfg.solid||[]).map(l=>`<div style="position:absolute;left:${l.x}px;top:${l.y}px;font-family:'Mr Dafoe',cursive;font-size:${l.s}px;line-height:.85;color:${C};transform:rotate(${l.r||-8}deg);white-space:nowrap;filter:drop-shadow(0 6px 8px rgba(0,6,40,.35))">${l.t}</div>`).join("")}
<div class="caps" style="left:70px;bottom:64px">Paris Games Week · 2026</div>
<div class="caps" style="right:70px;bottom:64px">N°01</div></body>`;
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  const hp = path.join(W, 'tmp_w.html'); fs.writeFileSync(hp, html);
  await page.goto('file://' + hp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(W, cfg.out), type: 'jpeg', quality: 93 }); console.log('ok', cfg.out);
  fs.unlinkSync(hp); await browser.close();
})();
