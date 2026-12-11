// 为首页和四季场景建立双层背景，加载完成后再交叉淡入。
const visualNames='lichun yushui jingzhe chunfen qingming guyu lixia xiaoman mangzhong xiazhi xiaoshu dashu liqiu chushu bailu qiufen hanlu shuangjiang lidong xiaoxue daxue dongzhi xiaohan dahan'.split(' ');
const visualEnglish=['SPRING BEGINS','RAIN WATER','AWAKENING OF INSECTS','SPRING EQUINOX','CLEAR AND BRIGHT','GRAIN RAIN','SUMMER BEGINS','GRAIN BUDS','GRAIN IN EAR','SUMMER SOLSTICE','MINOR HEAT','MAJOR HEAT','AUTUMN BEGINS','END OF HEAT','WHITE DEW','AUTUMN EQUINOX','COLD DEW','FROST DESCENT','WINTER BEGINS','LIGHT SNOW','GREAT SNOW','WINTER SOLSTICE','MINOR COLD','MAJOR COLD'];
const visualHost=document.querySelector('.hero,.scene');
if(visualHost){
  const layers=[document.createElement('div'),document.createElement('div')];layers.forEach(el=>{el.className='visual-layer';visualHost.insertBefore(el,visualHost.firstChild)});let current=0,sequence=0;
  const baseSetScene=setScene;
  setScene=function(i){baseSetScene(i);const ticket=++sequence;let img=new Image();img.onload=()=>{if(ticket!==sequence)return;let next=1-current;layers[next].style.backgroundImage=`linear-gradient(90deg,rgba(10,29,29,.77),rgba(10,29,29,.18)),url("${img.src}")`;layers[next].classList.add('visible');layers[current].classList.remove('visible');current=next};img.onerror=()=>{if(ticket===sequence&& !img.src.endsWith('.svg'))img.src=new URL(`images/solar-terms/${visualNames[i]}.svg`,document.baseURI).href};img.src=new URL(i===20?(visualHost.classList.contains('hero')?'images/backgrounds/daxue-light.jpg':'images/backgrounds/daxue-hero.jpg'):`images/solar-terms/${visualNames[i]}.${photoAssets.includes(visualNames[i])?'jpg':'svg'}`,document.baseURI).href;let label=visualHost.querySelector('.eyebrow');if(label)label.textContent=visualEnglish[i]+' / 24 SOLAR TERMS'};
  if(!visualHost.classList.contains('hero'))setScene(sceneIndex);
}
