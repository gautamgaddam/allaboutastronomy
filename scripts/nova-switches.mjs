import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});
try{
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(11000);
  await page.addInitScript(()=>{
    Object.defineProperty(window,'DeviceOrientationEvent',{value:undefined});
    Object.defineProperty(DeviceMotionEvent,'requestPermission',{value:async()=> 'granted'});
    window.sounds=[];
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
      if(this.buffer)window.sounds.push([this.buffer.duration,this.loop,this.context.state,...args]);
      return start.apply(this,args);
    };
  });
  const tap=name=>page.getByRole('button',{name,exact:true}).tap();
  await page.goto(process.argv[2]||'http://localhost:4186/game/');
  await tap('Start campaign');await tap('Skip scene');await tap('Begin mission');
  await page.waitForFunction(()=>sounds.some(([s,loop])=>s>59&&loop));
  await page.waitForFunction(()=>sounds.some(([s,loop,state,,offset,duration])=>s>59&&!loop&&state==='running'&&offset===0&&duration===4));
  await tap('Pause');await tap('Enable tilt steering');await tap('Resume flight');
  await page.evaluate(()=>{
    const gravity={x:0,y:0,z:9.8};
    window.sendGravity=setInterval(()=>window.dispatchEvent(new DeviceMotionEvent('devicemotion',{accelerationIncludingGravity:gravity})),50);
  });
  await page.getByText('Tilt steering',{exact:true}).waitFor();
  await tap('Pause');
  await page.getByLabel('Missile pattern').selectOption('Pincer');
  await tap('Precision · 38%');
  await tap('Edit controls');await tap('Mirror');await tap('Save');await tap('Resume flight');
  const x=async name=>(await page.getByRole('button',{name,exact:true}).boundingBox()).x;
  assert.ok(await x('Fire')<await x('Boost'));
  await page.locator('.vm-missile').filter({hasText:'Pincer'}).waitFor();
  await page.evaluate(()=>clearInterval(window.sendGravity));
  await page.getByText('Drag to steer',{exact:true}).waitFor();
  const clicks=()=>page.evaluate(()=>sounds.filter(([s])=>s<.2).length);
  const before=await clicks();
  await tap('Fire');await page.waitForTimeout(250);
  assert.equal(await clicks(),before+1);
  await page.screenshot({path:'/tmp/void-switches.png'});
  const starts=await page.evaluate(()=>sounds.filter(([s,loop])=>s>59&&loop));
  assert.equal(starts.length,1);
  assert.equal(await page.evaluate(()=>sounds.filter(([s,loop,,,offset])=>s>59&&!loop&&offset===0).length),1);
  assert.deepEqual(errors,[]);
  console.log('One score loop, click, motion fallback, stale sensor, gear, Pincer and mirror passed.');
}finally{await browser.close()}
