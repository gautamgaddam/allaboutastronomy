import {networkInterfaces} from 'node:os';
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const url=new URL(process.argv[2]||'http://localhost:4186/game/');
assert.ok(['localhost','127.0.0.1','[::1]'].includes(url.hostname)||
  Object.values(networkInterfaces()).flat().some(n=>n.address===url.hostname));
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL});
try{
  for(const [width,height,touch] of [[1280,800,false],[844,390,true],[667,375,true],[390,844,true]]){
    const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});
    const errors=[],models=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.url().endsWith('.glb'))models.push(r.status())});
    p.setDefaultTimeout(6000);
    const btn=name=>p.getByRole('button',{name});
    const use=name=>touch?btn(name).tap():btn(name).click();
    await p.goto(url.href);
    await use(/Start campaign/);
    await use('Skip scene');
    await p.getByLabel('Primary',{exact:true}).selectOption('Rotary');
    await p.getByLabel('Missiles',{exact:true}).selectOption('Salvo');
    await use('Begin mission');
    await btn('Launch missiles').waitFor();
    await p.waitForTimeout(350);
    const covered=await p.evaluate(()=>[...document.querySelectorAll('.vm-actions button,.va-payload button,.ns-dash button')].filter(b=>{
      const r=b.getBoundingClientRect();
      return r.width&&!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }).map(b=>b.innerText));
    console.log(width,'covered',covered,'models',models);
    await p.screenshot({path:'/tmp/helion-'+width+'.png'});
    if(touch)await use('Launch missiles');
    else {await p.keyboard.down('m');await p.waitForTimeout(420);await p.keyboard.up('m');}
    await btn('Launch missiles').locator('span').filter({hasText:'5'}).waitFor();
    if(touch)await use('Pause');
    await use('Deploy Flares');
    if(touch){
      await use('Pause');
      assert.ok(await btn('Deploy Flares').isDisabled());
      await btn('Edit controls').waitFor();
    }else{
      await btn('Deploy Flares').filter({hasText:/[0-9]s/}).waitFor();
      await use('Pause');
    }
    await use('Resume flight');
    assert.deepEqual(covered,[]);assert.deepEqual(errors,[]);
    assert.ok(models.includes(200));
    await p.close();
  }
  // Exercise a later formation without touching the player's save.
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const errors=[],models=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.url().endsWith('.glb')&&r.status()===200)models.push(r.url().split('/').pop())});
  await p.addInitScript(()=>localStorage.setItem('nova-frontier-progress-v1',JSON.stringify({started:true,unlocked:6,ship:'spectre'})));
  p.setDefaultTimeout(15000);
  await p.goto(url.href);
  const tap=name=>p.getByRole('button',{name}).tap();
  await tap(/Continue mission/);await tap('Skip scene');
  await p.getByLabel('Primary',{exact:true}).selectOption('Laser');
  await tap('Begin mission');
  await p.locator('.va-command').waitFor();
  await p.waitForTimeout(700);
  await p.screenshot({path:'/tmp/helion-fleet.png'});
  console.log('Fleet',models,errors);
  assert.ok(models.includes('command-6.glb')&&models.includes('warden.glb'));
  assert.deepEqual(errors,[]);
}finally{await browser.close()}
