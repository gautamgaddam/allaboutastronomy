import assert from 'node:assert/strict';
import {mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const out=await mkdtemp(join(tmpdir(),'scrapjaw-'));
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL,args:['--enable-unsafe-swiftshader']});
const errors=[];
const file=pathToFileURL(resolve('public/Scrapjaw.html')).href;
console.log(out);
async function open(width,height,touch=false){
 const page=await browser.newPage({viewport:{width,height},hasTouch:touch,offline:true,reducedMotion:touch?'reduce':'no-preference'});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
 page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 await page.goto(file);
 await page.waitForFunction(()=>ready&&s.clock>.18);
 return page;
}
try {
 const page=await open(1200,720);
 const snap=(name,p=page)=>p.screenshot({path:join(out,name+'.png')});
 assert.ok(await page.evaluate(()=>muted&&!s.active&&yard.details.length>2000));
 await snap('title');
 await page.mouse.move(601,360);
 await page.mouse.down({button:'left'});await page.mouse.down({button:'right'});
 await page.waitForFunction(()=>s.boost>.8&&s.locked&&s.scrap>0);
 await snap('locked');
 await page.mouse.up({button:'right'});await page.mouse.up({button:'left'});
 await page.waitForFunction(()=>!s.locked&&s.boost<.04);
 await page.mouse.down({button:'right'});await page.mouse.down({button:'left'});
 await page.waitForFunction(()=>input.boost&&input.fire);
 await page.mouse.up({button:'left'});
 await page.waitForFunction(()=>!input.boost&&input.fire);
 await page.mouse.up({button:'right'});
 await page.waitForFunction(()=>!input.fire);
 assert.equal(await page.evaluate(()=>s.rollTime),0);
 await page.keyboard.down('f');
 await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
 assert.equal(await page.evaluate(()=>input.keys.size),0);
 await page.keyboard.up('f');
 await page.mouse.click(602,361);
 await page.waitForFunction(()=>s.rollTime>0);
 await page.waitForFunction(()=>!s.rollTime);
 await page.keyboard.press('m');
 await page.waitForFunction(()=>audio?.ac.state==='running'&&!muted);
 await page.keyboard.press('m');
 await page.keyboard.press('Space');
 await page.waitForFunction(()=>s.pov>.994);
 await snap('pilot');
 await page.keyboard.press('Digit1');await page.waitForFunction(()=>s.over>.994);
 await snap('overhead');
 await page.keyboard.press('Digit2');await page.waitForFunction(()=>s.over<.006);
 await snap('chase');
 await page.keyboard.press('p');
 assert.ok(await page.evaluate(()=>paused));
 // Advance simulation synchronously. Keep RAF paused so timing is deterministic.
 const result=await page.evaluate(()=>{
   let seed=12345678,bumps=0,inside=0,locks=0;
   const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   s=newFlight();fillTargets();s.active=true;
   for(let n=0;n<60000;n++){
     if(n%64===0){
       input.x=random()*2-1;input.y=random()*1.5-.84;
       input.fire=random()>.22;input.boost=random()>.4;input.roll=random()>.65;
       s.view=1+Math.floor(random()*3);
     }
     const bump=s.bump,locked=s.locked;update(STEP);
     if(s.bump&&!bump)bumps++;
     if(s.locked&&!locked)locks++;
     if(solid(s.p,s.p,8))inside++;
     if(![...s.p,s.speed,s.bank,s.yaw,s.heat,s.fang].every(Number.isFinite)||s.heat<0||s.heat>8||s.p[1]<deck(s.p[0],s.p[2])+7.99||s.shots.length>26||s.bits.length>380)throw Error('Flight invariant failed at '+n);
   }
   return {seconds:Math.round(s.clock),bumps,locks,inside,scrap:s.scrap,webgl:gl.getError()};
 });
 console.log(result);
 assert.ok(result.bumps>0&&result.locks>0&&result.scrap>0&&result.seconds>=480);
 assert.equal(result.inside,0);assert.equal(result.webgl,0);
 await page.close();
 const mobile=await open(390,844,true);
 assert.ok(await mobile.evaluate(()=>reduced));
 await snap('phone',mobile);
 await mobile.locator('#view').tap();await mobile.waitForFunction(()=>s.pov>.99);
 await snap('portrait',mobile);
 const cdp=await mobile.context().newCDPSession(mobile);
 const send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
 const finger=(id,x,y)=>({id,x,y});
 const fingers=[finger(1,42,792),finger(2,343,792),finger(3,170,405)];
 await send('touchStart',fingers);
 fingers[2].x=217;await send('touchMove',fingers);
 await mobile.waitForFunction(()=>s.boost>.5&&input.fire&&input.x>.35&&s.heat>0);
 await send('touchEnd',[]);
 await mobile.waitForFunction(()=>!input.boost&&!input.fire&&!input.x);
 await mobile.touchscreen.tap(161,292);await mobile.touchscreen.tap(161,292);
 await mobile.waitForFunction(()=>s.rollTime>0);
 await mobile.setViewportSize({width:844,height:390});await mobile.waitForTimeout(850);
 await snap('landscape',mobile);
 await mobile.locator('#view').tap();await mobile.waitForFunction(()=>s.over>.99);
 await snap('touchmap',mobile);
 await mobile.setViewportSize({width:667,height:320});
 await mobile.locator('#pause').tap();
 assert.equal(await mobile.locator('section').evaluate(el=>el.scrollTop),0);
 await mobile.locator('#auto').tap();
 await mobile.locator('#resume').tap();
 assert.equal(await mobile.evaluate(()=>autoGuns),true);
 await mobile.close();assert.deepEqual(errors,[]);
 console.log('Passed offline browser, controls and touch checks');
}finally{await browser.close()}
