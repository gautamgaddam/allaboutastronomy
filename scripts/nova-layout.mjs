import assert from 'node:assert/strict';

const {chromium} = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.argv[2] || 'http://localhost:4186/game/';
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL});
try {
  const landscape = {width:844, height:390};
  const portrait = {width:390, height:844};
  const page = await browser.newPage({viewport:landscape, hasTouch:true, isMobile:true, reducedMotion:'reduce'});
  const session = await page.context().newCDPSession(page);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(15000);
  const button = name => page.getByRole('button', {name, exact:true});
  async function launch() {
    await page.getByRole('button', {name:/^(Start campaign|Continue mission)$/}).tap();
    const begin = page.getByRole('button', {name:/^(Begin mission|Restart chapter)$/});
    const skip = button('Skip scene');
    await skip.or(begin).or(button('Pause')).first().waitFor();
    if (await skip.isVisible()) await skip.tap();
    await begin.or(button('Pause')).first().waitFor();
    if (await begin.isVisible()) await begin.tap();
    await button('Launch missiles').waitFor();
  }
  async function edit() {
    await button('Pause').tap();
    await button('Edit controls').tap();
    await button('Move Missiles').waitFor();
  }
  async function drag(name, x, y) {
    const box = await button('Move ' + name).boundingBox();
    const dispatch = (type, touchPoints) => session.send('Input.dispatchTouchEvent', {type, touchPoints});
    await dispatch('touchStart', [{x:box.x + box.width / 2, y:box.y + box.height / 2}]);
    await dispatch('touchMove', [{x,y}]);
    await dispatch('touchEnd', []);
  }
  async function checkPosition(name, x, y) {
    await page.waitForFunction(([selector,x,y]) => {
      const box = document.querySelector(selector)?.getBoundingClientRect();
      return box && Math.abs(box.x + box.width / 2 - x) < 2 && Math.abs(box.y + box.height / 2 - y) < 2;
    }, ['[aria-label="' + name + '"]', x, y]);
  }
  async function finish(action) {
    await page.locator('.vm-toolbar').getByRole('button', {name:action}).tap();
    await button('Resume flight').tap();
  }

  await page.goto(url);
  await launch();
  const initial = await button('Launch missiles').boundingBox();
  await edit();
  await drag('Missiles', 660, 145);
  await checkPosition('Move Missiles', 660, 145);
  await finish('Save');
  await checkPosition('Launch missiles', 660, 145);
  await page.setViewportSize(portrait);
  await page.waitForFunction(() => document.querySelector('.vm-flight .vm-missile').getBoundingClientRect().y > 700);
  await edit();
  await drag('Fire', 320, 520);
  await checkPosition('Move Fire', 320, 520);
  await finish('Save');
  await page.setViewportSize(landscape);
  await checkPosition('Launch missiles', 660, 145);
  await page.reload();
  await launch();
  await checkPosition('Launch missiles', 660, 145);
  await edit();
  await button('Reset').tap();
  await finish('Cancel');
  await checkPosition('Launch missiles', 660, 145);
  await edit();
  await button('Reset').tap();
  await finish('Save');
  await checkPosition('Launch missiles', initial.x + initial.width / 2, initial.y + initial.height / 2);
  await page.setViewportSize(portrait);
  await checkPosition('Fire', 320, 520);
  assert.deepEqual(errors, []);
  console.log('Touch drag, rotation, reload, cancel and independent reset passed.');
} finally {
  await browser.close();
}
