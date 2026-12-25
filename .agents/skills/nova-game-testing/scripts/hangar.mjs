// Isolated browser profiles only.
import assert from 'node:assert/strict';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = new URL(process.argv[2] || 'http://localhost:5173/game');
assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(url.hostname));
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL, args:['--enable-unsafe-swiftshader']});
try {
  for (const phone of [false, true]) {
    const page = await browser.newPage({
      viewport:phone ? {width:390,height:844} : {width:1366,height:820},
      hasTouch:phone, reducedMotion:'reduce',
    });
    page.setDefaultTimeout(30000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const button = name => page.getByRole('button',{name,exact:true});
    const use = locator => phone ? locator.tap() : locator.click();
    const press = name => use(button(name));
    if (phone) await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(id,...args) {
        return id === 'webgl2' ? null : original.call(this,id,...args);
      };
    });
    await page.goto(url.href);
    await button('Start campaign').waitFor();
    assert.equal(await page.locator('.nh-brief h1').textContent(),'The Breaker Yard');
    assert.equal(await page.getByLabel('Chapter',{exact:true}).locator('option:disabled').count(),7);
    assert.equal(await page.getByRole('group',{name:'Game mode'}).count(),0);
    await press('Settings');
    await press('Auto guns · Off');
    await press('Done');
    await use(page.getByRole('button',{name:/Upgrades/}));
    await press('Refund all upgrades');
    await press('Back to hangar');
    await press('Next ship');
    await press('Previous ship');
    await page.reload();
    await press('Settings');
    assert.equal(await button('Auto guns · On').getAttribute('aria-pressed'),'true');
    await press('Done');
    await press('Start campaign');
    await press('Skip scene');
    await press('Hangar');
    await button('Continue mission').waitFor();
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(phone?'Phone hangar passed':'Desktop hangar passed');
  }
}finally{await browser.close()}
