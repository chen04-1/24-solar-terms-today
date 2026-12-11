"""Read-only browser acceptance audit; requires websocket-client on PYTHONPATH."""
import base64, http.server, json, os, socket, subprocess, tempfile, threading, time, urllib.request
from pathlib import Path
import websocket
ROOT=Path(__file__).parent
os.chdir(ROOT)
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
site=f'http://127.0.0.1:{server.server_port}/'
sock=socket.socket();sock.bind(('127.0.0.1',0));port=sock.getsockname()[1];sock.close()
profile=tempfile.mkdtemp(prefix='solar-cdp-')
chrome=r'C:\Program Files\Google\Chrome\Application\chrome.exe'
proc=subprocess.Popen([chrome,'--headless=new','--disable-gpu','--no-sandbox',f'--remote-debugging-port={port}','--remote-allow-origins=*',f'--user-data-dir={profile}','about:blank'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(100):
        try:
            targets=json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json',timeout=1));break
        except Exception: time.sleep(.1)
    ws=websocket.create_connection(targets[0]['webSocketDebuggerUrl'],timeout=20, suppress_origin=True)
    counter=0; events=[]
    def send(method,params=None):
        global counter
        counter+=1;cid=counter;ws.send(json.dumps({'id':cid,'method':method,'params':params or {}}))
        while True:
            msg=json.loads(ws.recv())
            if msg.get('id')==cid:
                if 'error' in msg: raise RuntimeError(str(msg['error']))
                return msg.get('result',{})
            events.append(msg)
    def evaluate(expr,await_promise=False):
        result=send('Runtime.evaluate',{'expression':expr,'returnByValue':True,'awaitPromise':await_promise})
        if 'exceptionDetails' in result: raise RuntimeError(str(result['exceptionDetails']))
        return result.get('result',{}).get('value')
    def navigate(path):
        send('Page.navigate',{'url':site+path})
        for _ in range(100):
            time.sleep(.08)
            try:
                if evaluate("document.readyState==='complete' && location.href.includes("+json.dumps(path)+")"): break
            except Exception: pass
        time.sleep(.35)
    for method in ['Page.enable','Runtime.enable','Network.enable','Log.enable']: send(method)
    send('Emulation.setDeviceMetricsOverride',{'width':1440,'height':1000,'deviceScaleFactor':1,'mobile':False})
    navigate('index.html')
    results={}
    results['home']=evaluate("""(()=>{let d=document,s=d.querySelector('#explore'),cs=getComputedStyle(s);return {title:d.querySelector('#termName').textContent,date:d.querySelector('#todayDate').textContent,time:d.querySelector('#termTime').textContent,countdown:d.querySelector('#countdown').textContent,exhibit:d.querySelector('#exhibitName').textContent,images:[...s.querySelectorAll('img')].map(x=>({src:x.getAttribute('src'),loaded:x.complete&&x.naturalWidth>0})),link:d.querySelector('#cultureLink').getAttribute('href'),cardCount:d.querySelectorAll('.wall-card').length,today:[...d.querySelectorAll('.wall-card')].filter(c=>!c.querySelector('.wall-today').hidden).map(c=>c.querySelector('h3').textContent),grid:getComputedStyle(d.querySelector('.home-wall')).gridTemplateColumns.split(' ').length}})()""")
    results['homeInteraction']=evaluate("""(()=>{let d=document,first=d.querySelector('#termName').textContent;d.querySelector('#next').click();let next=d.querySelector('#termName').textContent,exhibit=d.querySelector('#exhibitName').textContent;d.querySelector('#prev').click();let back=d.querySelector('#termName').textContent;d.querySelector('#today').click();let today=d.querySelector('#termName').textContent;d.querySelector('#pause').click();let paused=d.querySelector('#pause').textContent;d.querySelector('#pause').click();return {first,next,exhibit,back,today,paused,resumed:d.querySelector('#pause').textContent}})()""")
    before=evaluate("document.querySelector('#countdown').textContent");time.sleep(1.3);after=evaluate("document.querySelector('#countdown').textContent");results['countdownChanges']=before!=after
    evaluate("document.documentElement.style.scrollBehavior='auto';document.querySelector('#explore').scrollIntoView({behavior:'instant'})")
    time.sleep(1.7)
    results['exhibitionVisual']=evaluate("""(()=>{let s=document.querySelector('#explore'),main=s.querySelector('.art-main'),detail=s.querySelector('.art-detail');return {visible:getComputedStyle(s).opacity,mainOpacity:getComputedStyle(main.parentElement).opacity,main:main.getBoundingClientRect().toJSON(),detail:detail.getBoundingClientRect().toJSON(),animationNames:s.querySelector('.art-particles').getAnimations().map(a=>a.animationName),cultureLink:s.querySelector('#cultureLink').getAttribute('href')}})()""")
    Path(tempfile.gettempdir(),'solar-exhibition-desktop.png').write_bytes(base64.b64decode(send('Page.captureScreenshot',{'format':'png'})['data']))
    phase1=evaluate("document.querySelector('.art-particles').getAnimations()[0]?.currentTime??null");time.sleep(.6);phase2=evaluate("document.querySelector('.art-particles').getAnimations()[0]?.currentTime??null");results['exhibitionAnimation']={'first':phase1,'second':phase2,'advanced':phase1 is not None and phase2 is not None and phase2>phase1,'finalOpacity':evaluate("getComputedStyle(document.querySelector('#explore')).opacity")}
    evaluate("document.querySelector('.band').scrollIntoView({behavior:'instant'})");time.sleep(1.6)
    Path(tempfile.gettempdir(),'solar-wall-desktop.png').write_bytes(base64.b64decode(send('Page.captureScreenshot',{'format':'png'})['data']))
    results['wall']=evaluate("""(async()=>{let cards=[...document.querySelectorAll('.wall-card')];let images=await Promise.all(cards.map(c=>new Promise(res=>{let i=new Image();i.onload=()=>res(i.naturalWidth>0);i.onerror=()=>res(false);i.src=c.querySelector('img').src})));let data=cards.map((c,i)=>({i,name:c.querySelector('h3').textContent,en:c.querySelector('.wall-english').textContent,image:c.querySelector('img').getAttribute('src'),href:c.getAttribute('href'),season:c.dataset.season,ok:images[i]}));let filter={};for(let b of document.querySelectorAll('.wall-filters button')){b.click();filter[b.textContent]=cards.filter(c=>!c.hidden).length}document.querySelector('.wall-locate').click();return {data,filter,restored:cards.filter(c=>!c.hidden).length}})()""",True)
    # Exercise every scene link in the real browser; wait for each page's script and image.
    details=[]
    for i in range(24):
        navigate(f'seasons.html?term={i}')
        details.append(evaluate("""(()=>({name:document.querySelector('#termName').textContent,index:Number(document.querySelector('#particles').dataset.scene),date:document.querySelector('.scene-term-date')?.textContent||'',description:document.querySelector('#description')?.textContent||'',culture:document.querySelector('#termCulture')?.textContent||'',image:document.querySelector('.visual-layer.visible')?.style.backgroundImage||''}))()"""))
    results['details']=details
    results['nav']={}
    for path in ['index.html','calendar.html','seasons.html','culture.html','about.html']:
        navigate(path)
        results['nav'][path]=evaluate("""(()=>({title:document.title,links:[...document.querySelectorAll('header nav a')].map(a=>a.getAttribute('href')),footer:!!document.querySelector('footer')}))()""")
    navigate('calendar.html');evaluate("document.documentElement.style.scrollBehavior='auto';document.querySelector('.calendar-layout').scrollIntoView({behavior:'instant'})");time.sleep(1.2)
    before=evaluate("getComputedStyle(document.querySelector('.instrument-pointer')).transform");evaluate("document.querySelectorAll('#wheel button')[0].click()");time.sleep(.2)
    middle=evaluate("getComputedStyle(document.querySelector('.instrument-pointer')).transform");time.sleep(.9)
    end=evaluate("getComputedStyle(document.querySelector('.instrument-pointer')).transform");results['pointerAnimation']={'before':before,'middle':middle,'end':end,'interpolated':before!=middle and middle!=end}
    Path(tempfile.gettempdir(),'calendar-instrument-desktop.png').write_bytes(base64.b64decode(send('Page.captureScreenshot',{'format':'png'})['data']))
    evaluate("document.querySelector('#timeline').scrollIntoView({behavior:'instant'})");time.sleep(1.2)
    Path(tempfile.gettempdir(),'calendar-tiles-desktop.png').write_bytes(base64.b64decode(send('Page.captureScreenshot',{'format':'png'})['data']))
    navigate('culture.html?term=20#selected-culture')
    results['culture']=evaluate("""(()=>{let d=document;let box=d.querySelector('#selected-culture');let form=d.querySelector('#quiz');form.querySelector('[value=b]').checked=true;form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));return {selected:box?.textContent||'',quiz:d.querySelector('#quizResult').textContent,form:!!d.querySelector('#feedback')}})()""")
    send('Emulation.setDeviceMetricsOverride',{'width':375,'height':812,'deviceScaleFactor':1,'mobile':True})
    results['mobile']={}
    for path in ['index.html','calendar.html','seasons.html','culture.html','about.html']:
        navigate(path)
        results['mobile'][path]=evaluate("""(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,menu:!!document.querySelector('.menu')&&getComputedStyle(document.querySelector('.menu')).display!=='none',columns:document.querySelector('.home-wall')?getComputedStyle(document.querySelector('.home-wall')).gridTemplateColumns.split(' ').length:null}))()""")
        if path=='index.html':
            evaluate("document.documentElement.style.scrollBehavior='auto';document.querySelector('#explore').scrollIntoView({behavior:'instant'})");time.sleep(1.6)
            Path(tempfile.gettempdir(),'solar-exhibition-mobile.png').write_bytes(base64.b64decode(send('Page.captureScreenshot',{'format':'png'})['data']))
    errors=[];bad=[]
    for e in events:
        if e.get('method')=='Runtime.exceptionThrown':errors.append(e['params']['exceptionDetails'].get('text','exception'))
        if e.get('method')=='Log.entryAdded' and e['params']['entry'].get('level')=='error':errors.append(e['params']['entry'].get('text',''))
        if e.get('method')=='Network.responseReceived' and e['params']['response']['status']>=400:bad.append({'url':e['params']['response']['url'],'status':e['params']['response']['status']})
        if e.get('method')=='Network.loadingFailed' and not e['params'].get('canceled'):bad.append({'error':e['params'].get('errorText'),'type':e['params'].get('type')})
    results['consoleErrors']=list(dict.fromkeys(errors));results['networkErrors']=[dict(t) for t in {tuple(sorted(x.items())) for x in bad}]
    out=Path(tempfile.gettempdir())/'solar-acceptance-results.json';out.write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8');print(out)
    print(json.dumps({'home':results['home'],'homeInteraction':results['homeInteraction'],'countdownChanges':results['countdownChanges'],'wallFilter':results['wall']['filter'],'details':len(details),'mobile':results['mobile'],'consoleErrors':results['consoleErrors'],'networkErrors':results['networkErrors']},ensure_ascii=True))
finally:
    proc.terminate();server.shutdown()
