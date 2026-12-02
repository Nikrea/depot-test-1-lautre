const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2]; const B = '#2337FF', C = '#F3EEE3', K = '#111';
const f = n => 'file://' + path.join(W, n);
const head = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wdth,wght@62..125,500..900&display=block">
<style>*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:Archivo,sans-serif}
.full{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.2;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.cond{font-weight:900;font-stretch:62%;text-transform:uppercase;line-height:.78;letter-spacing:-.01em}
.caps{position:absolute;font:800 19px/1.2 Archivo,sans-serif;font-stretch:100%;letter-spacing:.26em;text-transform:uppercase}
.ink{position:absolute;font-family:'Mr Dafoe',cursive;line-height:.85;white-space:nowrap;filter:url(#ink)}
svg.d{position:absolute;inset:0;width:1080px;height:1350px;overflow:visible}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="w"/>
<feMorphology in="w" operator="dilate" radius="1.2" result="f"/>
<feGaussianBlur in="f" stdDeviation="3" result="h"/>
<feComponentTransfer in="h" result="hs"><feFuncA type="linear" slope="0.4"/></feComponentTransfer>
<feMerge><feMergeNode in="hs"/><feMergeNode in="f"/></feMerge></filter>
<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14"/></filter></svg>`;
const ticket = (x, y, w, h, img, rot, label) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);filter:drop-shadow(0 16px 28px rgba(0,0,0,.35))">
  <div style="position:absolute;inset:0;background:${C};border-radius:22px;
   -webkit-mask:radial-gradient(circle 26px at 0 81%,#0000 98%,#000) left/51% 100% no-repeat, radial-gradient(circle 26px at 100% 81%,#0000 98%,#000) right/51% 100% no-repeat"></div>
  <img src="${f(img)}" style="position:absolute;left:18px;top:18px;width:${w-36}px;height:${Math.round(h*0.80)-30}px;object-fit:cover;border-radius:12px">
  <div style="position:absolute;left:24px;right:24px;top:${Math.round(h*0.80)+4}px;border-top:3px dashed ${B}"></div>
  <div class="caps" style="left:28px;bottom:26px;color:${B};font-size:17px;letter-spacing:.2em;width:${w-56}px">${label}</div></div>`;
const variants = {
  // 1 · Swiss poster (blue mood board): cream ground, giant condensed years, B&W photos, blue only
  'v1_affiche_suisse': `<div class="full" style="background:${C}"></div>
    <div class="cond" style="position:absolute;left:46px;top:70px;font-size:410px;color:transparent;-webkit-text-stroke:5px ${B}">2017</div>
    <div class="cond" style="position:absolute;left:46px;top:400px;font-size:410px;color:${B}">2026</div>
    <img src="${f('a_17_rect.jpg')}" style="position:absolute;left:60px;top:800px;width:300px;height:400px;object-fit:cover">
    <img src="${f('a_26_rect.jpg')}" style="position:absolute;left:530px;top:560px;width:470px;height:700px;object-fit:cover">
    <div class="ink" style="left:360px;top:1150px;font-size:200px;color:${B};transform:rotate(-7deg)">invité</div>
    <div class="caps" style="left:62px;top:1222px;color:${K};font-size:15px;width:280px">Video City → Paris Games Week</div>
    <div class="caps" style="right:80px;top:56px;color:${B}">N°01</div>
    <div class="grain"></div>`,
  // 2 · Spot colour on B&W (red mood board): halftone photo, hand outline, vertical letters, ruler
  'v2_accent_bleu': `<img class="full" src="${f('a_ht_full.jpg')}">
    <svg class="d"><g filter="url(#ink)"><path d="M 800 470 C 850 660, 740 810, 560 820 C 380 830, 300 690, 315 515 C 330 350, 465 270, 595 278 C 715 286, 790 360, 812 450 C 822 500, 818 545, 803 585" fill="none" stroke="${B}" stroke-width="14" stroke-linecap="round"/></g></svg>
    <div class="cond" style="position:absolute;right:34px;top:150px;font-size:182px;color:${B};writing-mode:vertical-rl;text-orientation:upright;line-height:.86;letter-spacing:-.06em">INVITÉ</div>
    <div style="position:absolute;left:70px;right:240px;bottom:120px;height:60px;border-bottom:5px solid ${B};
      background:repeating-linear-gradient(90deg,${B} 0 4px,transparent 4px 38px) bottom/100% 26px no-repeat"></div>
    <div class="caps" style="left:62px;bottom:62px;color:${B};font-size:22px">2017</div>
    <div class="caps" style="left:330px;bottom:62px;color:${B};font-size:22px">9 ans</div>
    <div class="caps" style="right:250px;bottom:62px;color:${B};font-size:22px">2026</div>
    <div class="caps" style="left:70px;top:60px;color:${C}">Paris Games Week</div>`,
  // 3 · Gallery (orange creator): solid blue, big rounded photo frame, vertical handwriting
  'v3_galerie': `<div class="full" style="background:${B}"></div><div class="grain" style="opacity:.25"></div>
    <img src="${f('a_26_frame.jpg')}" style="position:absolute;left:300px;top:130px;width:700px;height:1000px;object-fit:cover;border-radius:56px">
    <div class="ink" style="left:-235px;top:560px;font-size:250px;color:${C};transform:rotate(-90deg)">invité</div>
    <div class="caps" style="left:300px;top:1172px;color:${C}">Paris Games Week 2026</div>
    <div class="caps" style="right:80px;top:1172px;color:${C}">N°01</div>
    <div class="caps" style="left:300px;top:66px;color:${C}">9 ans après Video City</div>`,
  // 4 · Amicii: warm colour photo, big blue script, tiny tagline
  'v4_amicii': `<img class="full" src="${f('a_warm_full.jpg')}">
    <div style="position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.22),rgba(0,0,0,0) 22%)"></div>
    <div class="caps" style="left:0;right:0;top:262px;text-align:center;color:#fff;font-size:17px;letter-spacing:.42em">Paris Games Week · 2026</div>
    <div class="ink" style="left:120px;top:880px;font-size:330px;color:${B};transform:rotate(-8deg)">invité</div>
    <div class="ink" style="left:520px;top:1190px;font-size:74px;color:${B};transform:rotate(-6deg)">2017 → 2026</div>`,
  // 5 · Heatstroke: repeated giant type pattern, tickets, pill labels
  'v5_tickets': `<div class="full" style="background:${B}"></div>
    <div class="cond" style="position:absolute;left:-30px;top:-40px;font-size:300px;color:${C};opacity:.95;line-height:.8;white-space:nowrap">INVITÉ INVITÉ<br>INVITÉ INVITÉ<br>INVITÉ INVITÉ<br>INVITÉ INVITÉ<br>INVITÉ INVITÉ<br>INVITÉ INVITÉ</div>
    ${ticket(70, 230, 380, 640, 'a_17_ticket.jpg', -8, '2017 · Video City · fan')}
    ${ticket(470, 330, 540, 880, 'a_26_ticket.jpg', 5, '2026 · Paris Games Week · invité')}
    <div style="position:absolute;left:64px;top:1180px;padding:12px 24px;border:3px solid ${C};border-radius:999px;background:${B}" class="caps"><span style="color:${C}">9 ans plus tard</span></div>
    <div class="grain" style="opacity:.18"></div>`,
};
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [n, body] of Object.entries(variants)) {
    const hp = path.join(W, 'tmp.html'); fs.writeFileSync(hp, head + '<body>' + body + '</body>');
    await page.goto('file://' + hp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(W, n + '.jpg'), type: 'jpeg', quality: 93 }); console.log('ok', n);
  }
  fs.unlinkSync(path.join(W, 'tmp.html')); await browser.close();
})();
