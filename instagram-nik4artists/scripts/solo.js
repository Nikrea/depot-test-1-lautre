const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2]; const C = '#F3EEE3';
const f = n => 'file://' + path.join(W, n);
const head = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wght@800&display=block">
<style>*{margin:0}body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#111}
.full{position:absolute;inset:0;width:1080px;height:1350px}
.ink{position:absolute;font-family:'Mr Dafoe',cursive;color:${C};-webkit-text-stroke:7px ${C};paint-order:stroke fill;line-height:.85;white-space:nowrap;filter:drop-shadow(0 4px 10px rgba(0,0,0,.45)) url(#ink)}
.grain{position:absolute;inset:0;opacity:.14;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.caps{position:absolute;font:800 18px/1 Archivo,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#fff;opacity:.9;text-shadow:0 0 10px rgba(0,0,0,.4)}
.paint{position:absolute;font-family:'Mr Dafoe',cursive;line-height:.85;white-space:nowrap;transform:rotate(-7deg);color:#E9ECF7;-webkit-text-stroke:6px #E9ECF7;paint-order:stroke fill;opacity:.93;filter:url(#paint) drop-shadow(0 3px 6px rgba(0,0,30,.35))}
.clear{position:absolute;font-family:'Mr Dafoe',cursive;line-height:.85;white-space:nowrap;transform:rotate(-7deg);color:#FFFFFF;-webkit-text-stroke:6px #FFFFFF;paint-order:stroke fill;opacity:.72;mix-blend-mode:screen;filter:url(#ink)}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="ink" x="-10%" y="-20%" width="120%" height="140%">
<feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="paint" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="3" result="g"/>
<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.45" result="gm"/>
<feComposite in="d" in2="gm" operator="in"/></filter></svg>`;
const variants = {
  'pgw_cover_transparent': `<img class="full" src="${f('B_bg_blue.jpg')}">
    <div class="full" style="background:radial-gradient(ellipse 42% 30% at 78% 46%, rgba(0,0,30,.35), transparent 75%)"></div>
    <div class="clear" style="left:612px;top:378px;font-size:212px">9 ans</div>
    <div class="clear" style="left:694px;top:562px;font-size:198px">plus</div>
    <div class="clear" style="left:712px;top:730px;font-size:198px">tard</div>
    <img class="full" src="${f('B_fg.png')}" style="filter:drop-shadow(0 0 14px rgba(20,40,255,.25))"><div class="grain" style="opacity:.17"></div>
    <div class="caps" style="right:56px;top:40px">N°01</div>`,
  'pgw_cover_unifie': `<img class="full" src="${f('U_bg.jpg')}">
    <div class="full" style="background:radial-gradient(ellipse 42% 30% at 78% 46%, rgba(0,0,20,.30), transparent 75%)"></div>
    <div class="paint" style="left:612px;top:378px;font-size:212px">9 ans</div>
    <div class="paint" style="left:694px;top:562px;font-size:198px">plus</div>
    <div class="paint" style="left:712px;top:730px;font-size:198px">tard</div>
    <img class="full" src="${f('U_fg.png')}"><div class="grain" style="opacity:.17"></div>
    <div class="caps" style="right:56px;top:40px">N°01</div>`,
  // B: like the reference, the words sit on the background and the head comes in front
  'pgw_cover_solo_B': `<img class="full" src="${f('B_bg_blue.jpg')}">
    <div class="full" style="background:radial-gradient(ellipse 42% 30% at 78% 46%, rgba(0,0,10,.45), transparent 75%)"></div>
    <div class="ink" style="left:612px;top:378px;font-size:212px;transform:rotate(-7deg)">9 ans</div>
    <div class="ink" style="left:694px;top:562px;font-size:198px;transform:rotate(-7deg)">plus</div>
    <div class="ink" style="left:712px;top:730px;font-size:198px;transform:rotate(-7deg)">tard</div>
    <img class="full" src="${f('B_fg.png')}" style="filter:drop-shadow(0 0 18px rgba(0,8,60,.35))"><div class="grain" style="opacity:.2"></div>
    <div class="caps" style="right:56px;top:40px">N°01</div>`,
  // A: words in the ceiling above the banner, nothing hidden
  'pgw_cover_solo_A': `<img class="full" src="${f('A_bg.jpg')}">
    <div class="ink" style="left:70px;top:40px;font-size:230px;transform:rotate(-6deg)">9 ans</div>
    <div class="ink" style="left:360px;top:200px;font-size:210px;transform:rotate(-6deg)">plus tard</div>
    <div class="grain"></div>`,
};
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [n, body] of Object.entries(variants)) {
    const hp = path.join(W, 'tmp_s.html'); fs.writeFileSync(hp, head + '<body>' + body + '</body>');
    await page.goto('file://' + hp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(W, n + '.jpg'), type: 'jpeg', quality: 94 }); console.log('ok', n);
  }
  fs.unlinkSync(path.join(W, 'tmp_s.html')); await browser.close();
})();
