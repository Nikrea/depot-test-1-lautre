const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2]; const B = '#2337FF', C = '#F3EEE3';
const f = n => 'file://' + path.join(W, n);
const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wdth,wght@62..125,500..900&display=block">
<style>*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:${B}}
.grain{position:absolute;inset:0;opacity:.22;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.giant{position:absolute;left:0;right:0;top:235px;text-align:center;font-family:Archivo,sans-serif;font-weight:900;font-stretch:62%;font-size:430px;line-height:.8;letter-spacing:-.01em;color:${C};text-transform:uppercase}
.me{position:absolute;left:-150px;top:-60px;width:929px}
.kid{position:absolute;left:640px;top:560px;width:420px;transform:rotate(6deg)}
.caps{position:absolute;font:800 19px/1 Archivo,sans-serif;font-stretch:100%;letter-spacing:.28em;text-transform:uppercase;color:${C}}
.ink{position:absolute;font-family:'Mr Dafoe',cursive;color:${C};line-height:.85;white-space:nowrap;filter:url(#ink)}
svg.d{position:absolute;inset:0;width:1080px;height:1350px;overflow:visible}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="w"/>
<feMorphology in="w" operator="dilate" radius="1.2" result="f"/>
<feGaussianBlur in="f" stdDeviation="3" result="h"/>
<feComponentTransfer in="h" result="hs"><feFuncA type="linear" slope="0.4"/></feComponentTransfer>
<feMerge><feMergeNode in="hs"/><feMergeNode in="f"/></feMerge></filter></svg>
<body>
  <div class="grain"></div>
  <div class="caps" style="left:64px;top:58px">Paris Games Week</div>
  <div class="caps" style="right:64px;top:58px">N°01</div>
  <div class="ink" style="left:70px;top:112px;font-size:112px;transform:rotate(-6deg)">cette fois,</div>
  <div class="giant">invité</div>
  <img class="me" src="${f('2026_sticker.png')}">
  <img class="kid" src="${f('2017_sticker.png')}">
  <div class="ink" style="left:770px;top:610px;font-size:92px;transform:rotate(-8deg)">2017</div>
  <svg class="d"><g filter="url(#ink)"><path d="M 720 790 C 660 760, 590 735, 520 728 M 548 704 L 516 728 L 550 752" fill="none" stroke="${C}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></svg>
  
  
</body>`;
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  const hp = path.join(W, 'tmp.html'); fs.writeFileSync(hp, html);
  await page.goto('file://' + hp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(W, 'pgw_cover_C.jpg'), type: 'jpeg', quality: 93 }); console.log('ok');
  fs.unlinkSync(hp); await browser.close();
})();
