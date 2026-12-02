const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2], OUT = path.join(W, 'reel');
const BLUE = '#2337FF';
const head = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wght@700&display=block">
<style>*{margin:0;box-sizing:border-box}html,body{background:transparent}
body{width:1080px;height:1920px;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(1.06) saturate(1.05)}
.micro{position:absolute;left:70px;right:70px;font:700 26px/1.35 Archivo,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#fff;text-align:center;text-shadow:0 0 14px rgba(0,0,0,.45)}
.ink{position:absolute;left:0;right:0;text-align:center;font-family:'Mr Dafoe',cursive;color:${BLUE};line-height:.9;white-space:nowrap;filter:url(#ink)}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="w"/>
<feMorphology in="w" operator="dilate" radius="1.4" result="f"/>
<feGaussianBlur in="f" stdDeviation="4" result="h"/>
<feComponentTransfer in="h" result="hs"><feFuncA type="linear" slope="0.45"/></feComponentTransfer>
<feMerge><feMergeNode in="hs"/><feMergeNode in="f"/></feMerge></filter></svg>`;
const layers = {
  'calque_1_samedi.png': `<p class="micro" style="top:330px">Il y a une licorne<br>dans une boutique du Marais</p>
    <div class="ink" style="top:640px;font-size:330px;transform:rotate(-8deg)">samedi</div>`,
  'calque_5_la_voila.png': `<div class="ink" style="top:1190px;font-size:290px;transform:rotate(-7deg)">la voilà</div>`,
  'calque_6_nik.png': `<p class="micro" style="top:330px">Arrête de créer pour les autres<br>crée pour toi</p>
    <div class="ink" style="top:1330px;font-size:280px;transform:rotate(-6deg);left:420px;right:0">Nik</div>`,
};
const cover = `<img class="bg" src="file://${path.join(W,'best','cover_src.jpg')}" style="object-position:50% 50%">
  <p class="micro" style="top:330px">19 rue des Rosiers · Le Marais</p>
  <div class="ink" style="top:1220px;font-size:300px;transform:rotate(-8deg);left:40px;right:0">Meller</div><div class="ink" style="top:1440px;font-size:200px;transform:rotate(-8deg);left:330px;right:0">Paris</div>`;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const shot = async (body, file, transparent) => {
    const hp = path.join(OUT, file + '.html');
    fs.writeFileSync(hp, head + '<body>' + body + '</body>');
    await page.goto('file://' + hp, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, file), omitBackground: transparent, type: transparent ? 'png' : 'jpeg', ...(transparent ? {} : { quality: 92 }) });
    fs.unlinkSync(hp); console.log('ok', file);
  };
  
  await shot(cover, 'couverture_meller_paris.jpg', false);
  await browser.close();
})();
