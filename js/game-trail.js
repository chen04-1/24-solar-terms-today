if(GameData){
  const key='solar.demo.trail.v1.'+encodeURIComponent(GameData.user),names=['春','夏','秋','冬'],covers=['lichun','xiazhi','qiufen','daxue'];
  const levelLabel=document.querySelector('#trailLevel'),scoreLabel=document.querySelector('#trailScore'),question=document.querySelector('#trailQuestion'),options=document.querySelector('#trailOptions'),status=document.querySelector('#trailStatus'),next=document.querySelector('#trailNext'),image=document.querySelector('#trailImage');
  let level=0,answer=null,score=0,locked=true,unlocked=0;
  try{unlocked=Math.min(4,Math.max(0,Number(localStorage.getItem(key))||0))}catch{}
  function save(){try{localStorage.setItem(key,String(unlocked))}catch{}}
  function show(){
    locked=false;next.disabled=true;status.textContent='';levelLabel.textContent=`第 ${level+1} / 4 关 · ${names[level]}季`;scoreLabel.textContent=score;
    image.style.backgroundImage=`linear-gradient(90deg,#1e4335a0,#1e433520),url('images/solar-terms/${covers[level]}.jpg')`;
    const candidates=terms.slice(level*6,level*6+6),choice=candidates[Math.floor(Math.random()*candidates.length)];answer=choice.i;
    question.textContent=`${names[level]}季线索：${choice.description}`;options.innerHTML='';
    GameData.shuffle([answer,...GameData.shuffle(candidates.map(t=>t.i).filter(i=>i!==answer)).slice(0,3)]).forEach(i=>{
      const button=document.createElement('button');button.type='button';button.className='option';button.textContent=terms[i].name;
      button.onclick=()=>{if(locked)return;if(i!==answer){status.textContent=`再想一想：线索指向${terms[answer].name}。${terms[answer].description}`;return}
        locked=true;score+=10;scoreLabel.textContent=score;unlocked=Math.max(unlocked,level+1);save();
        let result=GameData.award('trail','season-'+level,10,answer);document.querySelectorAll('[data-score]').forEach(x=>x.textContent=GameData.read().score);
        status.textContent=`回答正确！${terms[answer].name}：${terms[answer].description} ${result.added?'获得 10 积分。':'今日该关已计分。'}`;
        options.querySelectorAll('button').forEach(b=>b.disabled=true);next.disabled=false;next.textContent=level===3?'查看成绩':'下一关';
      };options.append(button);
    });
  }
  document.querySelector('#trailStart').onclick=()=>{level=0;score=0;show()};
  next.onclick=()=>{if(level===3){next.disabled=true;question.textContent='四季寻踪完成';status.textContent=`本轮得分 ${score}，四季关卡已解锁。`;options.innerHTML='';return}level++;show()};
  status.textContent=`已解锁 ${unlocked} / 4 个季节关卡；开始后从春季重新挑战。`;
}
