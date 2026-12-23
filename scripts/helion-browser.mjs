// Run against local Vite only. Inject a clock driver into the isolated test page, never the build.
import assert from 'node:assert/strict';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = new URL(process.argv[2] || 'http://localhost:5173/game/');
assert.ok(['localhost', '127.0.0.1'].includes(url.hostname));
const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL, args: ['--enable-unsafe-swiftshader']});
try {
  for (const touch of [false, true]) {
    const page = await browser.newPage({
      hasTouch: touch,
      viewport: touch ? {width: 390, height: 844} : {width: 1366, height: 820},
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.setDefaultTimeout(12000);
    if (touch)
      await page.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
          return kind === 'webgl2' ? null : get.call(this, kind, ...args);
        };
      });
    await page.route(/\/racing\/sim\.js(\?.*)?$/, async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        /export function advanceRace\(race, elapsed, input\) \{/,
        (match) =>
          match +
          ' window.testRace=race;window.testDrive=(stop)=>{while(!race.done && race.racers[0].s<stop && race.tick<30000){const p=race.racers[0];stepRace(race,raceLine(race,p))}};if(window.inspectPickup)return;'
      );
      await route.fulfill({response, body});
    });
    const button = (name) => page.getByRole('button', {name, exact: true});
    const press = (name) => (touch ? button(name).tap() : button(name).click());
    const storage = () => page.evaluate(() => JSON.parse(localStorage.getItem('nova-frontier-racing-v1')));
    async function launch() {
      await page.goto(url.href);
      await press('Race mode');
      await press('Open championship');
    }
    const ready = () => page.waitForFunction(() => window.testRace?.tick < 0);
    const shot = (name) => page.screenshot({path: '/tmp/helion-' + name + '.png'});
    await launch();
    const beforePreview = await storage();
    await press(/Preview all tracks/);
    await press('Previous track');
    await page.getByText('Helion Night GP',{exact:true}).waitFor();
    await press('Switch race camera');
    await press('Exit preview');
    assert.deepEqual(await storage(),beforePreview,'preview never changes garage records or unlocks');
    await press('Extra Hard');
    await press('Grand Prix');
    await shot(touch ? 'phone' : 'garage');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await press(/^Race Elysium Sprint/);
    await ready();
    await page.evaluate(() => window.testDrive(130));
    await page.locator('.hr-count').waitFor({state: 'hidden'});
    await shot(touch ? 'portrait' : 'grid');
    if (touch) {
      await page.setViewportSize({width: 844, height: 390});
      await press('Pause race'); await button('Auto on').waitFor(); await press('Resume race');
      await shot('landscape');
      const session = await page.context().newCDPSession(page);
      const stick = await page.locator('.hr-stick').boundingBox();
      const boost = await button('Boost').boundingBox();
      const touchPoints = [
        {id: 1, x: stick.x + stick.width * 0.8, y: stick.y + 20},
        {id: 2, x: boost.x + 25, y: boost.y + 18},
      ];
      await session.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints});
      await page.waitForFunction(() => window.testRace.racers[0].boost && window.testRace.racers[0].steer > 0.2);
      await session.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
      await session.detach();
    } else {
      await page.keyboard.down('w');
      await page.keyboard.down('Shift');
      await page.keyboard.down('d');
      await page.waitForFunction(() => window.testRace.racers[0].boost && window.testRace.racers[0].steer > 0.2);
      for (const key of ['d', 'Shift', 'w']) await page.keyboard.up(key);
    }
    await press('Switch race camera');
    await press('Pause race');
    await page
      .getByText(touch ? /Compatibility/ : /3D graphics/)
      .first()
      .waitFor();
    const tick = await page.evaluate(() => window.testRace.tick);
    await page.waitForTimeout(200);
    assert.equal(await page.evaluate(() => window.testRace.tick), tick);
    await press('Recover +2s');
    await page.waitForFunction(() => window.testRace.racers[0].hold > 0);
    await press('Pause race');
    await press('Restart race');
    await ready();
    // Drive the actual race to the first pickup, then exercise the real item input.
    // Keep the screenshot from letting the unattended craft coast across the pickup.
    await page.evaluate(() => {
      window.inspectPickup = true;
      window.testDrive(window.testRace.track.pickups[0].s - 66);
    });
    await page.locator('.hr-count').waitFor({state: 'hidden'});
    await shot(touch ? 'item-phone' : 'item');
    await page.evaluate(() => {
      window.testDrive(window.testRace.track.pickups[0].s);
      window.inspectPickup = false;
    });
    const item = await page.evaluate(() => window.testRace.racers[0].item);
    assert.ok(item, 'expected first pickup');
    if (touch) await press('Use');
    else await page.keyboard.press('f');
    await page.waitForFunction(() => !window.testRace.racers[0].item);
    await press('Pause race');
    await press('Racing garage');
    assert.equal(Object.keys((await storage()).best).length, 0);
    await press('Circuits');
    await press('easy');
    await press(/^Race Elysium Coast/);
    for (let i = 0; i < 3; i++) {
      await ready();
      await page.evaluate(() => window.testDrive(Infinity));
      await button('Retry').waitFor();
      assert.ok((await storage()).tier > i);
      if (i < 2) await press(/^Next circuit/);
    }
    assert.equal((await storage()).tier, 4);
    await shot(touch ? 'results-phone' : 'results');
    await press('Retry');
    await ready();
    await press('Pause race');
    await press('Racing garage');
    await launch();
    await press('Grand Prix');
    await press('Extra Hard');
    await press(/Vesper Esses/i);
    await press(/^Race Vesper Esses/);
    await ready();
    await page.evaluate(() => window.testDrive(window.testRace.track.length * 1.69 - 110));
    await page.locator('.hr-danger').waitFor();
    await shot(touch ? 'lift-phone' : 'lift');
    await press('Pause race');
    await press('Racing garage');
    await press(/Helion Night GP/i);
    await press(/^Race Helion Night GP/);
    await ready();
    await page.evaluate(() => window.testDrive(Infinity));
    await button('Retry').waitFor();
    assert.ok((await storage()).best['v2/5/extra hard']);
    assert.equal((await storage()).tier, 4);
    assert.deepEqual(errors, []);
    console.log(touch ? 'Touch fallback' : 'Desktop WebGL', 'passed', item);
    await page.close();
  }
} finally {
  await browser.close();
}
