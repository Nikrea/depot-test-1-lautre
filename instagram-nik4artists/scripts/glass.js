const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2]; const f = n => 'file://' + path.join(W, n);
const words = [{t:'9 ans',x:640,y:560,s:212},{t:'plus',x:722,y:735,s:198},{t:'tard',x:740,y:900,s:198}];
const T = (cls) => words.map(w => `<text x="${w.x}" y="${w.y}" font-size="${w.s}" transform="rotate(-7 ${w.x} ${w.y})" class="${cls}">${w.t}</text>`).join('');
const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wght@800&display=block">
<style>*{margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative}
.full{position:absolute;inset:0;width:1080px;height:1350px}
svg{position:absolute;inset:0}
text{font-family:'Mr Dafoe',cursive}
.m{fill:#fff;stroke:#fff;stroke-width:6;stroke-linejoin:round}
.edge{fill:none;stroke:#fff;stroke-width:2.2;stroke-opacity:.75}
.grain{position:absolute;inset:0;opacity:.17;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.caps{position:absolute;right:56px;top:40px;font:800 18px/1 Archivo,sans-serif;letter-spacing:.3em;color:#fff;opacity:.9}
</style><body>
<img class="full" src="${f('B_bg_blue.jpg')}">
<svg viewBox="0 0 1080 1350" width="1080" height="1350"><defs>
 <mask id="tm" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350">${T('m')}</mask>
 <filter id="sh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000a40" flood-opacity=".35"/></filter></defs>
 <g filter="url(#sh)"><image href="${f('bg_glass.jpg')}" x="0" y="0" width="1080" height="1350" mask="url(#tm)"/></g>
 <g>${T('edge')}</g>
</svg>
<img class="full" src="${f('B_fg.png')}"><div class="grain"></div><div class="caps">N°01</div></body>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1080,height:1350}});
 const hp = path.join(W,'tmp_g.html'); fs.writeFileSync(hp, html);
 await p.goto('file://'+hp,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
 await p.screenshot({path:path.join(W,'pgw_couverture_9ans_verre.jpg'),type:'jpeg',quality:94}); fs.unlinkSync(hp); await b.close(); console.log('ok'); })();
