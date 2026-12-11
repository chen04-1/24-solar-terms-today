"""Measure homepage animation with Chrome DevTools; requires websocket-client."""
import base64,http.server,json,os,socket,subprocess,tempfile,threading,time,urllib.request
from pathlib import Path
import websocket
root=Path(__file__).parent;os.chdir(root)
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start()
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close();profile=tempfile.mkdtemp(prefix='snow-audit-')
proc=subprocess.Popen([r'C:\Program Files\Google\Chrome\Application\chrome.exe','--headless=new','--disable-gpu','--no-sandbox',f'--remote-debugging-port={port}','--remote-allow-origins=*',f'--user-data-dir={profile}','about:blank'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 for _ in range(100):
  try: target=json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json',timeout=1))[0];break
  except Exception: time.sleep(.1)
 ws=websocket.create_connection(target['webSocketDebuggerUrl'],timeout=20,suppress_origin=True);seq=0;events=[]
 def call(method,params=None):
  global seq
  seq+=1; n=seq;ws.send(json.dumps({'id':n,'method':method,'params':params or {}}))
  while True:
   r=json.loads(ws.recv())
   if r.get('id')==n:
    if 'error' in r:raise RuntimeError(str(r['error']))
    return r.get('result',{})
   events.append(r)
 def js(code,awaited=False):
  r=call('Runtime.evaluate',{'expression':code,'returnByValue':True,'awaitPromise':awaited});
  if 'exceptionDetails' in r:raise RuntimeError(str(r['exceptionDetails']))
  return r.get('result',{}).get('value')
 for method in ['Page.enable','Runtime.enable','Network.enable','Log.enable','Performance.enable']:call(method)
 call('Emulation.setDeviceMetricsOverride',{'width':1440,'height':900,'deviceScaleFactor':1,'mobile':False})
 call('Page.navigate',{'url':f'http://127.0.0.1:{server.server_port}/index.html'})
 for _ in range(100):
  time.sleep(.1)
  try:
   if js("document.readyState==='complete'&&!!document.querySelector('#todayDate')?.textContent"):break
  except Exception:pass
 info=js("""(()=>({title:document.querySelector('#termName').textContent,scene:document.querySelector('#particles').dataset.scene,canvasParticles:typeof particles==='undefined'?null:particles.length,snowflakes:document.querySelectorAll('.snowflake').length,nav:performance.getEntriesByType('navigation')[0].toJSON()}))()""")
 def metrics():return {x['name']:x['value'] for x in call('Performance.getMetrics')['metrics']}
 a=metrics();start=time.monotonic();fps=js("""new Promise(resolve=>{let t=performance.now(),last=t,frames=0,slow=0;function step(n){if(n-last>50)slow++;last=n;frames++;if(n-t<3500)requestAnimationFrame(step);else resolve({frames,duration:n-t,slow})}requestAnimationFrame(step)})""",True);elapsed=time.monotonic()-start;b=metrics()
 snow=js("""(()=>{let f=document.querySelector('.snowflake'),a=f?.querySelectorAll('.snow-arm'),p=a?.[0];return {layers:[...document.querySelectorAll('.snow-layer')].map(x=>x.querySelectorAll('.snowflake').length),arms:a?.length,visible:getComputedStyle(document.querySelector('#snowfall')).visibility,forkBefore:p?getComputedStyle(p,'::before').borderTopWidth:null,forkAfter:p?getComputedStyle(p,'::after').borderTopWidth:null,displayed:[...document.querySelectorAll('.snowflake')].filter(x=>getComputedStyle(x).display!=='none').length,canvasFrame:typeof frame==='undefined'?null:frame}})()""")
 Path(tempfile.gettempdir(),'snowfall-desktop.png').write_bytes(base64.b64decode(call('Page.captureScreenshot',{'format':'png'})['data']))
 js("document.querySelector('#pause').click()");time.sleep(.2);p1=js("document.querySelector('.snowflake').getAnimations()[0].currentTime");time.sleep(.6);p2=js("document.querySelector('.snowflake').getAnimations()[0].currentTime");pauseStyle=js("getComputedStyle(document.querySelector('.snowflake')).animationPlayState");js("document.querySelector('#pause').click()");time.sleep(.4);p3=js("document.querySelector('.snowflake').getAnimations()[0].currentTime");pause={'pausedStyle':pauseStyle,'pausedDelta':p2-p1,'resumeDelta':p3-p2,'resumed':js("document.querySelector('#pause').textContent")}
 loop=js("""(()=>{let a=document.querySelector('.snowflake').getAnimations()[0],t=a.effect.getTiming(),p=a.effect.getComputedTiming().progress;a.currentTime+=(1-p)*t.duration-200;return {iteration:a.effect.getComputedTiming().currentIteration,time:a.currentTime}})()""");time.sleep(.5);loopAfter=js("""(()=>{let a=document.querySelector('.snowflake').getAnimations()[0];return {iteration:a.effect.getComputedTiming().currentIteration,time:a.currentTime}})()""")
 background=js("""(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));return {className:document.querySelector('#snowfall').className,state:getComputedStyle(document.querySelector('.snowflake')).animationPlayState}})()""");js("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))")
 beforeScene=js("document.querySelector('#termName').textContent");js("document.querySelector('#next').click()");alternate=js("""(()=>({name:document.querySelector('#termName').textContent,canvasParticles:particles.length,snowVisible:getComputedStyle(document.querySelector('#snowfall')).visibility,canvasLoop:frame!==null}))()""");js("document.querySelector('#today').click()");returned=js("""(()=>({name:document.querySelector('#termName').textContent,canvasParticles:particles.length,snowVisible:getComputedStyle(document.querySelector('#snowfall')).visibility}))()""")
 call('Emulation.setDeviceMetricsOverride',{'width':375,'height':812,'deviceScaleFactor':1,'mobile':True});time.sleep(.5)
 mobile=js("""(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,displayed:[...document.querySelectorAll('.snowflake')].filter(x=>getComputedStyle(x).display!=='none').length}))()""")
 Path(tempfile.gettempdir(),'snowfall-mobile.png').write_bytes(base64.b64decode(call('Page.captureScreenshot',{'format':'png'})['data']))
 call('Emulation.setEmulatedMedia',{'features':[{'name':'prefers-reduced-motion','value':'reduce'}]});time.sleep(.2)
 reduced=js("""(()=>({animation:getComputedStyle(document.querySelector('.snowflake')).animationName,top:getComputedStyle(document.querySelector('.snowflake')).top}))()""")
 call('Emulation.setEmulatedMedia',{'features':[]});call('Page.reload',{'ignoreCache':True})
 for _ in range(100):
  time.sleep(.1)
  try:
   if js("document.readyState==='complete'&&document.querySelector('#snowfall')?.dataset.ready==='true'"):break
  except Exception:pass
 reloadCheck=js("""(()=>({hosts:document.querySelectorAll('#snowfall').length,flakes:document.querySelectorAll('.snowflake').length,title:document.querySelector('#termName').textContent}))()""")
 errors=[];bad=[]
 for e in events:
  if e.get('method')=='Runtime.exceptionThrown':errors.append(e['params']['exceptionDetails'].get('text','exception'))
  if e.get('method')=='Log.entryAdded' and e['params']['entry'].get('level')=='error':errors.append(e['params']['entry'].get('text',''))
  if e.get('method')=='Network.responseReceived' and e['params']['response']['status']>=400:bad.append(e['params']['response']['url'])
 result={'info':info,'fps':fps,'elapsed':elapsed,'taskSeconds':b.get('TaskDuration',0)-a.get('TaskDuration',0),'scriptSeconds':b.get('ScriptDuration',0)-a.get('ScriptDuration',0),'snow':snow,'pause':pause,'loopBefore':loop,'loopAfter':loopAfter,'backgroundSimulated':background,'alternate':alternate,'returned':returned,'mobile':mobile,'reducedMotion':reduced,'reload':reloadCheck,'errors':list(dict.fromkeys(errors)),'bad':list(dict.fromkeys(bad))}
 (Path(tempfile.gettempdir())/'snowfall-audit.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
 print(json.dumps(result,ensure_ascii=True))
finally:proc.terminate();server.shutdown()
