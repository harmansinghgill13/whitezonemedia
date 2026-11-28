import { chromium } from 'playwright';

const channel = process.env.PW_CHANNEL; // optional
const targets = [
  { url: 'http://localhost:5173/', file: '.shots/home-full.png', full: true, w: 1440, h: 900 },
  { url: 'http://localhost:5173/', file: '.shots/home-fold.png', full: false, w: 1440, h: 900 },
  { url: 'http://localhost:5173/', file: '.shots/home-mobile.png', full: true, w: 390, h: 844 },
  { url: 'http://localhost:5173/about', file: '.shots/about-full.png', full: true, w: 1440, h: 900 },
  { url: 'http://localhost:5173/contact', file: '.shots/contact-full.png', full: true, w: 1440, h: 900 },
];

const launchOpts = {};
if (channel) launchOpts.channel = channel;
const browser = await chromium.launch(launchOpts);
for (const t of targets) {
  const page = await browser.newPage({ viewport: { width: t.w, height: t.h } });
  await page.goto(t.url, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: t.file, fullPage: t.full });
  await page.close();
  console.log('saved', t.file);
}
await browser.close();
