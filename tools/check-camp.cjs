// Run with bundled Playwright: node tools/check-camp.cjs <playwright module path>
const {chromium}=require(process.argv[2]||'playwright');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
  const output=path.resolve(__dirname,'../docs/camp-qa');fs.mkdirSync(output,{recursive:true});
  const browser=await chromium.launch({headless:true,channel:'msedge'});
  const results=[];const errors=[];
  function assert(ok,message){if(!ok)throw Error(message);results.push(message);}
  for(const [width,height] of [[1440,1000],[768,1024],[390,844]]){
    const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<1000});
    const page=await context.newPage();
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    page.on('requestfailed',r=>errors.push(r.url()));
    page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
    await page.goto('http://127.0.0.1:8643/camp.html');
    await page.screenshot({path:path.join(output,`${width}-overview.png`)});
    const answers=[1,1,1,1,0,1];
    for(let i=0;i<6;i++){
      await page.locator('#mission-nav button').nth(i).click();
      assert(await page.locator('#mission-title').isVisible(),`${width}: mission ${i+1} visible`);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width}: mission ${i+1} no horizontal overflow`);
      const wrong=(answers[i]+1)%3;await page.locator('[data-answer]').nth(wrong).click();
      assert((await page.locator('#answer-result').innerText()).length>10,`${width}: mission ${i+1} wrong feedback`);
      await page.locator('[data-answer]').nth(answers[i]).click();
      await page.locator('#mission').screenshot({path:path.join(output,`${width}-mission-${i+1}.png`),style:'.masthead{visibility:hidden}'});
    }
    assert((await page.locator('#progress').innerText()).includes('6 / 6'),`${width}: all six correct`);
    await page.locator('#mission-nav button').nth(2).click();
    await page.locator('#air-state').selectOption('blocked');await page.locator('#air-check').click();
    assert((await page.locator('#air-result').innerText()).includes('不足'),`${width}: air explanation`);
    await page.locator('#rain').check();
    assert((await page.locator('#mission').innerText()).includes('全程不燃燒'),`${width}: rain fire alternative`);
    await page.locator('#mission-nav button').nth(3).click();await page.locator('#water-case').selectOption('different');await page.locator('#water-check').click();
    assert((await page.locator('#water-result').innerText()).includes('不能直接'),`${width}: unfair water comparison`);
    await page.locator('#mission-nav button').nth(4).click();await page.locator('#shelter-check').click();
    assert((await page.locator('#shelter-result').innerText()).includes('尚缺'),`${width}: missing shelter checks`);
    for(const el of await page.locator('[data-shelter]').all())await el.check();await page.locator('#shelter-check').click();
    assert((await page.locator('#shelter-result').innerText()).includes('四項'),`${width}: shelter plan checks`);
    await page.locator('#mission-nav button').nth(2).click();
    assert(await page.locator('#air-state').inputValue()==='blocked',`${width}: state survives navigation and rain toggle`);
    await page.locator('#retry').click();assert((await page.locator('#progress').innerText()).includes('5 / 6'),`${width}: retry clears own result`);
    await page.locator('#rain').uncheck();
    await page.locator('#mission-nav button').first().click();
    await page.locator('#mission-nav button').first().focus();await page.keyboard.press('Tab');
    assert(await page.locator('#mission-nav button').nth(1).evaluate(e=>e===document.activeElement),`${width}: keyboard navigation`);
    await page.screenshot({path:path.join(output,`${width}-workspace.png`),fullPage:false});
    if(width===1440){
      await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
      assert(await page.locator('.print-records section').count()===6,'Print contains six records');
      await page.pdf({path:path.join(output,'camp-print.pdf'),format:'A4',printBackground:true});
    }
    page.once('dialog',d=>d.accept());await page.locator('#reset').click();
    assert((await page.locator('#progress').innerText()).includes('0 / 6'),`${width}: full reset`);
    // Regression: original page and new entry point, local links and anchor targets.
    await page.goto('http://127.0.0.1:8643/');await page.waitForTimeout(1000);
    assert(await page.locator('.hero-actions a[href="camp.html"]').count()===1,`${width}: original home camp entry`);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width}: original home no overflow`);
    await page.screenshot({path:path.join(output,`${width}-original-home.png`)});
    const anchors=await page.locator('[id]').evaluateAll(es=>es.map(e=>e.id));
    for(const id of ['compass-lab','fire-lab','water-filter-deck','emergency'])assert(anchors.includes(id),`Original target #${id}`);
    await context.close();
  }
  fs.writeFileSync(path.join(output,'results.json'),JSON.stringify({results,errors},null,2));
  if(errors.length)console.error(JSON.stringify(errors));
  assert(errors.length===0,`No console, network or page errors (${errors.length})`);
  console.log(JSON.stringify({passed:results.length,errors,output}));await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
