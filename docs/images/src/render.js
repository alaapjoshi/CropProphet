// Renders every page in this folder to ../<name>.png at 2x.
// Usage: npm i -D playwright && node docs/images/src/render.js
const path = require('path');
const { chromium } = require('playwright');

const pages = {
  'cover': [1280, 640],
  'cover-linkedin': [1200, 627],
  'gallery-1': [1600, 1000],
  'gallery-2': [1600, 1000],
  'gallery-3': [1600, 1000],
  'gallery-4': [1600, 1000],
  'gallery-5': [1600, 1000],
};

(async () => {
  const browser = await chromium.launch();
  for (const [name, [width, height]] of Object.entries(pages)) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
    await page.goto('file://' + path.join(__dirname, `${name}.html`));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: path.join(__dirname, '..', `${name}.png`) });
    await page.close();
  }
  await browser.close();
})();
