import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});
try{
  for(const width of [1280,667,390]){
    const phone=width<900;
    const page=await browser.newPage({viewport:{width,height:width===667?375:820},hasTouch:phone,isMobile:phone});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.setDefaultTimeout(15000);
    await page.goto(process.argv[2]||'http://localhost:4186/game/',{waitUntil:'domcontentloaded'});
    const button=name=>page.getByRole('button',{name,exact:true});
    await button('Start campaign').waitFor();
    assert.equal(await page.getByLabel('Difficulty',{exact:true}).inputValue(),'extreme');
    await button('Start campaign').click();
    await button('Skip scene').click();
    await page.getByLabel('Primary',{exact:true}).selectOption('Trident');
    await page.getByLabel('Missiles',{exact:true}).selectOption('Skylance');
    await button('Begin mission').click();
    await button('Pause').waitFor();
    await page.keyboard.down('f');
    await page.waitForTimeout(600);
    await page.keyboard.up('f');
    await page.screenshot({path:'/tmp/extreme-'+width+'.png'});
    assert.deepEqual(errors,[]);
    console.log(width,'Extreme Trident Skylance OK');
    await page.close();
  }
}finally{await browser.close()}
