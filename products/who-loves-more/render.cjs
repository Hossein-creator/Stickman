const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const d = __dirname;
  await p.goto('file://' + path.join(d, 'print.html')); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(d, 'who-loves-more-print.pdf'), preferCSSPageSize: true, printBackground: true });
  await p.goto('file://' + path.join(d, 'phone.html')); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(d, 'who-loves-more-phone.pdf'), preferCSSPageSize: true, printBackground: true });
  // previews
  await p.setViewportSize({ width: 1080, height: 1920 });
  for (const [i, n] of [[0, 'cover'], [1, 'card01'], [42, 'card42']]) {
    await p.evaluate(i => window.scrollTo(0, i * 1920), i);
    await p.screenshot({ path: path.join(d, `preview-phone-${n}.png`) });
  }
  await b.close();
})();
