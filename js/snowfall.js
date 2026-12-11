// 页面解析到首屏时一次性创建雪晶；动画由 CSS 管理，不逐帧操作 DOM。
(() => {
  const host=document.querySelector('#snowfall');
  if(!host || host.dataset.ready==='true')return;
  host.dataset.ready='true';
  const layers=[{name:'far',count:14,min:10,max:15,opacity:[.42,.65],duration:[22,32]},{name:'middle',count:14,min:15,max:23,opacity:[.58,.85],duration:[15,24]},{name:'near',count:12,min:24,max:34,opacity:[.7,.95],duration:[18,28]}];
  const random=(a,b)=>a+Math.random()*(b-a);
  const fragment=document.createDocumentFragment();
  layers.forEach(config=>{
    const layer=document.createElement('div');layer.className=`snow-layer snow-layer--${config.name}`;
    for(let i=0;i<config.count;i++){
      const flake=document.createElement('span');flake.className='snowflake';
      const duration=random(...config.duration);
      flake.style.cssText=`--left:${random(2,98).toFixed(1)}%;--size:${random(config.min,config.max).toFixed(1)}px;--opacity:${random(...config.opacity).toFixed(2)};--duration:${duration.toFixed(1)}s;--delay:${(-random(0,duration)).toFixed(1)}s;--drift:${random(8,36).toFixed(1)}px;--sway-duration:${random(3,7).toFixed(1)}s;--rotation:${random(0,360).toFixed(1)}deg;--spin:${random(35,115).toFixed(1)}deg;--still-y:${random(5,92).toFixed(1)}%`;
      const crystal=document.createElement('span');crystal.className='snow-crystal';
      [0,60,120].forEach(angle=>{const arm=document.createElement('i');arm.className='snow-arm';arm.style.setProperty('--angle',angle+'deg');crystal.append(arm)});
      flake.append(crystal);layer.append(flake);
    }
    fragment.append(layer);
  });
  host.append(fragment);
  function visibility(){host.classList.toggle('is-background',document.hidden)}
  document.addEventListener('visibilitychange',visibility);visibility();
})();
