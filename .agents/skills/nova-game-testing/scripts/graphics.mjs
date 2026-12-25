import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=new URL(process.argv[2]||'http://localhost:5173/game/');
assert.ok(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});
try{
  for(const basic of [true,false]){
    const page=await browser.newPage(basic?{viewport:{width:844,height:390},hasTouch:true}:{});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(10000);
    await page.goto(basic?new URL('?graphics=compat',url).href:url.href);
    const click=name=>page.getByRole('button',{name}).click();
    if(basic)await page.locator('.nh-still').waitFor();
    await click(/Start campaign/);
    await click('Skip scene');
    await click('Begin mission');
    const world=page.locator('.nf-world');
    if(!basic)await world.evaluate(c=>c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
    await page.waitForFunction(()=>{
      const c=document.querySelector('.nf-world'),ctx=c?.getContext('2d');
      if(!ctx)return false;
      const pixels=ctx.getImageData(0,0,c.width,c.height).data;
      for(let i=0;i<pixels.length;i+=400)if(pixels[i]+pixels[i+1]+pixels[i+2]>150)return true;
      return false;
    });
    await click('Pause');
    await click('Resume flight');
    assert.deepEqual(errors,[]);
    console.log(basic?'Landscape basic launch passed':'Live WebGL loss recovery passed');
    await page.close();
  }
}finally{await browser.close()}
