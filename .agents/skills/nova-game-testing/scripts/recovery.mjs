import assert from 'node:assert/strict';
import {mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=new URL(process.argv[2]||'http://localhost:5173/game');
assert.ok(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const folder=await mkdtemp(join(tmpdir(),'voidroit-yard-'));
console.log(folder);
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL,args:['--enable-unsafe-swiftshader']});
try{
  for(const phone of [false,true]){
    const page=await browser.newPage({viewport:phone?{width:844,height:390}:{width:1366,height:768},hasTouch:phone});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const press=async name=>{
      const b=page.getByRole('button',{name});
      await (phone?b.tap():b.click());
    };
    const shot=name=>page.screenshot({path:join(folder,(phone?'touch':'web')+'-'+name+'.png')});
    await page.goto(url.href);
    await page.getByRole('button',{name:'Start campaign'}).waitFor();
    await shot('hangar');
    await press('Start campaign');
    await press('Skip scene');
    await press('Begin mission');
    if(phone){
      await page.getByRole('button',{name:'Fire',exact:true}).hover();
      await page.mouse.down();
    }else await page.keyboard.down('f');
    await page.waitForFunction(()=>Number(document.querySelector('.nf-speed b')?.textContent)>25);
    await shot('launch');
    await page.waitForFunction(()=>localStorage.getItem('voidroit-stage-v1-0'));
    if(phone)await page.mouse.up();else await page.keyboard.up('f');
    await press('Pause');
    await page.reload();
    await press(/Start campaign|Continue mission/);
    await press(/Resume checkpoint/);
    await page.locator('.nf-objective',{hasText:/Tidewatch/}).waitFor();
    await shot('restored');
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(phone?'Touch recovery passed':'Desktop recovery passed');
  }
}finally{await browser.close()}
