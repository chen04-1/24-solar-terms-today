// 传统三候依中国农业博物馆整理，古代物候不等于现代自然科学结论。
const hou=['东风解冻|蛰虫始振|鱼上冰','獭祭鱼|鸿雁来|草木萌动','桃始华|仓庚鸣|鹰化为鸠','玄鸟至|雷乃发声|始电','桐始华|田鼠化为鴽|虹始见','萍始生|鸣鸠拂其羽|戴胜降于桑','蝼蝈鸣|蚯蚓出|王瓜生','苦菜秀|靡草死|麦秋生','螳螂生|鵙始鸣|反舌无声','鹿角解|蜩始鸣|半夏生','温风至|蟋蟀居辟|鹰始挚','腐草为蠲|土润溽暑|大雨时行','凉风至|白露降|寒蝉鸣','鹰乃祭鸟|天地始肃|禾乃登','鸿雁来|玄鸟归|群鸟养羞','雷始收声|蛰虫坏户|水始涸','鸿雁来宾|雀入大水为蛤|菊有黄华','豺乃祭兽|草木黄落|蛰虫咸俯','水始冰|地始冻|雉入大水为蜃','虹藏不见|天气上腾地气下降|闭塞而成冬','鹖旦不鸣|虎始交|荔挺生','蚯蚓结|麋角解|水泉动','雁北乡|鹊始巢|雉始雊','鸡使乳|鹫鸟厉疾|水泽腹坚'];
const customs=['迎春','占雨祈丰','祭白虎（部分地区）','竖蛋（民间）','踏青祭扫','采春茶','称人（部分地区）','祭车神（部分地区）','送花神（部分地区）','祭祖','晒伏','送大暑船（浙江台州部分地区）','贴秋膘','放河灯（部分地区）','酿白露酒（部分地区）','秋祭月','赏菊','赏菊','补冬','腌菜','腌肉','祭祖','探梅','除旧迎新'];
const foods=['春饼','春笋','梨','春菜','青团','谷雨茶','立夏饭','苦菜','青梅','面条','饺子','伏茶','秋桃','鸭肉','龙眼','秋菜','芝麻','柿子','饺子','糍粑','腊肉','饺子或汤圆','糯米饭','腊八粥'];
const poems={4:['清明时节雨纷纷，路上行人欲断魂。','杜牧《清明》'],9:['昼晷已云极，宵漏自此长。','韦应物《夏至避暑北池》']};
// 诗句及出处参考中国非物质文化遗产网《二十四节气诗词选粹》。
Object.assign(poems,{5:['谷雨洗纤素，裁为白牡丹。','唐·王贞白《白牡丹》'],6:['夏木已成阴，公门昼恒静。','唐·韦应物《立夏日忆京师诸弟》'],8:['时雨及芒种，四野皆插秧。','宋·陆游《时雨》'],10:['倏忽温风至，因循小暑来。','唐·元稹《小暑六月节》'],11:['时节方大暑，试来登殊亭。','唐·元结《登殊亭作》'],12:['云天收夏色，木叶动秋声。','唐·刘言史《立秋》'],13:['处暑无三日，新凉直万金。','宋·苏泂《长江二首（其一）》'],14:['蒹葭苍苍，白露为霜。','《诗经·蒹葭》'],15:['金气秋分，风清露冷秋期半。','宋·谢逸《点绛唇·金气秋分》'],16:['草色多寒露，虫声似故乡。','唐·李郢《早发》'],18:['冻笔新诗懒写，寒炉美酒时温。','明·王稚登《立冬》'],20:['夜深知雪重，时闻折竹声。','唐·白居易《夜雪》']});
Object.assign(poems,{0:['律回岁晚冰霜少，春到人间草木知。','宋·张栻《立春偶成》'],1:['随风潜入夜，润物细无声。','唐·杜甫《春夜喜雨》'],7:['麦穗初齐稚子娇，桑叶正肥蚕食饱。','宋·欧阳修《归田园四时乐春夏二首（其二）》'],19:['晚来天欲雪，能饮一杯无？','唐·白居易《问刘十九》']});
Object.assign(poems,{2:['阳气初惊蛰，韶光大地周。','唐·元稹《咏廿四气诗·惊蛰二月节》'],3:['二气莫交争，春分雨处行。','唐·元稹《咏廿四气诗·春分二月中》'],17:['风卷清云尽，空天万里霜。','唐·元稹《咏廿四气诗·霜降九月中》'],21:['天时人事日相催，冬至阳生春又来。','唐·杜甫《小至》'],22:['小寒连大吕，欢鹊垒新巢。','唐·元稹《咏廿四气诗·小寒十二月节》'],23:['腊酒自盈樽，金炉兽炭温。','唐·元稹《咏廿四气诗·大寒十二月中》']});
function cultureMarkup(i){let t=terms[i],p=poems[i];return `<h3>${t.name} · 节气文化</h3><p>${t.description}</p><p><b>三候：</b>${hou[i].split('|').join('、')}</p><p><b>习俗：</b>${customs[i]}；<b>时令饮食：</b>${foods[i]}（各地习惯不同）</p><p class="poem" data-poem="${p?p[0]:'相关诗词待考证。'}">${p?p[0]:'相关诗词待考证。'}</p><small>${p?'—— '+p[1]:''}</small><p><small>传统物候反映古人观察，部分表述不符合现代科学，地域差异亦大。<a href="https://www.ciae.com.cn/detail/zh/147.html">三候资料来源</a></small></p>`}
function showCulture(i,target){if(!target)return;target.innerHTML=cultureMarkup(i);let el=target.querySelector('.poem');if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let text=el.dataset.poem,n=0;el.textContent='';let timer=setInterval(()=>{if(!el.isConnected){clearInterval(timer);return}el.textContent=text.slice(0,++n);if(n>=text.length)clearInterval(timer)},70)}
// 首页展览随当前选中的节气更新；图片从项目内资源清单选择。
function updateHomeExhibition(i){
  const section=document.querySelector('#explore');if(!section||!document.querySelector('#todayDate'))return;
  const t=terms[i], today=currentTerm().current, now=new Date(), year=now.getFullYear();
  // 浏览其他节气时显示距离当前日期最近的交节，避免跨年时年份错误。
  const candidates=[year-1,year,year+1].map(y=>({date:termDate(y,i),verified:termVerified(y,i)}));
  const nearest=candidates.reduce((a,b)=>Math.abs(b.date-now)<Math.abs(a.date-now)?b:a);
  const date=i===today.i?today.date:nearest.date;
  const verified=i===today.i?today.verified:nearest.verified;
  const imageName=visualNames[i],path=`images/solar-terms/${imageName}.${photoAssets.includes(imageName)?'jpg':'svg'}`;
  const imageAlt=`${t.name}时节的自然风景`, h=hou[i].split('|'), poem=poems[i];
  section.dataset.season=t.season;
  section.querySelector('.art-particles').textContent=({'春':'✿　·　✧　·　✿','夏':'·　✧　·　✦　·','秋':'✧　·　❋　·　✧','冬':'❄　·　✧　·　❄'})[t.season];
  section.querySelector('#exhibitEnglish').textContent=visualEnglish[i];
  section.querySelector('#exhibitLead').textContent=`在${t.season}的时序里，读懂${t.theme}。`;
  section.querySelector('#exhibitName').textContent=t.name;
  section.querySelector('#exhibitDate').textContent=`${t.season} · ${date.toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric'})} · ${verified?'天文台交节日期':'交节日期估算'}`;
  section.querySelector('#description').textContent=t.description;
  section.querySelector('#exhibitHou').innerHTML=h.map((value,n)=>`<li><span>${['初候','二候','三候'][n]}</span><b>${value}</b></li>`).join('');
  section.querySelector('#exhibitCustom').textContent=customs[i];
  section.querySelector('#exhibitFood').textContent=foods[i];
  section.querySelector('#exhibitPoem').textContent=poem?poem[0]:'相关诗词待考证。';
  section.querySelector('#exhibitSource').textContent=poem?'—— '+poem[1]:'';
  section.querySelector('#cultureLink').href=`culture.html?term=${i}#selected-culture`;
  section.querySelectorAll('[data-exhibit-image]').forEach(img=>{img.onerror=()=>{img.onerror=null;img.src=`images/solar-terms/${imageName}.svg`};img.alt=img.dataset.exhibitImage==='detail'?`${t.name}景物局部` : imageAlt;img.src=path});
}
if(document.querySelector('#description')&&document.querySelector('#todayDate')){
  const section=document.querySelector('#explore');
  section.classList.add('exhibition');
  section.innerHTML=`<div class="exhibition-art"><p class="eyebrow">01 / THE PRESENT MOMENT</p><h2>一候一物<br><em>皆是时光的注脚。</em></h2><div class="art-intro"><span id="exhibitEnglish"></span><p id="exhibitLead"></p></div><div class="art-composition"><figure class="art-main"><img data-exhibit-image="main" alt=""><span class="art-light"></span><span class="art-particles" aria-hidden="true">✦　·　✧　·　✦</span></figure><figure class="art-detail"><img data-exhibit-image="detail" alt=""><figcaption>一物一景 / NATURE IN DETAIL</figcaption></figure><span class="art-index">THE BEAUTY<br>OF THE SEASONS</span></div></div><div class="exhibition-content"><div class="exhibition-heading"><span class="eyebrow">THE SOLAR TERM / 当令之美</span><h3 id="exhibitName"></h3><p id="exhibitDate" class="exhibit-date"></p></div><p class="exhibit-description" id="description"></p><div class="hou-block"><span class="exhibit-label">三候 · PHENOLOGY</span><ol id="exhibitHou" class="hou-list"></ol></div><div class="traditions"><p><span class="exhibit-label">传统习俗</span><b id="exhibitCustom"></b></p><p><span class="exhibit-label">时令饮食</span><b id="exhibitFood"></b></p></div><blockquote class="exhibit-verse"><span aria-hidden="true">“</span><p id="exhibitPoem"></p><cite id="exhibitSource"></cite></blockquote><p class="exhibit-note">物候为传统记载，习俗和饮食因地域而异。</p><a class="text-link exhibit-link" id="cultureLink" href="culture.html">走进节气文化 <span>↗</span></a></div>`;
  updateHomeExhibition(selected);
  for(const id of ['prev','next','today'])document.getElementById(id).addEventListener('click',()=>updateHomeExhibition(selected));
}
// 浏览器跨过交节时刻时，跟随“今日”的场景也自动更新；手动浏览时保留选择。
if(document.querySelector('#todayDate')){let followingToday=true,lastToday=currentTerm().current.i;for(const id of ['prev','next','today'])document.getElementById(id).addEventListener('click',()=>{followingToday=id==='today'});document.addEventListener('solar:tick',event=>{let nowIndex=event.detail.current.i;if(nowIndex!==lastToday){lastToday=nowIndex;if(followingToday){selected=nowIndex;renderHome();updateHomeExhibition(nowIndex)}}})}
if(document.querySelector('#selectedDesc')){let box=document.createElement('div');box.id='termCulture';document.querySelector('#selectedDesc').after(box);document.querySelectorAll('#wheel button,#timeline button').forEach((b,i)=>b.addEventListener('click',()=>showCulture(i%24,box)));let initial=document.querySelector('#wheel button.selected');showCulture(initial?Number(initial.dataset.term):currentTerm().current.i,box)}
if(document.querySelector('#seasonList')){let box=document.createElement('div');box.id='termCulture';box.className='wrap';document.querySelector('#seasonList').before(box);let dateLine=document.createElement('p');dateLine.className='scene-term-date';document.querySelector('.scene-copy #description').after(dateLine);function selectCulture(i){let now=new Date(),year=now.getFullYear();let candidates=[year-1,year,year+1].map(y=>({date:termDate(y,i),verified:termVerified(y,i)}));let nearest=candidates.reduce((a,b)=>Math.abs(b.date-now)<Math.abs(a.date-now)?b:a);dateLine.textContent=`${terms[i].season}季 · ${nearest.date.toLocaleString('zh-CN')} · ${nearest.verified?'香港天文台（精度至分钟）':'交节时间估算'}`;showCulture(i,box)}document.querySelectorAll('.season-group button').forEach((button,i)=>button.addEventListener('click',()=>selectCulture(i)));let param=new URLSearchParams(location.search).get('term');if(param!==null&&/^\d+$/.test(param)&&Number(param)<24)selectCulture(Number(param))}
if(document.querySelector('#quiz')){let param=new URLSearchParams(location.search).get('term');if(param!==null&&/^\d+$/.test(param)&&Number(param)<24){let box=document.createElement('section');box.id='selected-culture';box.className='selected-culture';document.querySelector('.culture-grid').before(box);showCulture(Number(param),box);if(location.hash==='#selected-culture')requestAnimationFrame(()=>box.scrollIntoView())}}
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.08}):null;document.querySelectorAll('.intro,.band,.seasons-intro,.culture-grid article').forEach(el=>{if(observer){el.classList.add('reveal');observer.observe(el)}});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer:fine)').matches){let hero=document.querySelector('.hero,.scene');hero?.addEventListener('pointermove',e=>{hero.querySelectorAll('.visual-layer').forEach(art=>{art.style.transform=`scale(1.025) translate(${(e.clientX/innerWidth-.5)*10}px,${(e.clientY/innerHeight-.5)*6}px)`})});hero?.addEventListener('pointerleave',()=>{hero.querySelectorAll('.visual-layer').forEach(art=>art.style.transform='')})}
