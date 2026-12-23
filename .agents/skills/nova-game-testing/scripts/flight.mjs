// Optional Playwright acceptance pass against a running local Vite server.
import assert from 'node:assert/strict';
import {mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const {chromium} = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = new URL(process.argv[2] || 'http://localhost:5173/game');
assert.ok(['localhost','127.0.0.1','[::1]'].includes(url.hostname), 'Use a local test server');
const folder = await mkdtemp(join(tmpdir(), 'nova-flight-'));
console.log('Screenshots in', folder);

async function flight(browser, touch) {
  const route = touch ? 'pursuit' : 'rescue';
  const viewport = touch ? {width:390,height:844} : {width:1280,height:800};
  const page = await browser.newPage({viewport,hasTouch:touch});
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const button = name => page.getByRole('button',{name});
  const press = name => touch ? button(name).tap() : button(name).click();
  const capture = name => page.screenshot({path:join(folder,route+'-'+name+'.png')});
  const objective = page.locator('.nf-objective');
  if(process.env.NOVA_COMPAT==='1'){
    await page.addInitScript(()=>{
      const original=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(kind,...args){
        return kind==='webgl2'?null:original.call(this,kind,...args);
      };
    });
  }
  await page.addInitScript(() => {
    const key = 'nova-frontier-progress-v1';
    if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({unlocked:3,ship:'spectre'}));
  });
  await page.goto(url.href);
  await button('Mission briefing').waitFor();
  await capture('hangar');
  await press('Mission briefing');
  await press('Skip scene');
  assert.equal(await page.locator('.nf-route li').count(),3);
  await press('Original route');
  await press('Begin mission');
  await page.locator('.nf-nav-mark.mission-mark i').waitFor();
  await capture('beacon');

  // The beacon is slightly right and above the launch heading.
  await page.mouse.move(185,405);
  await page.mouse.down();
  await page.mouse.move(279,384,{steps:4});
  await page.mouse.up();
  if (touch) await press('Cruise');
  else await page.keyboard.down('w');
  await button(/Scan Distress/).waitFor();
  // Cruise off alone leaves enough momentum to coast out of scan range.
  // Braking cancels cruise. Hold until the HUD confirms a stable approach.
  if (touch) {
    await button('Brake').hover();
    await page.mouse.down();
  } else {
    await page.keyboard.up('w');
    await page.keyboard.down('Space');
  }
  await page.waitForFunction(()=>Number(document.querySelector('.nf-speed b')?.textContent)<10);
  if (touch) await page.mouse.up();
  else await page.keyboard.up('Space');
  await press(/Scan Distress/);
  await button('Rescue the shuttle').waitFor();
  await page.keyboard.press('Escape');
  await capture('decision');
  await press(touch?'Pursue the courier':'Rescue the shuttle');
  const expected = touch ? /Trace 1/ : /Repair within/;
  await objective.filter({hasText:expected}).waitFor();
  if (touch) {
    await page.setViewportSize({width:844,height:390});
    // Wait for a projected courier marker after the canvas has resized.
    const marker = page.locator('.nf-target.mission-mark').filter({hasText:'Masked courier'});
    await marker.locator('i').waitFor();
    await page.waitForFunction(()=>{
      const mark = document.querySelector('.nf-target.mission-mark i')?.getBoundingClientRect();
      const panel = document.querySelector('.nf-mission-stack').getBoundingClientRect();
      return mark && mark.left > panel.right && mark.top > 0 && mark.bottom < innerHeight;
    });
    await capture('landscape');
    await page.setViewportSize(viewport);
  }
  await press('Pause');
  const graphics=await page.locator('.nf-settings-status').innerText();
  console.log(route, graphics);
  if(process.env.NOVA_COMPAT==='1')assert.match(graphics,/Compatibility/);
  await page.reload();
  await press('Mission briefing');
  await press(/Resume · /);
  await objective.filter({hasText:expected}).waitFor();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('nova-frontier-progress-v1')).checkpoint),route);
  await press('Pause');
  await press('Return to hangar');
  await press('Free roam');
  await press('Enter free roam');
  await objective.waitFor();
  if(!touch){
    await page.mouse.move(640,400);
    await page.mouse.wheel(0,150);
    await page.waitForTimeout(150);
  }
  await press('Pause');
  await press('Settings');
  const zoom=page.locator('.nf-volume output').first();
  if(!touch)assert.ok(parseInt(await zoom.innerText(),10)<100);
  for(const [name,value] of [['Close','122%'],['Far','68%'],['Standard','100%']]){
    await press(name);
    assert.equal(await zoom.innerText(),value);
  }
  for(const name of ['Simulation flight','Assisted flight']){
    await press(name);
    assert.equal(await button(name).getAttribute('aria-pressed'),'true');
  }
  await press('Resume flight');
  if (touch) {
    await button(/^Boost$/).hover();
    await page.mouse.down();
  } else await page.keyboard.down('Shift');
  await page.waitForFunction(()=>Number(document.querySelector('.nf-speed b')?.textContent)>150);
  await capture('boost');
  await page.locator('.nf-recharge').waitFor();
  if (touch) await page.mouse.up();
  else await page.keyboard.up('Shift');
  await press('Switch to first person');
  await button('Switch to third person').waitFor();
  // Wait for the seat transition and the first painted instrument frame.
  await page.waitForFunction(()=> {
    const dash = document.querySelector('.nf-dashboard');
    return dash?.width > 300 && !dash.getAnimations().length;
  });
  await capture('cockpit');
  assert.deepEqual(errors,[]);
  await page.close();
}

const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL});
try {
  await flight(browser,false);
  await flight(browser,true);
} finally {
  await browser.close();
}
