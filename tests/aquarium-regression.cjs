const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const root=process.cwd();
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
 try{const p=fs.statSync(file).isDirectory()?path.join(file,'index.html'):file;res.setHeader('Content-Type',p.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream');res.end(fs.readFileSync(p))}catch{res.writeHead(404).end()}
});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
try{for(const engine of [chromium,webkit]){const browser=await engine.launch();try{
for(const width of [320,390,768,1440]){const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(base+'/Lernprogramme.html');assert.equal(await page.locator('a[href="farbatelier/aquarium/index.html"]').count(),1);
await page.goto(base+'/farbatelier/aquarium/index.html');
assert.equal(await page.evaluate(()=>data.length),44);
assert.equal(await page.evaluate(()=>data.every(q=>new Set(q.slice(1,5)).size===4&&q[5]&&(!q[6]||diagram(q[6]).length))),true);
for(const href of await page.locator('nav a').evaluateAll(a=>a.map(x=>x.href))){assert.equal((await page.request.get(href)).ok(),true)}
await page.selectOption('#count','44');await page.click('#solo');
for(let i=0;i<44;i++){assert.equal(await page.locator('.options button').count(),4);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
const correct=await page.evaluate(()=>round[idx][1]);await page.locator('.options button').filter({hasText:correct}).evaluateAll((buttons,c)=>{buttons.find(b=>b.textContent===c).click()},correct);
if(i===0){await page.reload();await page.getByRole('button',{name:'Gespeicherte Runde fortsetzen'}).click();assert.equal(await page.evaluate(()=>points[0]),1);assert.equal(await page.locator('#next').count(),1)}
await page.click('#next')}
assert.match(await page.locator('h2').innerText(),/44 von 44/);
await page.click('#restart');await page.selectOption('#count','12');await page.click('#team');
for(let i=0;i<12;i++){await page.evaluate(()=>answer(round[idx][idx%2?2:1]));await page.click('#next')}
assert.match(await page.locator('h2').innerText(),/Minka gewinnt/);await page.click('#again');assert.equal(await page.evaluate(()=>round.length),6);
await page.click('#theme');assert.equal(await page.evaluate(()=>document.body.classList.contains('dark')),true);assert.deepEqual(errors,[]);await page.close()
}}finally{await browser.close()}}}finally{server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
