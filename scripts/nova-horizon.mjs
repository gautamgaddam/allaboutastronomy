import assert from 'node:assert/strict';
const url=new URL(process.argv[2]||'http://localhost:4186/game/');
assert.ok(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE);
const browser=await chromium.launch({channel:'chrome'});
try{
for(const [width,height,chapter] of [[844,390,0],[844,390,2],[844,390,6],[390,844,0],[1280,760,0]]){
 const page=await browser.newPage({viewport:{width,height},isMobile:width<900,hasTouch:width<900});
 const errors=[];
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(10000);
 await page.addInitScript(n=>localStorage.setItem('nova-frontier-progress-v1',JSON.stringify({started:true,unlocked:n,ship:'spectre'})),chapter);
 await page.goto(url.href);
 const button=name=>page.getByRole('button',{name,exact:true});
 const snap=async name=>page.screenshot({path:'/tmp/hz-'+name+width+'-'+chapter+'.png'});
 await button('Continue mission').waitFor();await snap('start');
 await button('Continue mission').click();await button('Skip scene').click();await button('Begin mission').click();
 await page.waitForTimeout(700);await snap('flight');
 if(!chapter){
   assert.equal(await page.locator('.vx-integrity').getAttribute('data-show'),'false');
   await button('Launch missiles').click();
   await page.locator('.vm-kill').waitFor();
   await snap('hit');
   await page.waitForFunction(()=>document.querySelector('.vx-score').textContent.includes('1/3')||document.querySelector('.vx-score').textContent.includes('2/3'));
 }
 if(chapter===6){
 await page.waitForFunction(()=>document.querySelector('.vx-integrity').dataset.show==='true',{},{timeout:20000});await page.waitForTimeout(200);await snap('damage');
 }
 assert.deepEqual(errors,[]);
 console.log(width,chapter,'ok');await page.close();
}
}finally{await browser.close()}
