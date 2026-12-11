// 大厅卡片集中维护，链接均为项目内相对路径。
(() => {
  const cards = [
    ['01','PAINTING GUESS','节气幻境','看一幅画慢慢生长，猜猜它藏着哪个节气。','进阶','约 2 分钟','game-paint.html','daxue'],
    ['02','PICTURE QUIZ','看图识节气','从一帧自然风景中找到属于它的时节。','入门','约 1 分钟','game-guess.html','guyu'],
    ['03','KNOWLEDGE QUEST','节气知识闯关','五道题，走进节气里的智慧与生活。','入门','约 3 分钟','game-quiz.html','qiufen'],
    ['04','MEMORY PAIRS','节气记忆翻牌','翻开四季纹样，找到相同的节气。','进阶','约 4 分钟','game-memory.html','lichun'],
    ['05','HIDDEN OBJECTS','四季寻物 · 场景','在四时风景中寻找自然留下的线索。','入门','约 3 分钟','game-find.html','dashu'],
    ['06','COLLECTION','我的节气收藏册','把旅途中解锁的时光珍藏起来。','自由探索','不限时','collection.html','dongzhi'],
    ['07','SEASONAL PUZZLE','节气拼图','交换山水碎片，拼出完整的节气画卷。','进阶','约 3 分钟','game-puzzle.html','bailu'],
    ['08','SEASONAL PAIRS','四季寻物 · 配对','翻开节气与自然风物，找到相互对应的一对。','进阶','约 3 分钟','game-match.html','chunfen'],
    ['09','OBSERVATION','节气记忆挑战','仔细观察转瞬即逝的风景，再凭记忆作答。','进阶','约 2 分钟','game-recall.html','xiaoxue'],
    ['10','KNOWLEDGE QUIZ','节气知识问答','回答随机知识题，在解释中读懂四时。','入门','约 3 分钟','game-knowledge.html','xiaoman'],
    ['11','FOUR SEASONS TRAIL','四季寻踪','追随季节线索，逐关解锁二十四节气。','进阶','约 4 分钟','game-trail.html','hanlu'],
    ['12','NATURE STUDIO','节气绘画','用画笔与色彩，画下自己的四时风景。','自由创作','不限时','game-studio.html','xiazhi']
  ];
  const grid=document.querySelector('#gameGrid'); if(!grid)return;
  const fragment=document.createDocumentFragment();
  cards.forEach(([number,english,title,description,difficulty,duration,href,image])=>{
    const card=document.createElement('a'); card.className='game-card'; card.href=href;
    const media=document.createElement('figure');media.className='game-card__media';
    const img=document.createElement('img');img.src=`images/solar-terms/${image}.jpg`;img.alt='';img.loading='lazy';
    img.addEventListener('error',()=>{if(!img.dataset.fallback){img.dataset.fallback='1';img.src=`images/solar-terms/${image}.svg`}});
    const marker=document.createElement('span');marker.className='game-card__number';marker.textContent=number;
    media.append(img,marker);
    const body=document.createElement('div');body.className='game-card__body';
    const small=document.createElement('small');small.textContent=english;
    const heading=document.createElement('h3');heading.textContent=title;
    const paragraph=document.createElement('p');paragraph.textContent=description;
    const meta=document.createElement('div');meta.className='game-card__meta';
    const level=document.createElement('span');level.textContent=`难度 · ${difficulty}`;
    const time=document.createElement('span');time.textContent=`预计 · ${duration}`;
    const enter=document.createElement('span');enter.className='game-card__enter';enter.textContent='进入探索 ↗';
    meta.append(level,time);body.append(small,heading,paragraph,meta,enter);card.append(media,body);fragment.append(card);
  });
  grid.replaceChildren(fragment);
})();
