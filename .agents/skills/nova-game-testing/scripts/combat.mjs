// Run against the local Vite server with the same Playwright setup as flight.mjs.
import assert from 'node:assert/strict';
import {mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=new URL(process.argv[2]||'http://localhost:5173/game');
assert.ok(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const dir=await mkdtemp(join(tmpdir(),'nova-combat-'));
console.log(dir);
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL,args:['--enable-unsafe-swiftshader']});
try{
  for(const phone of [false,true]){
    const page=await browser.newPage({viewport:phone?{width:390,height:844}:{width:1280,height:800},hasTouch:phone,reducedMotion:phone?'reduce':'no-preference'});
    if(phone)await page.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(id,...args){return id==='webgl2'?null:get.call(this,id,...args)};
    });
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const button=name=>page.getByRole('button',{name});
    const use=name=>phone?button(name).tap():button(name).click();
    const shot=name=>page.screenshot({path:join(dir,(phone?'phone-':'desktop-')+name+'.png')});
    page.setDefaultTimeout(30000);
    await page.goto(url.href);
    await use('Mission briefing');
    await use('Pause scene');
    await button('Play scene').waitFor();
    await shot('scene');
    const line=page.locator('.ns-script p');
    const first=await line.textContent();
    await use(/^Continue/);
    assert.notEqual(await line.textContent(),first);
    await use('Play scene');
    await use('Skip scene');
    await shot('briefing');
    await use('Replay scene');
    await use('Skip scene');
    await use('Begin mission');
    await button(/pattern · Pulse/).waitFor();
    if(phone)await use(/pattern · Pulse/);
    else await page.keyboard.press('b');
    await use(/pattern · Twin/);
    await button(/pattern · Fan/).waitFor();
    if(phone)await use('Cruise');
    else await page.keyboard.down('w');
    if(!phone){
      await page.locator('.nf-focus').waitFor();
      await shot('focus');
    }
    await page.locator('.nf-armament small').filter({hasText:'+2 bolts'}).waitFor();
    assert.equal(await page.locator('.nf-armament button i').count(),5);
    if(phone)assert.equal(await page.locator('.nf-focus').count(),0);
    if(!phone)await page.keyboard.down('f');
    await page.waitForTimeout(180);
    await shot('splitter');
    if(!phone)await page.keyboard.up('f');
    if(phone)await use('Cruise on');
    else await page.keyboard.up('w');
    if(phone)await use('Dash right');
    else {await page.keyboard.press('a');await page.keyboard.press('a');}
    await page.locator('.ns-dash button:disabled').first().waitFor();
    await use('Pause');
    await use('Settings'); await use('Audio levels');
    for(const name of ['Engines','Weapons'])await page.getByRole('slider',{name}).press('ArrowLeft');
    await use(/Flight settings/);
    const toggle=button(/Combat slow motion/);
    assert.equal(await toggle.getAttribute('aria-pressed'),String(!phone));
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-pressed'),String(phone));
    await use('Resume flight');
    await use('Switch to first person');
    await page.waitForTimeout(650);
    await shot('cockpit');
    if(phone){
      await page.setViewportSize({width:844,height:390});
      await shot('landscape');
    }
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(phone?'Phone fallback passed':'Desktop passed');
  }
}finally{await browser.close()}
