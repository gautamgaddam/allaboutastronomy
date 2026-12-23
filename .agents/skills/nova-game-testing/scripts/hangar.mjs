// Isolated browser profiles only. No live multiplayer connection is required.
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
    await button('Mission briefing').waitFor();
    const modes = page.getByRole('group',{name:'Game mode'}).getByRole('button');
    assert.deepEqual(await modes.allTextContents(), ['Story mode','Free roam','Race mode']);
    assert.equal(await page.getByText('Scrapjaw arcade',{exact:false}).count(),0);
    assert.equal(await button('Gate Run').count(),0);
    const title=()=>page.locator('.nh-brief h1').textContent();
    assert.equal(await title(),'First Flight');
    const chapter=page.getByLabel('Chapter',{exact:true});
    assert.equal(await chapter.locator('option:disabled').count(),7);
    const difficulty=page.getByLabel('Difficulty',{exact:true});
    await difficulty.selectOption('hard');
    const junior=page.getByRole('switch',{name:'Junior Pilot'});
    await use(junior);
    assert.equal(await difficulty.count(),0);
    await use(junior);
    assert.equal(await difficulty.inputValue(),'hard');
    await press('Previous ship');
    const vehicle=()=>page.locator('.nh-caption h2').textContent();
    assert.equal(await vehicle(),'D-99 Eclipse');
    await press('Next ship');
    assert.equal(await vehicle(),'V-01 Spectre');
    await press('Change ship');
    assert.equal(await page.locator('.nh-ships button').count(),8);
    await page.keyboard.press('Escape');
    assert.ok(await button('Change ship').evaluate(b=>b===document.activeElement));
    await press('Change ship');
    assert.equal(await page.locator('.nh-still').count(),Number(phone));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await press('Hostile');
    await press('D-99 Eclipse');
    assert.equal(await vehicle(),'D-99 Eclipse');
    assert.equal(await page.getByRole('dialog').count(),0);
    await use(button(/^Garage/));
    await page.getByRole('dialog',{name:'Garage'}).waitFor();
    await page.keyboard.press('Escape');
    await press('Free roam');
    assert.equal(await title(),'Elysium');
    assert.equal(new URL(page.url()).searchParams.get('mode'),'free');
    await page.goBack();
    await button('Mission briefing').waitFor();
    await page.goForward();
    await button('Enter free roam').waitFor();
    await press('Join cooperative patrol');
    assert.equal(new URL(page.url()).searchParams.get('screen'),'coop');
    await press('Cancel');
    if (!phone) {
      const before = await page.evaluate(()=>localStorage.getItem('nova-frontier-progress-v1'));
      await use(page.getByRole('link',{name:'Scrapjaw arcade'}));
      await press('Pause and controls');
      await use(page.getByRole('link',{name:'Free roam'}));
      await button('Enter free roam').waitFor();
      assert.equal(await page.evaluate(()=>localStorage.getItem('nova-frontier-progress-v1')),before);
    }
    assert.equal(await button('Open championship').count(),0);
    await press('Enter free roam');
    await button('Pause').waitFor();
    assert.equal(new URL(page.url()).searchParams.get('screen'),'flight');
    await page.goBack();
    await button('Enter free roam').waitFor();
    await page.goForward();
    await press('Pause');
    await press('How to play');
    await page.getByText(/Each new crystal/).waitFor();
    await press('Back to pause');
    await press('Resume flight');
    await press('Pause');
    await press('Return to hangar');
    await button('Enter free roam').waitFor();
    await press('Race mode');
    assert.equal(await page.getByRole('group',{name:'Fleet filter'}).count(),0);
    assert.equal(await title(),'Helion Cup');
    await press('Open championship');
    await press(/^Race Elysium Coast/);
    await press('Switch race camera');
    await press('Pause race');
    await press('Racing garage');
    await press('Hangar');
    await press('Gate Run');
    assert.equal(new URL(page.url()).searchParams.get('event'),'gate');
    await page.getByLabel('Course',{exact:true}).selectOption('2');
    assert.equal(await title(),'Solar Slalom');
    await press('Start Gate Run');
    await page.getByText(/Solar Slalom/).first().waitFor();
    await press('Pause');
    await press('Return to hangar');
    await button('Start Gate Run').waitFor();
    assert.equal(await page.getByLabel('Course',{exact:true}).inputValue(),'2');
    if(phone){
      await page.setViewportSize({width:844,height:390});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await page.evaluate(()=>{
      localStorage.setItem('nova-frontier-progress-v1',JSON.stringify({unlocked:7,checkpoint:'rescue'}));
    });
    await page.goto(url.href);
    await button('Mission briefing').waitFor();
    assert.equal(await title(),'Lost Signals');
    await page.getByText('Checkpoint · Rescue the shuttle').waitFor();
    await press('Mission briefing');
    await button('Resume · Rescue the shuttle').waitFor();
    await press('Hangar');
    await chapter.selectOption('7');
    assert.equal(await title(),'A New Frontier');
    await chapter.selectOption('4');
    assert.equal(await title(),'Behind Enemy Lines');
    await press('Mission briefing');
    await press('Skip scene');
    await press('Hangar');
    assert.equal(await title(),'Behind Enemy Lines');
    assert.deepEqual(errors,[]);
    console.log(phone?'Touch and fallback':'Desktop', 'passed');
    await page.close();
  }
} finally {await browser.close()}
