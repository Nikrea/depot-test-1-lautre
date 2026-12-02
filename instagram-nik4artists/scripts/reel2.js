const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const W = process.argv[2], R = path.join(W, 'reel2');
const BLUE = '#2337FF';
const head = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mr+Dafoe&family=Archivo:wght@700&display=block">
<style>*{margin:0;box-sizing:border-box}html,body{background:transparent}
body{width:1080px;height:1920px;overflow:hidden;position:relative}
.micro{position:absolute;left:80px;right:80px;font:700 27px/1.35 Archivo,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#fff;text-align:center;text-shadow:0 0 16px rgba(0,0,0,.5)}
.ink{position:absolute;font-family:'Mr Dafoe',cursive;color:${BLUE};line-height:.9;white-space:nowrap;filter:url(#ink)}
svg.draw{position:absolute;inset:0;width:1080px;height:1920px;filter:url(#ink)}
</style>
<svg width="0" height="0" style="position:absolute"><filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="w"/>
<feMorphology in="w" operator="dilate" radius="1.4" result="f"/>
<feGaussianBlur in="f" stdDeviation="4" result="h"/>
<feComponentTransfer in="h" result="hs"><feFuncA type="linear" slope="0.45"/></feComponentTransfer>
<feMerge><feMergeNode in="hs"/><feMergeNode in="f"/></feMerge></filter></svg>`;
const layers = {
  'calque_1_premiere.png': `<p class="micro" style="top:300px">Je découvre la première<br>boutique Meller de France</p>
    <div class="ink" style="left:90px;top:930px;font-size:300px;transform:rotate(-8deg)">1<sup style="font-size:.45em">re</sup></div>
    <div class="ink" style="left:150px;top:1170px;font-size:220px;transform:rotate(-8deg)">en France</div>`,
  'calque_2_adresse.png': `<p class="micro" style="top:1330px">19 rue des Rosiers<br>Le Marais, Paris</p>`,
  'calque_4_deco.png': `<p class="micro" style="top:300px">Une licorne géante<br>au milieu des rayons</p>
    <div class="ink" style="left:80px;top:1290px;font-size:200px;transform:rotate(-7deg)">la déco</div>
    <div class="ink" style="left:300px;top:1450px;font-size:180px;transform:rotate(-7deg)">est folle</div>`,
  'calque_5a_modele1.png': `<p class="micro" style="top:300px">Il me présente ses modèles</p>
    <div class="ink" style="right:90px;top:520px;font-size:230px;transform:rotate(-9deg)">n°1</div>`,
  'calque_5b_modele2.png': `<p class="micro" style="top:300px">Il me présente ses modèles</p>
    <div class="ink" style="left:110px;top:500px;font-size:230px;transform:rotate(-6deg)">n°2</div>`,
  'calque_1b_meller.png': `<div class="ink" style="left:80px;top:900px;font-size:330px;transform:rotate(-8deg)">Meller</div>
    <div class="ink" style="left:200px;top:1150px;font-size:190px;transform:rotate(-8deg)">1<sup style="font-size:.45em">re</sup> en France</div>
    <p class="micro" style="top:300px">19 rue des Rosiers<br>Le Marais, Paris</p>`,
  'calque_4b_deco_info.png': `<p class="micro" style="top:300px">Une licorne géante<br>au milieu des rayons</p>`,
  'calque_6b_offre.png': `<p class="micro" style="top:300px">La n°2 · une achetée, une offerte</p>
    <div class="ink" style="left:150px;top:1250px;font-size:300px;transform:rotate(-9deg)">49 €</div>`,
  'calque_8_deux_paires.png': `<p class="micro" style="top:300px">Deux paires plus tard</p>`,
  'calque_6_prix.png': `<div class="ink" style="left:130px;top:560px;font-size:300px;transform:rotate(-8deg)">50 €</div>
    <p class="micro" style="top:1330px">Les deux paires</p>`,
  'calque_7_sortie.png': `<p class="micro" style="top:1150px">Meller<br>19 rue des Rosiers, Paris 4e</p>
    <div class="ink" style="left:380px;top:1330px;font-size:220px;transform:rotate(-6deg)">Nik</div>`,
};
// Shot 3: a hand-drawn ellipse draws itself around the sunglasses, then "celles-là ?" appears.
const ANIM_FRAMES = 129; // 4.3 s at 30 fps (shot starts at 3.0 s in IMG_0679)
const animBody = `<svg class="draw" viewBox="0 0 1080 1920"><path id="loop" d="M 420 790 C 430 690, 900 680, 915 790 C 925 900, 430 915, 405 810 C 395 760, 460 720, 560 705" fill="none" stroke="${BLUE}" stroke-width="13" stroke-linecap="round"/></svg>
  <div class="ink" id="word" style="left:300px;top:1200px;font-size:165px;transform:rotate(-8deg) scale(var(--s,0));transform-origin:20% 60%">celles-là ?</div>`;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const load = async body => {
    const hp = path.join(R, 'tmp.html'); fs.writeFileSync(hp, head + '<body>' + body + '</body>');
    await page.goto('file://' + hp, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250);
    const fixed = await page.evaluate(() => { let n = 0; document.querySelectorAll('.ink').forEach(el => {
      const cs = getComputedStyle(el); let fs = parseFloat(cs.fontSize);
      const prev = el.style.transform; el.style.transform = 'none';
      while (el.getBoundingClientRect().right > 1010 && fs > 60) { fs -= 6; el.style.fontSize = fs + 'px'; n++; }
      el.style.transform = prev; }); return n; });
    if (fixed) console.log('shrunk', fixed);
  };
  for (const [f, b] of Object.entries(layers).filter(([f]) => /calque_6b/.test(f))) {
    await load(b); await page.screenshot({ path: path.join(R, f), omitBackground: true }); console.log('ok', f);
  }
  if (process.env.ANIM) { await load(animBody);
  const len = await page.evaluate(() => { const p = document.getElementById('loop'); const l = p.getTotalLength(); p.style.strokeDasharray = l; return l; });
  for (let i = 0; i < ANIM_FRAMES; i++) {
    const t = i / 30; // seconds into shot 3
    const draw = Math.min(1, Math.max(0, (t - 1.9) / 0.6));           // circle drawn between 1.9 s and 2.5 s
    const pop = Math.min(1, Math.max(0, (t - 2.6) / 0.15));           // word pops at 2.6 s
    const s = pop === 0 ? 0 : (pop < 1 ? 1.15 * pop : 1);
    await page.evaluate(([d, l, sc]) => { document.getElementById('loop').style.strokeDashoffset = l * (1 - d); document.getElementById('word').style.setProperty('--s', sc); }, [draw, len, s]);
    await page.screenshot({ path: path.join(R, 'anim', String(i).padStart(3, '0') + '.png'), omitBackground: true });
  }
  fs.unlinkSync(path.join(R, 'tmp.html'));
  console.log('anim frames', ANIM_FRAMES); }
  await browser.close();
})();
