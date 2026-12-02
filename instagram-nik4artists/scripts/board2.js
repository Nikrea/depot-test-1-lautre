const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2]; const BLUE = '#2337FF';
// Grid: 1080 x 1350, margin 80. Title slot top-left (y 150), body slot bottom-left (bottom 110, width 860), header y 60.
const head = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wght@500;600;700&display=block">
<style>*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#111;font-family:Archivo,sans-serif}
.photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:contrast(1.05) saturate(1.04)}
.ph{position:absolute;inset:0;background:linear-gradient(160deg,#D9D3C9,#BDB5A8 55%,#A39A8C)}
.ph::after{content:"";position:absolute;inset:0;opacity:.18;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.ph-label{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;font:600 26px/1.45 Archivo,sans-serif;color:rgba(40,36,30,.55)}
.ph-label small{display:block;font:700 16px/1 Archivo,sans-serif;letter-spacing:.24em;text-transform:uppercase;margin-bottom:12px;color:rgba(40,36,30,.4)}
.scrim{position:absolute;left:0;right:0;bottom:0;height:560px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.62))}
.scrim-top{position:absolute;left:0;right:0;top:0;height:220px;background:linear-gradient(rgba(0,0,0,.28),rgba(0,0,0,0))}
.hdr{position:absolute;top:56px;left:80px;right:80px;display:flex;justify-content:space-between;font:700 17px/1 Archivo,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#fff;opacity:.9}
.title{position:absolute;left:80px;top:140px;font-family:'Mr Dafoe',cursive;color:${BLUE};font-size:122px;line-height:.9;transform:rotate(-5deg);transform-origin:left top;filter:url(#ink);white-space:nowrap}
.body{position:absolute;left:80px;bottom:110px;width:860px;font:600 36px/1.42 Archivo,sans-serif;color:#fff;letter-spacing:.005em}
.split{position:absolute;inset:0;display:flex;gap:10px;background:#111}.half{flex:1;position:relative;overflow:hidden}
.half img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.trip{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;background:#111}.band{flex:1;position:relative;overflow:hidden}
.band .ph{filter:grayscale(1)} .band .ph-label{font-size:22px;white-space:nowrap}
.hook{position:absolute;right:80px;bottom:110px;text-align:right;font-family:'Mr Dafoe',cursive;color:${BLUE};line-height:.82;transform:rotate(-5deg);transform-origin:right bottom;filter:url(#ink)}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="ink" x="-20%" y="-30%" width="140%" height="160%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="w"/>
<feMorphology in="w" operator="dilate" radius="1.3" result="f"/>
<feGaussianBlur in="f" stdDeviation="3.5" result="h"/>
<feComponentTransfer in="h" result="hs"><feFuncA type="linear" slope="0.4"/></feComponentTransfer>
<feMerge><feMergeNode in="hs"/><feMergeNode in="f"/></feMerge></filter></svg>`;
const f = n => 'file://' + path.join(W, n);
const ph = (t) => `<div class="ph"></div><p class="ph-label"><small>photo à placer</small>${t}</p>`;
const frame = (n, title, body, bg) => `${bg}<div class="scrim-top"></div><div class="scrim"></div>
  <div class="hdr"><span>Paris Games Week</span><span>${n} / 6</span></div>
  <div class="title">${title}</div><p class="body">${body}</p>`;
const slides = {
  'pgw_01': `<div class="split"><div class="half"><img style="filter:grayscale(1) contrast(1.1);object-position:42% 50%" src="${f('2017.jpg')}"></div>
     <div class="half"><img style="filter:contrast(1.05) saturate(1.04);object-position:38% 50%" src="${f('2026.jpg')}"></div></div>
     <div class="hook"><div style="font-size:120px">cette fois,</div><div style="font-size:190px">invité</div></div>`,
  'pgw_02': frame(2, 'je pensais pas trouver ça', 'Une partie d’échecs contre un robot. Je l’ai perdue.', ph('toi face au robot, l’échiquier entre vous')),
  'pgw_03': frame(3, '9 ans plus tard', 'Invité à tester les derniers jeux en avant-première, en tant que créateur. Je ne l’aurais jamais imaginé.', ph('toi, manette en main, sur le dernier Call of Duty')),
  'pgw_04': frame(4, 'ambiance spéciale', 'En 2017, je venais voir des youtubeurs. Cette fois, l’ambiance, ce sont les joueurs et les cosplayeurs.',
     `<div class="trip"><div class="band"><div class="ph"></div></div><div class="band">${ph('3 bandes : la scène, les cosplays, la foule')}</div><div class="band"><div class="ph"></div></div></div>`),
  'pgw_05': frame(5, 'plus humaine', 'Plus petite qu’à ses grandes années, mais j’ai pu échanger avec du monde à chaque stand.', ph('toi en train d’échanger sur un stand')),
  'pgw_06': frame(6, 'merci la PGW', 'Pour l’invitation. À l’année prochaine.', ph('une vue d’ensemble du salon, ou toi de dos')),
};
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [n, body] of Object.entries(slides)) {
    const hp = path.join(W, 'tmp.html'); fs.writeFileSync(hp, head + '<body>' + body + '</body>');
    await page.goto('file://' + hp, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250);
    // keep every title inside the right margin, shrinking all titles to one shared size if one is too wide
    await page.evaluate(() => { const t = document.querySelector('.title'); if (!t) return; const p = t.style.transform; t.style.transform = 'none';
      let fs = parseFloat(getComputedStyle(t).fontSize); while (t.getBoundingClientRect().right > 1000 && fs > 80) { fs -= 4; t.style.fontSize = fs + 'px'; } t.style.transform = p; });
    await page.screenshot({ path: path.join(W, n + '.jpg'), type: 'jpeg', quality: 92 }); console.log('ok', n);
  }
  fs.unlinkSync(path.join(W, 'tmp.html')); await browser.close();
})();
