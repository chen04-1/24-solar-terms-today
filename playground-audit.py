"""End-to-end local demo checks with Chrome DevTools and websocket-client."""
import base64,http.server,json,os,socket,subprocess,tempfile,threading,time,urllib.request
from pathlib import Path
import websocket
root=Path(__file__).parent;os.chdir(root)
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
class Server(http.server.ThreadingHTTPServer):
 def handle_error(self,*a):pass
server=Server(('127.0.0.1',0),Handler);threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}/'
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close();profile=tempfile.mkdtemp(prefix='solar-play-')
proc=subprocess.Popen([r'C:\Program Files\Google\Chrome\Application\chrome.exe','--headless=new','--disable-gpu','--no-sandbox',f'--remote-debugging-port={port}','--remote-allow-origins=*',f'--user-data-dir={profile}','about:blank'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 for _ in range(100):
  try:target=json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json',timeout=1))[0];break
  except Exception:time.sleep(.1)
 ws=websocket.create_connection(target['webSocketDebuggerUrl'],timeout=20,suppress_origin=True);seq=0;events=[]
 def call(method,params=None):
  global seq
  seq+=1;n=seq;ws.send(json.dumps({'id':n,'method':method,'params':params or {}}))
  while True:
   r=json.loads(ws.recv())
   if r.get('id')==n:
    if 'error' in r:raise RuntimeError(str(r['error']))
    return r.get('result',{})
   events.append(r)
 def js(expr,awaited=False):
  r=call('Runtime.evaluate',{'expression':expr,'returnByValue':True,'awaitPromise':awaited,'userGesture':True})
  if 'exceptionDetails' in r:raise RuntimeError(str(r['exceptionDetails']))
  return r.get('result',{}).get('value')
 def navigate(path):
  call('Page.navigate',{'url':base+path})
  for _ in range(100):
   time.sleep(.08)
   try:
    if js("document.readyState==='complete'&&location.pathname.endsWith("+json.dumps(path.split('?')[0])+")"):return
   except Exception:pass
  raise RuntimeError('Navigation timeout: '+path)
 for m in ['Page.enable','Runtime.enable','Network.enable','Log.enable']:call(m)
 call('Emulation.setDeviceMetricsOverride',{'width':1440,'height':900,'deviceScaleFactor':1,'mobile':False})
 out={}
 out['protectedPages']={}
 for protected in ['playground.html','game-paint.html','game-guess.html','game-quiz.html','game-memory.html','game-find.html','collection.html']:
  call('Page.navigate',{'url':base+protected});time.sleep(.4)
  out['protectedPages'][protected]=js("location.pathname.endsWith('about.html')")
 out['protectedRedirect']=all(out['protectedPages'].values())
 navigate('about.html');Path(tempfile.gettempdir(),'playground-login.png').write_bytes(base64.b64decode(call('Page.captureScreenshot',{'format':'png'})['data']));js("document.querySelector('#toggleMode').click();document.querySelector('#username').value='test_student';document.querySelector('#password').value='demo-pass-123';document.querySelector('#remember').checked=true;document.querySelector('#authForm').requestSubmit()")
 for _ in range(50):
  time.sleep(.1)
  if js("location.pathname.endsWith('playground.html')"):break
 out['register']=js("location.pathname.endsWith('playground.html')");out['lobby']=js("""(()=>({url:location.pathname,cards:document.querySelectorAll('.game-card').length,user:document.querySelector('[data-user]').textContent,storedPlain:localStorage.getItem('solar.demo.users.v1').includes('demo-pass-123')}))()""")
 Path(tempfile.gettempdir(),'playground-lobby.png').write_bytes(base64.b64decode(call('Page.captureScreenshot',{'format':'png'})['data']))
 navigate('game-paint.html');call('Emulation.setEmulatedMedia',{'features':[{'name':'prefers-reduced-motion','value':'reduce'}]})
 out['paint24']=js("""(async()=>{let signatures=new Set(),ok=0;for(let i=0;i<24;i++){Math.random=()=> (i+.01)/24;document.querySelector('#paintStart').click();await new Promise(r=>setTimeout(r,40));let svg=document.querySelector('#paintStage svg');if(svg&&svg.querySelectorAll('.layer-one,.layer-two,.layer-three,.layer-four,.layer-five').length===5&&document.querySelectorAll('#paintOptions button').length===4)ok++;signatures.add(svg?.innerHTML)}return {ok,unique:signatures.size}})()""",True)
 call('Emulation.setEmulatedMedia',{'features':[]});navigate('game-paint.html')
 js("Math.random=()=>.001");coords=js("""(()=>{let r=document.querySelector('#paintStart').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()""");call('Input.dispatchMouseEvent',{'type':'mousePressed','x':coords['x'],'y':coords['y'],'button':'left','clickCount':1});call('Input.dispatchMouseEvent',{'type':'mouseReleased','x':coords['x'],'y':coords['y'],'button':'left','clickCount':1})
 out['paintStart']=js("""(()=>{let p=document.querySelector('.painting .ink');return {svg:!!p,fullscreen:!!document.fullscreenElement,options:document.querySelectorAll('#paintOptions button').length,animation:p?getComputedStyle(p).animationName:'',initial:p?getComputedStyle(p).strokeDashoffset:''}})()""")
 time.sleep(1);out['paintProgress']=js("""(()=>({offset:getComputedStyle(document.querySelector('.painting .ink')).strokeDashoffset,sound:document.querySelector('#audioStatus').textContent,toggle:document.querySelector('#soundToggle').textContent,fullscreen:!!document.fullscreenElement,immersive:document.querySelector('.paint-main .game-panel').classList.contains('immersive'),fullscreenEnabled:document.fullscreenEnabled,status:document.querySelector('#paintStatus').textContent}))()""")
 Path(tempfile.gettempdir(),'playground-paint.png').write_bytes(base64.b64decode(call('Page.captureScreenshot',{'format':'png'})['data']))
 time.sleep(6);out['paintOptions']=js("""(()=>({count:document.querySelectorAll('#paintOptions button').length,stage:document.querySelector('#paintStatus').textContent}))()""")
 js("document.querySelector('#paintStage').scrollIntoView({behavior:'instant',block:'center'})");time.sleep(.3);Path(tempfile.gettempdir(),'playground-paint-finished.png').write_bytes(base64.b64decode(call('Page.captureScreenshot',{'format':'png'})['data']))
 out['audio']=js("""(()=>{document.querySelector('#soundToggle').click();let paused=document.querySelector('#audioStatus').textContent;document.querySelector('#soundToggle').click();document.querySelector('#soundMute').click();return {paused,muted:document.querySelector('#soundMute').textContent}})()""");js("document.querySelector('#paintFull').click()");time.sleep(.4);out['fullExit']=js("!document.querySelector('.paint-main .game-panel').classList.contains('immersive')")
 out['paintScore']=js("""(async()=>{[...document.querySelectorAll('#paintOptions button')].find(b=>b.textContent===terms[0].name).click();let first=GameData.read().score;document.querySelector('#paintStart').click();await new Promise(r=>setTimeout(r,6900));[...document.querySelectorAll('#paintOptions button')].find(b=>b.textContent===terms[0].name).click();return {first,repeat:GameData.read().score,unlocked:GameData.read().unlocked.includes(0),result:document.querySelector('#paintStatus').textContent}})()""",True);js("if(document.fullscreenElement)document.exitFullscreen()")
 navigate('game-guess.html');out['guess']=js("""(async()=>{Math.random=()=>.001;document.querySelector('#guessStart').click();let before=Number(document.querySelector('#guessTime').textContent);await new Promise(r=>setTimeout(r,1100));let after=Number(document.querySelector('#guessTime').textContent);let buttons=[...document.querySelectorAll('#guessOptions button')];buttons.find(x=>x.textContent===terms[0].name).click();let first=GameData.read().score;document.querySelector('#guessStart').click();[...document.querySelectorAll('#guessOptions button')].find(x=>x.textContent===terms[0].name).click();let afterRepeat=GameData.read().score;document.querySelector('#guessStart').click();[...document.querySelectorAll('#guessOptions button')].find(x=>x.textContent!==terms[0].name).click();return {countdown:after<before,wrongShowsAnswer:document.querySelector('#guessResult').textContent.includes('正确答案'),first,afterRepeat,unlocked:GameData.read().unlocked.includes(0)}})()""",True)
 navigate('game-quiz.html');out['quiz']=js("""(()=>{const answers={'立春之后的节气是？':'雨水','白露属于哪个季节？':'秋','传统记载中，立春初候是？':'东风解冻','清明常见的传统活动是？':'踏青祭扫','部分地区冬至常吃什么？':'饺子或汤圆','“清明时节雨纷纷”的作者是？':'杜牧','夏至时北半球白昼通常如何？':'一年中最长','二十四节气依据什么划分？':'太阳黄经','秋分之后的节气是？':'寒露','大雪属于哪个季节？':'冬','三候传统上约多少天为一候？':'五天','谷雨时节常见的饮品是？':'春茶'};document.querySelector('#quizStart').click();for(let i=0;i<5;i++){let q=document.querySelector('#quizQuestion').textContent;[...document.querySelectorAll('#quizOptions button')].find(b=>b.textContent===answers[q]).click();document.querySelector('#quizNext').click()}return {title:document.querySelector('#quizQuestion').textContent,score:document.querySelector('#quizScore').textContent,review:document.querySelectorAll('#quizReview li').length}})()""")
 navigate('game-memory.html');out['memory']=js("""(async()=>{document.querySelector('#memoryStart').click();let cards=[...document.querySelectorAll('.memory-card')],groups={};cards.forEach(c=>{let n=c.querySelector('.memory-front span').textContent;(groups[n]??=[]).push(c)});let list=Object.values(groups);list[0][0].click();list[1][0].click();await new Promise(r=>setTimeout(r,950));let mismatchClosed=!list[0][0].classList.contains('open')&&!list[1][0].classList.contains('open');list.forEach(pair=>{pair[0].click();pair[1].click()});return {cards:cards.length,matched:document.querySelectorAll('.memory-card.matched').length,mismatchClosed,result:document.querySelector('#memoryResult').textContent,unlocked:GameData.read().unlocked.length}})()""",True)
 navigate('game-find.html');out['find']=js("""(()=>{document.querySelector('#findStart').click();let target=document.querySelector('#findPrompt').textContent.split('寻找')[1];[...document.querySelectorAll('.find-object')].find(b=>b.getAttribute('aria-label')!==target).click();let wrongFeedback=document.querySelector('.find-object.wrong')!==null&&document.querySelector('#findScore').textContent==='0';for(let i=0;i<4;i++){let target=document.querySelector('#findPrompt').textContent.split('寻找')[1];document.querySelector(`[aria-label="${target}"]`).click();document.querySelector('#findNext').click()}return {level:document.querySelector('#findLevel').textContent,result:document.querySelector('#findResult').textContent,score:document.querySelector('#findScore').textContent,wrongFeedback}})()""")
 navigate('collection.html');out['collection']=js("""(()=>({cards:document.querySelectorAll('.collect-card').length,unlocked:document.querySelectorAll('.collect-card:not(.locked)').length,score:GameData.read().score}))()""");call('Page.reload',{});time.sleep(1);out['reload']=js("""(()=>({user:DemoAuth.current(),score:GameData.read().score,cards:document.querySelectorAll('.collect-card').length}))()""")
 call('Emulation.setDeviceMetricsOverride',{'width':375,'height':812,'deviceScaleFactor':1,'mobile':True});out['mobile']={}
 for page in ['about.html','playground.html','game-paint.html','game-guess.html','game-quiz.html','game-memory.html','game-find.html','collection.html']:
  navigate(page);out['mobile'][page]=js("""(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}))()""")
 navigate('playground.html');js("document.querySelector('[data-logout]').click()");time.sleep(.5);out['logout']=js("location.pathname.endsWith('about.html')&&DemoAuth.current()===null")
 out['wrongPassword']=js("""(async()=>{try{await DemoAuth.login('test_student','wrongpass',false);return false}catch{return true}})()""",True)
 out['relogin']=js("""(async()=>{await DemoAuth.login('test_student','demo-pass-123',true);return {user:DemoAuth.current(),score:JSON.parse(localStorage.getItem('solar.demo.progress.v1.test_student')).score,remember:!!localStorage.getItem('solar.demo.session.v1')}})()""",True)
 out['errors']=[e['params']['exceptionDetails'].get('text') for e in events if e.get('method')=='Runtime.exceptionThrown'];out['network']=[{'status':e['params']['response']['status'],'url':e['params']['response']['url']} for e in events if e.get('method')=='Network.responseReceived' and e['params']['response']['status']>=400]
 path=Path(tempfile.gettempdir())/'solar-playground-audit.json';path.write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8');print(json.dumps(out,ensure_ascii=True))
finally:proc.terminate();server.shutdown()
