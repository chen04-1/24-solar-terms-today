// 详情沿用原节气、三候及日期数据，不修改日期计算。
(() => {
  const section = document.querySelector('#termCulture');
  if (!section) return;
  section.className = 'term-feature';
  const flora = ['梅花与新芽','春雨与溪流','桃花与春雷','桃花与燕子','柳枝与烟雨','茶芽与春雨','荷叶与新绿','青麦与桑叶','麦穗与田野','荷塘与日光','荷叶与暑光','荷花与水波','初秋树叶','晚霞与秋风','露珠与芦苇','桂花与秋叶','枫叶与寒露','霜叶与草木','枯枝与初冬','初雪与山林','雪山与红梅','雪夜与暖灯','冰晶与寒风','冰雪与山川'];
  const customMotifs = ['spring','rain','mask','egg','outing','tea','weighing','vehicle','flower','ancestor','sun','boat','tonic','lantern','brew','harvest','chrysanthemum','chrysanthemum','winter','pickle','cured','ancestor','plum','newyear'];
  const foodMotifs = ['pancake','platter','ginger','greens','qingtuan','tea','rice','bitter','plum','noodles','dumpling','tea','peach','duck','longan','greens','sesame','persimmon','dumpling','ricecake','cured','tangyuan','sticky','laba'];

  function customMotifFor(label) {
    const rules = [
      ['\\u5360\\u96e8|\\u7948\\u4e30', 'rain'], ['\\u767d\\u864e', 'mask'],
      ['\\u7ad6\\u86cb', 'egg'], ['\\u8e0f\\u9752', 'outing'], ['\\u91c7\\u6625\\u8336', 'tea'],
      ['\\u79e4\\u4eba', 'weighing'], ['\\u8f66\\u795e', 'vehicle'], ['\\u82b1\\u795e', 'flower'],
      ['\\u796d\\u7956', 'ancestor'], ['\\u6652\\u4f0f', 'sun'], ['\\u5927\\u6691\\u8239', 'boat'],
      ['\\u79cb\\u8198', 'tonic'], ['\\u6cb3\\u706f', 'lantern'], ['\\u767d\\u9732\\u9152', 'brew'],
      ['\\u79cb\\u793e', 'harvest'], ['\\u83ca', 'chrysanthemum'], ['\\u8865\\u51ac', 'winter'],
      ['\\u814c', 'pickle'], ['\\u814a\\u8089', 'cured'], ['\\u63a2\\u6885', 'plum'],
      ['\\u9664\\u65e7|\\u8fce\\u6625', 'newyear']
    ];
    for (const [pattern, kind] of rules) if (new RegExp(pattern).test(label)) return kind;
    return 'spring';
  }
  function foodMotifFor(label) {
    const rules = [
      ['\\u7b0b', 'bamboo'], ['\\u997c', 'pancake'], ['\\u6625\\u76d8', 'platter'],
      ['\\u59dc', 'ginger'], ['\\u83dc|\\u82e6', 'greens'], ['\\u9752\\u56e2', 'qingtuan'],
      ['\\u8336', 'tea'], ['\\u996d', 'rice'], ['\\u9752\\u6885|\\u6885', 'plum'],
      ['\\u9762', 'noodles'], ['\\u997a', 'dumpling'], ['\\u6843', 'peach'],
      ['\\u9e2d', 'duck'], ['\\u9f99\\u773c', 'longan'], ['\\u829d\\u9ebb', 'sesame'],
      ['\\u67ff', 'persimmon'], ['\\u7cd5|\\u7c91', 'ricecake'], ['\\u814a\\u8089', 'cured'],
      ['\\u6c64\\u5706', 'tangyuan'], ['\\u7cef\\u7c73', 'sticky'], ['\\u814a\\u516b', 'laba']
    ];
    for (const [pattern, kind] of rules) if (new RegExp(pattern).test(label)) return kind;
    return 'rice';
  }
  const colors = ['#7e8e67','#638b89','#8a8e61','#b27b81','#718f84','#72916c','#668b68','#9a9a60','#a78b51','#839563','#9b945f','#8c9984','#ac8d50','#aa806c','#7d9990','#a58958','#a4614e','#83675c','#718783','#8b9c9d','#78909a','#a77c63','#819da9','#728997'];
  const poemSources = {
    0: 'https://www.12371.cn/2023/01/31/ARTI1675145264322364.shtml',
    1: 'https://www.moe.gov.cn/srcsite/A06/s3331/201612/W020161213303084709835.pdf',
    2: 'https://www.thepaper.cn/newsDetail_forward_22249410',
    3: 'https://www.xinhuanet.com/book/20220321/88a2e5da71044d74a428b50252194087/c.html',
    4: 'https://www.moe.gov.cn/srcsite/A06/s3331/201612/W020161213303084709835.pdf',
    5: 'https://www.ihchina.cn/news_1_details/9764.html', 6: 'https://www.ihchina.cn/news_1_details/9764.html',
    7: 'https://www.ihchina.cn/news_1_details/9764.html', 8: 'https://www.ihchina.cn/news_1_details/9764.html',
    9: 'https://www.ihchina.cn/news_1_details/9764.html', 10: 'https://www.ihchina.cn/news_1_details/9764.html',
    11: 'https://www.ihchina.cn/news_1_details/9764.html', 12: 'https://www.ihchina.cn/news_1_details/9758.html',
    13: 'https://www.ihchina.cn/news_1_details/9758.html',
    14: 'https://www.ccdi.gov.cn/lswhn/wenhua/202410/t20241025_383246_m.html',
    15: 'https://www.ihchina.cn/news_1_details/9758.html', 16: 'https://www.ihchina.cn/news_1_details/9758.html',
    17: 'https://www.12371.cn/2023/10/23/ARTI1698048552257400.shtml',
    18: 'https://www.ihchina.cn/news_1_details/9758.html', 19: 'https://www.ihchina.cn/news_1_details/9758.html',
    20: 'https://www.shidianguji.com/zh/book/SBCK161/chapter/SBCK161_438',
    21: 'https://www.hnwomen.com.cn/_upload/article/files/41/0c/5f6d7bef424dae8ca27059792b79/72619f8f-12d5-4722-abf3-dc0906ad516f.pdf',
    22: 'https://paper.people.com.cn/rmrbhwb/page/2016-01/05/07/rmrbhwb2016010507.pdf',
    23: 'https://wxy.sdut.edu.cn/2026/0305/c8806a559194/page.htm'
  };
  const imgPath = i => `images/solar-terms/${visualNames[i]}.jpg`;
  const iconPath = i => `images/icons/24-solar-terms/${visualNames[i]}.svg`;
  function installFallbacks(root) {
    root.querySelectorAll('img[data-fallback]').forEach(img => img.addEventListener('error', () => {
      if (img.dataset.failed) return;
      img.dataset.failed = '1'; img.src = img.dataset.fallback;
    }));
  }
  function explainHou(h) {
    if (/化为|入大水/.test(h)) return '古人以变化传说记录时序，属于传统物候想象。';
    if (/鸣|雊|不鸣/.test(h)) return '以鸟虫鸣声的变化，记下当时的物候印象。';
    if (/霜|冰|冻|水泽/.test(h)) return '古人从水、冰与霜的变化中体察时令。';
    if (/花|华|草|木|萍|麦|稼/.test(h)) return '以草木生长、开花或成熟的变化标记时序。';
    if (/雁|鸟|燕|玄鸟|鹰|雀/.test(h)) return '以鸟类活动或迁徙的变化记录季节。';
    if (/雷|电|风|雨|温/.test(h)) return '以天气变化记录这一候的季节特征。';
    return '这是一条流传下来的物候记述，反映古人对时令的观察。';
  }

  function describeHou(h, n) {
    const notes = [
      '\u89c2\u5bdf\u81ea\u7136\u5982\u4f55\u5f00\u59cb\u53d8\u5316\u3002',
      '\u8bb0\u5f55\u751f\u7075\u4e0e\u73af\u5883\u7684\u56de\u5e94\u3002',
      '\u7559\u610f\u7269\u5019\u8d70\u5411\u4e0b\u4e00\u8282\u6c14\u3002'
    ];
    return `${h}\u662f\u4f20\u7edf\u5386\u6cd5\u4e2d\u7684\u7269\u5019\u8bb0\u8ff0\u4e4b\u4e00\u3002${notes[n]}\u8fd9\u7c7b\u8bb0\u5f55\u7528\u4e8e\u611f\u77e5\u65f6\u4ee4\u6d41\u8f6c\uff0c\u4e0d\u540c\u5730\u533a\u548c\u5e74\u4efd\u7684\u5b9e\u9645\u666f\u8c61\u4f1a\u6709\u5dee\u5f02\u3002`;
  }
  function dateFor(i) {
    const now = new Date(), year = now.getFullYear();
    const candidates = [year-1,year,year+1].map(y=>({date:termDate(y,i),verified:termVerified(y,i)}));
    return candidates.reduce((a,b)=>Math.abs(b.date-now)<Math.abs(a.date-now)?b:a);
  }
  function render(i) {
    const t = terms[i], date = dateFor(i), hs = hou[i].split('|'), previous = (i+23)%24, next = (i+1)%24;
    section.style.setProperty('--feature-accent',colors[i]);
    section.style.setProperty('--feature-flower',i===20?'#a4614e':'#b69b6c');
    document.querySelector('.scene').style.setProperty('--detail-accent',colors[i]);
    const dateLine = document.querySelector('.scene-term-date');
    if(dateLine) dateLine.textContent = `${t.season}季 · ${date.date.toLocaleString('zh-CN')} · ${date.verified?'香港天文台（精度至分钟）':'交节时间估算'} · 设备本地时间`;
    document.querySelector('#scene-number').textContent = `${String(i+1).padStart(2,'0')} / 24`;
    document.title = `${t.name} · 四季风物`;
    const quote = poemSources[i] && poems[i] ? `<blockquote>${poems[i][0]}</blockquote><p>—— ${i===0?'宋·张栻《立春偶成》':poems[i][1]}</p><a href="${poemSources[i]}">查阅诗句出处 ↗</a>` : '<blockquote>相关诗词，待核实后补充。</blockquote><p>传统诗词出处仍需逐条考证。</p>';
    section.innerHTML = `<section class="feature-intro feature-wrap"><div class="feature-picture"><img src="${imgPath(i)}" data-fallback="images/solar-terms/${visualNames[i]}.svg" alt="${t.name}自然风景" loading="lazy"><span>${String(i+1).padStart(2,'0')} / ${visualEnglish[i]}</span></div><div class="feature-copy"><p class="eyebrow">01 / THE SEASON IN VIEW</p><h2>读懂${t.name}<br><em>与天地同频</em></h2><p class="feature-lead">${t.description}</p><dl><div><dt>时令之景</dt><dd>${flora[i]}</dd></div><div><dt>交节时刻</dt><dd>${date.date.toLocaleString('zh-CN')}<br><small>${date.verified?'香港天文台（精度至分钟）':'太阳黄经近似估算'} · 设备本地时间</small></dd></div></dl><p class="feature-note">气候与物候因地区、年份而异，节气描述主要反映传统中原时序。</p></div></section>
    <section class="feature-hou"><div class="feature-wrap"><p class="eyebrow">02 / THREE PENTADS</p><h2>一节有三候</h2><p class="feature-note">古人以约五日为一候，记录所见与想象。</p><div class="hou-editorial">${hs.map((h,n)=>`<article class="hou-card"><div class="hou-card-head"><span class="hou-number">0${n+1}</span><img src="${iconPath((i+n)%24)}" alt="" loading="lazy"><span class="hou-period">\u7ea6\u4e94\u65e5</span></div><div class="hou-card-copy"><small>${['\u521d\u5019','\u4e8c\u5019','\u4e09\u5019'][n]} / \u7269\u5019\u4e0e\u65f6\u5e8f</small><h3>${h}</h3><p>${describeHou(h,n)}</p><div class="hou-caption"><i></i><span>\u4f20\u7edf\u7269\u5019\u8bb0\u5f55</span></div></div></article>`).join('')}</div><p class="feature-note">传统物候并非现代科学结论，也不必然适用于所有地区。<a href="https://www.ciae.com.cn/detail/zh/147.html">三候资料来源 ↗</a></p></div></section>
    <section class="feature-custom feature-wrap" data-term="${i}"><div><p class="eyebrow">03 / SEASONAL LIVING</p><h2>风物与人间</h2><p>在不同地方，时节被写进日常生活。</p><div class="custom-lines"><p><small>传统习俗</small><strong>${customs[i]}</strong><span class="living-art living-art--custom" data-term="${i}" data-kind="${customMotifFor(customs[i])}" aria-hidden="true"><i></i><b></b><em></em></span></p><p><small>时令饮食</small><strong>${foods[i]}</strong><span class="living-art living-art--food" data-term="${i}" data-kind="${foodMotifFor(foods[i])}" aria-hidden="true"><i></i><b></b><em></em></span></p></div><p class="feature-note">以上为民间例子，习俗和饮食因地域、家庭及年代而异。</p><a href="culture.html?term=${i}#selected-culture">走进节气文化 ↗</a></div><aside class="season-detail-note" aria-label="${t.name}\u65f6\u4ee4\u610f\u8c61"><span class="note-kicker">SEASONAL FIELD NOTE <i>${String(i+1).padStart(2,'0')}</i></span><figure class="season-photo"><img src="${imgPath(i)}" data-fallback="images/solar-terms/${visualNames[i]}.svg" alt="${t.name}?????${flora[i]}" loading="lazy"><figcaption>${String(i+1).padStart(2,'0')} / ${visualEnglish[i]}</figcaption></figure><div class="note-copy"><small>${t.name} \u00b7 ${visualEnglish[i]}</small><strong>${flora[i]}</strong><span class="note-caption">\u8282\u4ee4\u610f\u8c61 \u00b7 \u56db\u65f6\u98ce\u7269</span></div></aside></section>
    <section id="food-film" class="meal-film" aria-labelledby="meal-title"></section>
    <section class="feature-poem"><div class="feature-wrap"><p class="eyebrow">04 / WORDS OF THE SEASONS</p><h2>留一首诗给时光</h2>${quote}<span class="poem-seal" aria-hidden="true">四<br>时</span></div></section>
    <section class="feature-question feature-wrap"><div><p class="eyebrow">05 / A MOMENT TO THINK</p><h2>关于${t.name}，你知道吗？</h2><p>${t.name}在传统二十四节气的四季划分中属于哪个季节？</p><div class="feature-options">${seasons.map(s=>`<button type="button" data-answer="${s}">${s}季</button>`).join('')}</div><p class="quiz-feedback" role="status" aria-live="polite"></p></div><div class="feature-next"><p class="eyebrow">CONTINUE THE JOURNEY</p><p>继续探索相邻的节气</p><a href="seasons.html?term=${previous}">${terms[previous].name} ↗</a><a href="seasons.html?term=${next}">${terms[next].name} ↗</a></div></section>
    <nav class="feature-nav" aria-label="节气前后导航"><a href="seasons.html?term=${previous}"><small>上一节气</small>← ${terms[previous].name}</a><div><small>当前节气</small>${t.name}</div><a href="seasons.html?term=${next}"><small>下一节气</small>${terms[next].name} →</a><a class="feature-calendar" href="calendar.html?term=${i}">返回节气日历 ↗</a></nav>`;
    installFallbacks(section);
    mountMealFilm(section.querySelector(".meal-film"), i);
    section.querySelectorAll('[data-answer]').forEach(button => button.addEventListener('click',()=>{
      const correct = button.dataset.answer === t.season;
      section.querySelector('.quiz-feedback').textContent = correct ? `回答正确！${t.name}属于${t.season}季。` : `再了解一下：${t.name}属于${t.season}季。二十四节气按四立划分四季。`;
    }));
  }
  document.querySelectorAll('.season-group button').forEach((button,i)=>button.addEventListener('click',()=>render(i)));
  render(Number(document.querySelector('#particles').dataset.scene) || 0);
})();
