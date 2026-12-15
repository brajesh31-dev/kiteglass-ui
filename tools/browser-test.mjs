import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
  const slugs=['bridle-pad','gust-limit','line-reel'];
  const tags=slugs.map(slug=>'kiteglass-'+slug);
  const frames=[];
  for(const cfg of [{width:1024,height:840,reducedMotion:'no-preference'},{width:390,height:840,reducedMotion:'reduce',hasTouch:true}]){
    const page=await browser.newPage({viewport:{width:cfg.width,height:cfg.height},reducedMotion:cfg.reducedMotion,hasTouch:Boolean(cfg.hasTouch)});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
    assert.equal((await page.goto(origin+'/')).status(),200);
    for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    for(const slug of slugs){
      const tag='kiteglass-'+slug;
      assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
      const el=page.locator(tag), art=el.locator('svg');
      await art.waitFor();
      assert.deepEqual(await page.evaluate(ts=>ts.filter(k=>customElements.get(k)),tags),[tag]);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.evaluate(()=>{window.events=[];document.addEventListener('kiteglass-change',e=>events.push({detail:e.detail,target:e.target.localName,bubbles:e.bubbles,composed:e.composed}));});
      if(slug==='bridle-pad'){
        const focus=el.getByRole('combobox',{name:'Bridle anchor'});
        const point=(x,y)=>art.evaluate((svg,[x,y])=>{const p=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM());return {x:p.x,y:p.y};},[x,y]);
        const payload=(anchor,x,y)=>({detail:{anchor,x:Math.round(x/646*100),y:Math.round(y/307*100)},target:tag,bubbles:true,composed:true});
        const event=()=>page.evaluate(()=>events.at(-1));
        if(cfg.hasTouch){
          const session=await page.context().newCDPSession(page);
          const start=await point(323,158),target=await point(323,234);
          await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});
          for(let i=1;i<=8;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:start.x,y:start.y+(target.y-start.y)*i/8}]});
          assert.equal(await el.locator('[data-seat=steady]').getAttribute('data-ready'),'');
          assert.equal(await el.evaluate(e=>e.value),'neutral','preview is not committed');
          await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
          await session.detach();
          assert.equal(await focus.inputValue(),'steady');assert.deepEqual(await event(),payload('steady',323,234));
          assert.equal(await el.locator('.peg').getAttribute('transform'),'translate(323 234) rotate(0)');
        }else{
          await el.evaluate(e=>{
            const root=e.shadowRoot, peg=root.querySelector('.peg'), paper=root.querySelector('.paper'), halo=root.querySelector('.halo');
            window.stages=[];
            const observer=new MutationObserver(()=>stages.push([peg.getAttribute('transform'),paper.getAttribute('transform'),+halo.getAttribute('opacity')]));
            observer.observe(peg,{attributes:true});setTimeout(()=>observer.disconnect(),970);
          });
          if(process.env.KITE_QA)frames.push(await art.screenshot());
          await focus.focus();await focus.press('ArrowDown');await focus.press('Enter');
          assert.equal(await focus.inputValue(),'lift');
          assert.deepEqual(await event(),payload('lift',323,79));
          if(process.env.KITE_QA){await page.waitForTimeout(225);frames.push(await art.screenshot());}
          await page.waitForTimeout(860);
          const stages=await page.evaluate(()=>stages);
          const y=sample=>Number(sample[0].match(/translate\([-+\d.e]+ ([-+\d.e]+)/)[1]);
          assert(stages.some(s=>y(s)>161),'peg takes up against travel first');
          assert(stages.some(s=>y(s)<77),'peg rebounds before settling');
          assert(stages.some(s=>s[2]>.67),'contact glint arrives after travel');
          assert(stages.some(s=>{const a=Number(s[1].match(/translate\([-+\d.e]+ ([-+\d.e]+)/)[1]);return y(s)<135 && 158-y(s)-Math.abs(a)/.071>9;}),'paper lags the peg');
          assert.equal(await el.locator('.peg').getAttribute('transform'),'translate(323 79) rotate(0)');
          if(process.env.KITE_QA)frames.push(await art.screenshot());
          const lift=await point(323,79),port=await point(200,157);
          await page.mouse.move(lift.x,lift.y);await page.mouse.down();await page.mouse.move(port.x,port.y,{steps:8});
          assert.equal(await el.locator('[data-seat=port]').getAttribute('data-ready'),'');
          assert.equal(await el.evaluate(e=>e.value),'lift','target remains only a preview while dragging');
          await page.mouse.up();assert.deepEqual(await event(),payload('port',200,157));
          await page.waitForTimeout(490);
          const miss=await point(376,202);
          await page.mouse.move(port.x,port.y);await page.mouse.down();await page.mouse.move(miss.x,miss.y,{steps:6});await page.mouse.up();
          assert.equal(await el.evaluate(e=>e.value),'port');assert.equal(await page.evaluate(()=>events.length),2);
          await page.waitForTimeout(520);
          await el.locator('.surface').evaluate(node=>node.addEventListener('pointerdown',e=>{window.pid=e.pointerId;},{once:true}));
          const center=await point(323,158);
          await page.mouse.move(port.x,port.y);await page.mouse.down();await page.mouse.move(center.x,center.y,{steps:6});
          const pointerId=await page.evaluate(()=>window.pid);
          await el.locator('.surface').dispatchEvent('pointercancel',{pointerId});
          await page.mouse.up();
          assert.equal(await el.evaluate(e=>e.value),'port');assert.equal(await page.evaluate(()=>events.length),2);
        }
        const count=await page.evaluate(()=>events.length);
        await el.evaluate(e=>e.value='neutral');assert.equal(await page.evaluate(()=>events.length),count);
      }
      if(slug==='gust-limit'){
        const slider=el.getByRole('slider',{name:'Gust alert threshold'});
        await slider.focus();await slider.press('Home');
        assert.equal(await slider.getAttribute('aria-valuetext'),'0 out of 100');
        assert.equal(await el.locator('[data-alert]').count(),4);
        assert.deepEqual((await page.evaluate(()=>events))[0].detail,{limit:0,above:[18,34,57,83]});
      }
      if(slug==='line-reel'){
        const wind=el.getByRole('button',{name:'Wind 5 m'});
        if(cfg.hasTouch)await wind.tap();else{await wind.focus();await wind.press('Enter');}
        assert.equal(await el.locator('.coils [data-wound]').count(),5);
        assert.deepEqual((await page.evaluate(()=>events))[0].detail,{meters:25});
        if(cfg.reducedMotion==='reduce')assert.equal(await el.locator('.guide').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
      }
    }
    await page.goto(origin+'/examples/workshop-card/');
    const settings=page.locator('#settings');
    assert.match(await settings.textContent(),/Socket Neutral · Demo threshold 53 · Reel display 20 m/);
    const select=page.locator('kiteglass-bridle-pad').locator('select');
    await select.selectOption('lift');
    assert.match(await settings.textContent(),/Socket Lift · Demo threshold 53 · Reel display 20 m/);
    await page.locator('kiteglass-line-reel').getByRole('button',{name:'Wind 5 m'}).click();
    assert.match(await settings.textContent(),/Socket Lift · Demo threshold 53 · Reel display 25 m/);
    await page.evaluate(()=>{window.cardEvents=0;document.addEventListener('kiteglass-change',()=>window.cardEvents++)});
    await page.getByRole('button',{name:'Restore sample'}).click();
    assert.match(await settings.textContent(),/Socket Neutral · Demo threshold 53 · Reel display 20 m/);
    assert.equal(await page.evaluate(()=>window.cardEvents),0);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.deepEqual(errors,[]);
    console.log('Kiteglass '+cfg.width+' px ('+cfg.reducedMotion+'): gallery + 3 routes, native input, real 2D snap/rollback, motion stages and event parity');
    await page.close();
  }
  if(process.env.KITE_QA){
    const page=await browser.newPage({viewport:{width:1480,height:480}});
    const labels=['Neutral · untouched','Peg travels · tissue lags','Lift · seated'];
    await page.setContent('<style>*{box-sizing:border-box}body{margin:0;padding:30px;background:#43372d;color:#fff1d2;font:18px/1.45 system-ui}main{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}figure{margin:0;padding:9px;background:#625043;border:1px solid #b98d6b;border-radius:14px}img{width:100%;border-radius:9px;display:block}figcaption{margin:7px 4px;color:#f8debd}h1,p{margin:.3em 0 .8em}</style><h1>Kiteglass · bridle placement study</h1><p>Real Chromium frames after moving the native select from Neutral to Lift.</p><main>'+frames.map((b,i)=>'<figure><img src="data:image/png;base64,'+b.toString('base64')+'"><figcaption>'+labels[i]+'</figcaption></figure>').join('')+'</main>');
    await page.screenshot({path:process.env.KITE_QA,fullPage:true});
  }
}finally{await browser?.close();server.close();}
