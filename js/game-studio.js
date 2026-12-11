if(GameData){
  const canvas=document.querySelector('#studioCanvas'),ctx=canvas.getContext('2d'),surface=document.querySelector('.studio-surface');
  const color=document.querySelector('#brushColor'),size=document.querySelector('#brushSize'),brush=document.querySelector('#brushMode'),eraser=document.querySelector('#eraserMode'),status=document.querySelector('#studioStatus');
  let drawing=false,erasing=false,last=null;
  function resize(){const old=document.createElement('canvas');old.width=canvas.width;old.height=canvas.height;if(old.width&&old.height)old.getContext('2d').drawImage(canvas,0,0);const ratio=Math.min(devicePixelRatio||1,2),rect=surface.getBoundingClientRect();canvas.width=Math.max(1,Math.round(rect.width*ratio));canvas.height=Math.max(1,Math.round(rect.height*ratio));if(old.width&&old.height)ctx.drawImage(old,0,0,canvas.width,canvas.height);ctx.lineCap='round';ctx.lineJoin='round'}
  function position(e){let r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
  function configure(){ctx.globalCompositeOperation=erasing?'destination-out':'source-over';ctx.strokeStyle=color.value;ctx.lineWidth=Number(size.value)*canvas.width/canvas.getBoundingClientRect().width}
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;e.preventDefault();drawing=true;last=position(e);canvas.setPointerCapture(e.pointerId);configure();ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(last.x+.01,last.y+.01);ctx.stroke()});
  canvas.addEventListener('pointermove',e=>{if(!drawing)return;e.preventDefault();const p=position(e);configure();ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p});
  function finish(){if(drawing){drawing=false;last=null;status.textContent='画作已更新，可继续绘制或保存。'}}
  canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);canvas.addEventListener('lostpointercapture',finish);
  function setMode(value){erasing=value;brush.setAttribute('aria-pressed',String(!value));eraser.setAttribute('aria-pressed',String(value));status.textContent=value?'橡皮擦已启用。':'画笔已启用。'}
  brush.onclick=()=>setMode(false);eraser.onclick=()=>setMode(true);color.oninput=()=>setMode(false);
  document.querySelector('#clearCanvas').onclick=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);status.textContent='画布已清空。'};
  document.querySelector('#saveCanvas').onclick=()=>{const output=document.createElement('canvas');output.width=canvas.width;output.height=canvas.height;const dest=output.getContext('2d');dest.fillStyle='#fffdf6';dest.fillRect(0,0,output.width,output.height);dest.drawImage(canvas,0,0);const link=document.createElement('a');link.download='节气画作.png';link.href=output.toDataURL('image/png');link.click();status.textContent='画作已交给浏览器下载。'};
  resize();let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(resize,150)});addEventListener('pagehide',()=>clearTimeout(resizeTimer));
}
