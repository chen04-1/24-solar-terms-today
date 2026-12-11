// 首页节气图墙：数据、交节判断和场景图片均复用站点现有资源。
(function () {
  const wall = document.querySelector('#homeTerms');
  if (!wall) return;
  const summaries = ['春风初至，万物萌发。','细雨润物，草木新生。','春雷乍动，蛰虫渐醒。','昼夜均分，春色正浓。','烟雨清明，草木生辉。','谷得雨生，茶香渐起。','荷叶初展，绿意迎夏。','麦粒渐满，田野生香。','麦黄梅熟，夏收正忙。','日长影短，荷风徐来。','暑气渐盛，蝉鸣声起。','荷开盛夏，水波生凉。','秋风初起，金色渐染。','暑气渐消，晚霞清朗。','晨光微凉，草木凝露。','昼夜平分，桂子飘香。','寒露微凉，枫叶渐红。','清霜初落，林木染秋。','冬意初生，万物渐藏。','初雪轻落，山林渐寂。','雪落山河，天地静美。','夜长昼短，暖意团圆。','寒风渐紧，冰晶初凝。','岁暮天寒，静待春归。'];
  const seasonalClass = ['spring','summer','autumn','winter'];
  const previews = ['petal','rain','thunder','petal','rain','rain','petal','wind','wind','firefly','sun','ripple','leaf','sun','dew','petal','leaf','frost','snow','snow','snow','lantern','frost','snow'];
  const parent = wall.parentElement;
  const toolbar = document.createElement('div');
  toolbar.className = 'wall-toolbar';
  toolbar.innerHTML = '<div class="wall-filters" aria-label="按季节筛选"></div><button type="button" class="wall-locate">定位今日节气 <span aria-hidden="true">↗</span></button>';
  wall.before(toolbar);
  const filters = toolbar.querySelector('.wall-filters');
  ['全部','春','夏','秋','冬'].forEach((label,index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = label; button.dataset.filter = index ? label : 'all';
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => applyFilter(button.dataset.filter));
    filters.append(button);
  });
  wall.classList.remove('term-grid'); wall.classList.add('home-wall'); wall.innerHTML = '';
  terms.forEach((term,i) => {
    const card = document.createElement('a');
    const file = visualNames[i];
    card.className = `wall-card wall-${seasonalClass[Math.floor(i/6)]}`;
    card.href = `seasons.html?term=${i}`;
    card.id = `wall-term-${i}`;
    card.dataset.season = term.season;
    card.dataset.index = i;
    card.dataset.preview = previews[i];
    card.innerHTML = `<div class="wall-picture"><img alt="${term.name}自然风物" loading="lazy" decoding="async"><span class="wall-season">${term.season}</span><span class="wall-today" hidden>今日节气</span><span class="wall-effect" aria-hidden="true"><i></i><i></i><i></i></span></div><div class="wall-copy"><span class="wall-english">${visualEnglish[i]}</span><div class="wall-title"><h3>${term.name}</h3><span aria-hidden="true">↗</span></div><p>${summaries[i]}</p></div>`;
    const image = card.querySelector('img');
    image.onerror = () => {image.onerror = null; image.src = `images/solar-terms/${file}.svg`;};
    image.src = `images/solar-terms/${file}.${photoAssets.includes(file) ? 'jpg' : 'svg'}`;
    wall.append(card);
  });
  function applyFilter(season) {
    filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === season)));
    wall.querySelectorAll('.wall-card').forEach(card => {card.hidden = season !== 'all' && card.dataset.season !== season;});
  }
  function markToday() {
    const index = currentTerm().current.i;
    wall.querySelectorAll('.wall-card').forEach(card => {const today = Number(card.dataset.index) === index; card.querySelector('.wall-today').hidden = !today; card.classList.toggle('is-today', today);});
    return index;
  }
  toolbar.querySelector('.wall-locate').addEventListener('click', () => {applyFilter('all'); const card=document.getElementById(`wall-term-${markToday()}`);card.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});card.focus({preventScroll:true});});
  // 在交节时刻更新标识；页面从后台恢复时也重新核验。
  let timer;
  function scheduleToday(){clearTimeout(timer);markToday();const delay=currentTerm().next.date-Date.now();timer=setTimeout(scheduleToday,Math.min(2147483647,Math.max(50,delay+20)));}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleToday()});
  scheduleToday();
})();
