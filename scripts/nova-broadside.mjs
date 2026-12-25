import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});
try{
  for(const basic of [false,true]){
    const page=await browser.newPage({viewport:{width:960,height:540},reducedMotion:basic?'reduce':'no-preference'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
    page.setDefaultTimeout(12000);
    await page.addInitScript(()=>{
      window.cues=[];
      const start=AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start=function(...args){
        if(Math.abs(this.buffer?.duration-7)<.05)window.cues.push(args[1]);
        return start.apply(this,args);
      };
    });
    const url=new URL(process.argv[2]||'http://localhost:4186/game/');
    if(basic)url.searchParams.set('graphics','compat');
    await page.goto(url.href);
    const press=name=>page.getByRole('button',{name,exact:true}).click();
    await press('Start campaign');await press('Skip scene');await press('Begin mission');
    await page.waitForTimeout(400);
    await press('Launch missiles');
    await page.keyboard.down('f');
    await page.waitForTimeout(450);
    await page.screenshot({path:'/tmp/nova-salvo-'+basic+'.png'});
    await page.waitForTimeout(800);
    await page.keyboard.up('f');
    const cues=await page.evaluate(()=>window.cues);
    console.log({basic,cues,errors});
    assert.deepEqual(errors,[]);
    assert.ok(cues.includes(0)&&cues.includes(2));
    await page.close();
  }
}finally{await browser.close()}
