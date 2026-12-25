import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=process.argv[2]||'http://localhost:4186/game/';
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});
try {
  for(const [width,height,motion] of [[844,390,true],[667,375,false],[390,844,false]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.setDefaultTimeout(12000);
    if(motion)await page.addInitScript(()=>Object.defineProperty(DeviceOrientationEvent,'requestPermission',{value:async()=> 'granted'}));
    if(!motion)await page.addInitScript(()=>Object.defineProperty(window,'DeviceOrientationEvent',{value:undefined}));
    await page.goto(url);
    const button=name=>page.getByRole('button',{name,exact:true});
    await button('Start campaign').tap();
    await button('Skip scene').tap();
    await button('Begin mission').tap();
    await page.locator('.vm-actions').waitFor();
    assert.equal(await page.locator('.vm-actions button').count(),3);
    assert.equal(await page.locator('.nf-stick,.ns-dash,.nf-left-controls').count(),0);
    await page.screenshot({path:'/tmp/voidroit-mobile-'+width+'.png'});
    const boost=button('Boost');
    const b=await boost.boundingBox();
    await page.mouse.move(b.x+b.width/2,b.y+b.height/2);
    await page.mouse.down();
    await page.waitForFunction(()=>Number(document.querySelector('.vm-boost progress').value)<97);
    await page.mouse.up();
    await button('Launch missiles').tap();
    await page.waitForFunction(()=>document.querySelector('.vm-missile span').textContent==='5');
    const fire=await button('Fire').boundingBox();
    await page.mouse.move(fire.x+fire.width/2,fire.y+fire.height/2);
    await page.mouse.down();
    await page.waitForTimeout(850);
    await page.mouse.up();
    await button('Pause').tap();
    if(motion)await button('Enable tilt steering').tap();
    await button('Resume flight').tap();
    if(motion){
      await page.evaluate(()=>{
        const send=(beta,gamma)=>dispatchEvent(new DeviceOrientationEvent('deviceorientation',{beta,gamma}));
        send(0,0);
        setTimeout(()=>send(0,24),80);
      });
      await page.getByText('Tilt steering',{exact:true}).waitFor();
      const node=page.locator('.nf-radar .hostile').first();
      const position=await node.evaluate(el=>el.style.transform);
      await page.waitForTimeout(450);
      assert.notEqual(await node.evaluate(el=>el.style.transform),position);
      await page.getByText('Drag to steer',{exact:true}).waitFor();
      await page.setViewportSize({width:390,height:844});
      assert.equal(await page.locator('.vm-actions button').count(),3);
    }
    assert.deepEqual(errors,[]);
    console.log(width+'×'+height+' controls passed');
    await page.close();
  }
}finally{await browser.close();}
