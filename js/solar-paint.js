if(GameData){
let answer=null,paintTimer=null,locked=true,context=null,gain=null,musicTimer=null,muted=false,season=0,note=0;const stage=document.querySelector('#paintStage'),box=document.querySelector('#paintOptions'),status=document.querySelector('#paintStatus'),sound=document.querySelector('#soundToggle');
const ink=d=>`<path class="ink" pathLength="1" d="${d}"/>`;
function bloom(x,y){return `<g transform="translate(${x} ${y})">${ink('M0 -12Q7 -12 6 -4Q14 -6 12 1Q10 7 4 5Q2 14 -3 8Q-11 12 -9 4Q-16 0 -9 -4Q-8 -12 0 -12Z')}${ink('M0 0h1')}</g>`}
function tree(x,y){return ink(`M${x} ${y}v-60m0 30-20-22m20 36 24-27m-24 7-10-27m10 42 29-20`)}
function house(x,y){return ink(`M${x} ${y}v-35h62v35m-70-35 39-26 39 26M${x+13} ${y}v-19h15v19m12-25h14v11h-14Z`)}
function pine(x,y){return ink(`M${x} ${y}v-80m0 8-19 21h12l-24 24h16l-23 25m38-70 19 21h-12l24 24h-16l23 25`)}
function rain(x){return Array.from({length:7},(_,j)=>ink(`M${x+j*15} 105l-8 28`)).join('')}
function flakes(x,y){return [0,1,2,3,4].map((_,j)=>{let a=x+j*19,b=y+(j%2)*17;return ink(`M${a} ${b-6}v12m-5-9 10 6m-10 0 10-6`)}).join('')}
function ears(x,y){return Array.from({length:6},(_,j)=>{let a=x+j*19;return ink(`M${a} ${y}q4-25 9-45m-5 31-8-9m10 2 7-9m-4 18 9-7`)}).join('')}
function pond(x,y){return ink(`M${x} ${y}q35-12 70 0m-52 9q32-9 65 0m-30-12v-28m0 14q-25 3-29-8 16-9 29 2 11-12 28-2-4 11-28 8m0-15q-8-13 0-21 8 8 0 21Z`)}
function lantern(x,y){return ink(`M${x} ${y-28}v10m-10 0h20v25h-20Zm0 5h20m-20 15h20m-10 5v8`)}
function sceneDetail(i){let d=[
 tree(475,315)+bloom(470,230)+bloom(510,251),
 rain(465)+ink('M440 290q40-15 80 0m-65 12q30-9 60 0'),
 tree(480,320)+ink('M540 110l-28 45h20l-9 34 38-56h-20l10-23Z')+ink('M500 315q12-20 24 0m-12-16v-9'),
 tree(510,320)+bloom(490,235)+bloom(535,250)+ink('M610 130q12-12 24 0m0 0q12-12 24 0'),
 tree(500,320)+rain(565)+house(620,310),
 ears(475,320)+rain(580)+ink('M450 292q50-25 100-5m-100 18q50-25 100-5'),
 pond(490,310)+pond(590,322),
 ears(430,322)+ears(565,322),
 ears(420,322)+house(640,315)+ears(550,330),
 pond(490,310)+ink('M625 110v-24m-20 20-12-12m44 12 12-12m-45 31h-18m60 0h18'),
 pond(505,320)+ink('M650 160q-15-25 0-45m16 45q-15-25 0-45'),
 pond(470,315)+pond(580,320)+ink('M680 220q-10-20 0-40m-20 45q-10-20 0-40'),
 tree(500,320)+bloom(476,245)+ink('M550 230l12 18-20 3Zm35 25 12 18-20 3Z'),
 ears(480,325)+ink('M600 176a36 36 0 0 0 72 0M580 180h110'),
 ink('M490 300q0-50 60-65-4 60-60 65Zm3-3 47-48')+ink('M600 180q-13 20 0 26 13-6 0-26Z'),
 tree(500,320)+ears(560,325)+bloom(482,240),
 tree(495,320)+ink('M550 170q-13 20 0 26 13-6 0-26Z')+ink('M600 250l15 20-25 3Z'),
 tree(495,320)+flakes(540,190)+ink('M590 245l20 25-32 4Z'),
 tree(500,320)+ink('M600 240l12 18-20 3Z'),
 house(545,315)+pine(480,320)+flakes(600,135),
 pine(460,320)+pine(520,315)+house(610,320)+flakes(590,105)+flakes(500,145),
 house(525,315)+lantern(610,235)+lantern(645,235)+flakes(480,130),
 pine(495,320)+flakes(580,125)+ink('M650 180v55m-24-41 48 27m-48 0 48-27'),
 pine(470,320)+pine(545,320)+flakes(590,110)+ink('M580 250q40-25 90-8m-80 20q50-20 95-8')
 ];return d[i]}
// 各节气使用独立线描元素与不同山形、河岸和前景组合。
function scene(i){let k=i%6,s=Math.floor(i/6),peak=95+k*10,river=300+k*8,accent=['#dcb6ae','#b6ceaa','#d0b17c','#b8ccd2'][s],motif=paintMotifs[i];let trees=Array.from({length:3+k%3},(_,n)=>{let x=70+n*64+(i%3)*12;return `<path class="ink" pathLength="1" d="M${x} 320v-45m0 16-16-15m16 21 17-16"/>`}).join('');let light=Array.from({length:8},(_,n)=>`<circle cx="${95+n*87+(i%4)*4}" cy="${105+(n*37+i*11)%190}" r="${2+n%3}" fill="${accent}"/>`).join('');return `<svg class="painting" viewBox="0 0 800 400" role="img" aria-label="逐步绘制的节气风景"><rect class="sky" width="800" height="400"/><image class="scene-reference" href="${GameData.image(i)}" width="800" height="400" preserveAspectRatio="xMidYMid slice"/><g class="layer-one"><path class="mountain paint-wash" d="M0 270 Q${130+k*9} ${peak} 300 245 Q${460-k*6} ${100+k*6} 800 255 V400 H0Z"/><path class="ink" pathLength="1" d="M0 270 Q${130+k*9} ${peak} 300 245 Q${460-k*6} ${100+k*6} 800 255"/><path class="ink" pathLength="1" d="M90 120q55-20 110 0m310 5q60-18 120 0"/></g><g class="layer-two"><path class="water paint-wash" d="M0 ${river} Q320 ${river-35} 800 ${river+10} V400H0Z"/><path class="ink" pathLength="1" d="M0 ${river} Q320 ${river-35} 800 ${river+10} M130 354q170-30 310 0"/></g><g class="layer-three">${trees}<path class="ink" pathLength="1" d="M0 338q180-50 360 4t440-8"/></g><g class="layer-four">${sceneDetail(i)}<g transform="translate(${690-k*4} 60) scale(.9)" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${motif.replace(/<(path|circle|ellipse)\b/g,'<$1 class="ink"')}</g></g><g class="layer-five">${light}</g></svg>`}
const melodies=[[392,440,523,587,523],[392,494,587,659,587],[330,392,440,523,440],[294,349,440,523,440]];
async function playMusic(){try{context=context||new (window.AudioContext||window.webkitAudioContext)();if(!gain){gain=context.createGain();gain.connect(context.destination)}gain.gain.value=muted?0:Number(document.querySelector('#soundVolume').value)*.12;await context.resume();if(musicTimer)return;function play(){let o=context.createOscillator(),g=context.createGain(),t=context.currentTime;o.type='sine';o.frequency.value=melodies[season][note++%5];g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.4,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.connect(g);g.connect(gain);o.start(t);o.stop(t+1.15)}play();musicTimer=setInterval(play,1450);sound.textContent='暂停音乐';document.querySelector('#audioStatus').textContent='正在播放浏览器合成的季节音色。'}catch{document.querySelector('#audioStatus').textContent='当前浏览器无法播放合成音频。'}}
function stopMusic(){clearInterval(musicTimer);musicTimer=null;if(context)context.suspend();sound.textContent='播放音乐';document.querySelector('#audioStatus').textContent='音乐已暂停。'}
function start(){clearTimeout(paintTimer);answer=Math.floor(Math.random()*24);season=Math.floor(answer/6);locked=false;box.innerHTML='';status.textContent='画卷正在展开，请观察细节…';stage.innerHTML=scene(answer);document.querySelector('#paintStart').disabled=true;playMusic();paintTimer=setTimeout(()=>{if(locked)return;status.textContent='画卷已完成，这是哪个节气？';GameData.options(answer).forEach(i=>{let b=document.createElement('button');b.className='option';b.textContent=terms[i].name;b.onclick=()=>finish(i);box.append(b)});document.querySelector('#paintStart').disabled=false;document.querySelector('#paintStart').textContent='再来一次'},matchMedia('(prefers-reduced-motion: reduce)').matches?0:6800)}
function finish(choice){if(locked)return;locked=true;box.querySelectorAll('button').forEach(b=>b.disabled=true);let correct=choice===answer;if(correct){let reward=GameData.award('paint','term-'+answer,15,answer);status.textContent=`答对了！${terms[answer].name}：${terms[answer].description} ${reward.added?'获得 15 积分。':'今日该节气已计分。'}`}else status.textContent=`正确答案是${terms[answer].name}。${terms[answer].description}`;document.querySelectorAll('[data-score]').forEach(x=>x.textContent=GameData.read().score)}
const panel=document.querySelector('.paint-main .game-panel'),fullButton=document.querySelector('#paintFull');let hadNativeFull=false;
function closeFull(){panel.classList.remove('immersive');document.body.classList.remove('in-immersive');fullButton.textContent='全屏画境'}
function enterFull(){panel.classList.add('immersive');document.body.classList.add('in-immersive');fullButton.textContent='退出全屏';if(panel.requestFullscreen)panel.requestFullscreen().catch(()=>{if(!locked)status.textContent='已进入页面内沉浸画境。'})}
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement===panel)hadNativeFull=true;else if(hadNativeFull){hadNativeFull=false;closeFull()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement&&panel.classList.contains('immersive'))closeFull()});
document.querySelector('#paintStart').onclick=()=>{if(!panel.classList.contains('immersive'))enterFull();start()};fullButton.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if(panel.classList.contains('immersive'))closeFull();else enterFull()};sound.onclick=()=>musicTimer?stopMusic():playMusic();document.querySelector('#soundMute').onclick=e=>{muted=!muted;if(gain)gain.gain.value=muted?0:Number(document.querySelector('#soundVolume').value)*.12;e.currentTarget.textContent=muted?'取消静音':'静音'};document.querySelector('#soundVolume').oninput=e=>{if(gain&&!muted)gain.gain.value=Number(e.target.value)*.12};addEventListener('pagehide',()=>{clearTimeout(paintTimer);stopMusic();context?.close()});
}
