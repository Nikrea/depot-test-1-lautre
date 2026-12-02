const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2], OUT = path.join(W, 'car');
const img = n => 'file://' + path.join(W, 'best', n + '.jpg');
const BLUE = '#2337FF';
const head = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wght@700&display=block">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#000}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(1.06) saturate(1.05)}
.scrim-t{position:absolute;left:0;right:0;top:0;height:420px;background:linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,0))}
.scrim-b{position:absolute;left:0;right:0;bottom:0;height:460px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.55))}
.ctx{position:absolute;left:80px;right:80px;font:700 29px/1.42 Archivo,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#fff;text-shadow:0 0 18px rgba(0,0,0,.55)}
.ink{position:absolute;font-family:'Mr Dafoe',cursive;color:${BLUE};line-height:.88;white-space:nowrap;filter:url(#ink)}
.trip{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;background:#000}
.band{flex:1;position:relative;overflow:hidden}
.band img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.12)}
.band.warm img{filter:grayscale(1) sepia(.45) contrast(1.08)}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="w"/>
<feMorphology in="w" operator="dilate" radius="1.4" result="f"/>
<feGaussianBlur in="f" stdDeviation="4" result="h"/>
<feComponentTransfer in="h" result="hs"><feFuncA type="linear" slope="0.45"/></feComponentTransfer>
<feMerge><feMergeNode in="hs"/><feMergeNode in="f"/></feMerge></filter></svg>`;
const slides = {
  '01_accroche': `<div class="trip">
      <div class="band"><img src="${img('vfront')}" style="object-position:50% 30%"></div>
      <div class="band warm"><img src="${img('vbox')}" style="object-position:50% 38%"></div>
      <div class="band"><img src="${img('cover_src')}" style="object-position:50% 62%"></div></div>
    <div class="ink" style="left:70px;top:40px;font-size:250px;transform:rotate(-8deg)">Meller</div>
    <div class="ink" style="left:470px;top:1110px;font-size:150px;transform:rotate(-8deg)">1<sup style="font-size:.45em">re</sup> en France</div>`,
  '02_rue_des_rosiers': `<img class="bg" src="${img('vfront')}" style="object-position:50% 40%"><div class="scrim-b"></div>
    <div class="ink" style="left:70px;top:90px;font-size:170px;transform:rotate(-8deg)">rue des Rosiers</div>
    <p class="ctx" style="bottom:90px">Meller, la marque de lunettes née à Barcelone, ouvre sa toute première boutique française en plein Marais.</p>`,
  '03_verres_orange': `<img class="bg" src="${img('v2_6')}" style="object-position:50% 32%"><div class="scrim-b"></div>
    <div class="ink" style="left:60px;top:70px;font-size:190px;transform:rotate(-8deg)">verres orange</div>
    <p class="ctx" style="bottom:90px">Pour nous, créateurs, qui passons nos journées devant un écran : les verres orange filtrent une partie de la lumière bleue.</p>`,
  '04_offre': `<img class="bg" src="${img('vbox')}" style="object-position:50% 40%"><div class="scrim-t"></div>
    <p class="ctx" style="top:90px">Une paire achetée,<br>une paire offerte.</p>
    <div class="ink" style="left:500px;top:1010px;font-size:290px;transform:rotate(-9deg)">49 €</div>`,
  '05_licorne': `<img class="bg" src="${img('v4_2')}" style="object-position:50% 45%"><div class="scrim-t"></div>
    <p class="ctx" style="top:90px">Au milieu des rayons, une licorne géante. La boutique se visite autant qu’elle s’achète.</p>
    <div class="ink" style="left:40px;top:1120px;font-size:180px;transform:rotate(-7deg)">la licorne</div>`,
  '06_merci': `<img class="bg" src="${img('cover_src')}" style="object-position:50% 55%"><div class="scrim-t"></div>
    <p class="ctx" style="top:90px">Merci pour l’accueil et pour un service très pro.</p>
    <div class="ink" style="left:560px;top:1040px;font-size:200px;transform:rotate(-8deg)">merci</div><div class="ink" style="left:520px;top:1190px;font-size:170px;transform:rotate(-8deg)">Meller</div>`,
};
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [n, body] of Object.entries(slides)) {
    const hp = path.join(OUT, 'tmp.html'); fs.writeFileSync(hp, head + '<body>' + body + '</body>');
    await page.goto('file://' + hp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250);
    const n2 = await page.evaluate(() => { let c = 0; document.querySelectorAll('.ink').forEach(el => { const prev = el.style.transform; el.style.transform = 'none';
      let fs = parseFloat(getComputedStyle(el).fontSize); while ((el.getBoundingClientRect().right > 1020 || el.getBoundingClientRect().left < 40) && fs > 60) { fs -= 6; el.style.fontSize = fs + 'px'; c++; }
      el.style.transform = prev; }); return c; });
    await page.screenshot({ path: path.join(OUT, n + '.jpg'), type: 'jpeg', quality: 93 }); console.log('ok', n, n2 ? 'shrunk ' + n2 : '');
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html')); await browser.close();
})();
