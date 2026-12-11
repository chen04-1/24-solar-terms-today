// 装饰已有按钮并监听其选择，不替换原日期和文化逻辑。
(() => {
  const wheel=document.querySelector('#wheel'), timeline=document.querySelector('#timeline');
  if(!wheel||!timeline)return;
  const wheelButtons=[...wheel.querySelectorAll('button')], cards=[...timeline.querySelectorAll('button')];
  const english=['SPRING BEGINS','RAIN WATER','AWAKENING OF INSECTS','SPRING EQUINOX','CLEAR AND BRIGHT','GRAIN RAIN','SUMMER BEGINS','GRAIN BUDS','GRAIN IN EAR','SUMMER SOLSTICE','MINOR HEAT','MAJOR HEAT','AUTUMN BEGINS','END OF HEAT','WHITE DEW','AUTUMN EQUINOX','COLD DEW','FROST DESCENT','WINTER BEGINS','LIGHT SNOW','GREAT SNOW','WINTER SOLSTICE','MINOR COLD','MAJOR COLD'];
  const instrument=document.createElement('div');instrument.className='instrument';instrument.setAttribute('aria-hidden','true');
  instrument.innerHTML='<div class="instrument-orbit orbit-one"></div><div class="instrument-orbit orbit-two"></div><div class="instrument-rim"></div><div class="instrument-dots"></div><div class="instrument-pointer"><i></i></div><div class="instrument-sun"><span></span></div><div class="instrument-center-label">四时有序<br><small>THE SOLAR CYCLE</small></div>';
  const dots=instrument.querySelector('.instrument-dots');
  for(let i=0;i<24;i++){let dot=document.createElement('i');let theta=i*Math.PI/12-Math.PI/2;dot.style.left=`${50+33.5*Math.cos(theta)}%`;dot.style.top=`${50+33.5*Math.sin(theta)}%`;dots.append(dot)}
  wheel.prepend(instrument);
  wheelButtons.forEach((button,i)=>{let theta=i*Math.PI/12-Math.PI/2;button.style.left=`${50+44*Math.cos(theta)}%`;button.style.top=`${50+44*Math.sin(theta)}%`;button.setAttribute('aria-pressed','false')});
  cards.forEach((button,i)=>{button.classList.add('term-tile');button.innerHTML=`<span class="term-icon"><img src="images/icons/24-solar-terms/${imageNames[i]}.svg" alt=""></span><span class="term-tile-copy"><strong>${terms[i].name}</strong><small>${english[i]}</small></span><span class="term-number">${String(i+1).padStart(2,'0')}/24</span>`;button.setAttribute('aria-label',`${terms[i].name} ${english[i]}`);button.setAttribute('aria-pressed','false')});
  let selected=Number(wheel.querySelector('button.selected')?.dataset.term||0),rotation=selected*15;
  const pointer=instrument.querySelector('.instrument-pointer');pointer.style.transform=`translateX(-50%) rotate(${rotation}deg)`;
  function sync(i){let delta=((i-selected+36)%24)-12;rotation+=delta*15;selected=i;pointer.style.transform=`translateX(-50%) rotate(${rotation}deg)`;wheelButtons.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===i)));cards.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===i)));instrument.querySelectorAll('.instrument-dots i').forEach((dot,n)=>dot.classList.toggle('active',n===i));instrument.querySelector('.instrument-center-label').innerHTML=`${terms[i].name}<br><small>THE SOLAR CYCLE</small>`}
  wheelButtons.forEach((button,i)=>button.addEventListener('click',()=>sync(i)));
  cards.forEach((button,i)=>button.addEventListener('click',()=>sync(i)));
  sync(selected);
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');reveal.unobserve(entry.target)}}),{threshold:.08});
    [document.querySelector('.calendar-layout'),timeline].forEach(el=>{el.classList.add('calendar-enter');reveal.observe(el)});
  }
})();
