// Makes the share cards (assets/og-*.jpg) shown when a page is posted on social media.
// Run from the repository folder: node tools/make-share-cards.js (needs Playwright).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const repo = path.join(__dirname, '..');
const out = path.join(repo, 'assets');
const photo = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(repo, 'assets/hero-poster.jpg')).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(repo, 'assets/vimpeli-emblem.png')).toString('base64');

// The second line on each card is from the city's own brochure, Pieni Vimpeli (vimpeli.fi).
const cards = {
  en: ['Welcome to Vimpeli.', 'Vimpeli has a lake that came from space.'],
  fi: ['Tervetuloa Vimpeliin.', 'Vimpelissä on järvi, joka on tullut avaruudesta.'],
  sv: ['Välkommen till Vimpeli.', 'I Vimpeli finns en sjö som har kommit från rymden.'],
  de: ['Willkommen in Vimpeli.', 'In Vimpeli gibt es einen See, der aus dem Weltall kam.'],
  fr: ['Bienvenue à Vimpeli.', 'À Vimpeli, il y a un lac venu de l’espace.'],
  ja: ['ヴィンペリへようこそ。', 'ヴィンペリには、<br>宇宙からやってきた湖があります。'],
};

const html = (lang, [h, p]) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700&display=block">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700&family=Noto+Sans+JP:wght@500;700&display=block">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Satoshi,"Noto Sans JP",sans-serif;color:#fff;
 background:url(${photo}) center 60%/cover}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,51,89,.94) 0%,rgba(0,51,89,.82) 45%,rgba(0,51,89,.15) 80%,rgba(0,51,89,0) 100%)}
.wrap{position:absolute;left:72px;top:64px;bottom:64px;width:640px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:20px;font-family:"Hanken Grotesk","Noto Sans JP",sans-serif;font-size:34px;font-weight:500;letter-spacing:.01em}
.brand b{font-weight:700}
.brand img{width:84px;height:84px;border-radius:50%;background:#0064b0}
h1{margin-top:auto;font-family:"Hanken Grotesk","Noto Sans JP",sans-serif;font-weight:700;font-size:${lang==='ja'?54:68}px;line-height:1.08;letter-spacing:-.01em}
p{margin-top:22px;font-size:30px;line-height:1.35;font-weight:500;max-width:600px}
.bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:#b31200}
</style></head><body><div class="shade"></div>
<div class="wrap"><div class="brand"><img src="${logo}" alt=""><span>visit <b>vimpeli</b></span></div>
<h1>${h}</h1><p>${p}</p></div><div class="bar"></div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const [lang, text] of Object.entries(cards)) {
    await page.setContent(html(lang, text), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, `og-${lang}.jpg`), type: 'jpeg', quality: 86 });
  }
  await browser.close();
})();
