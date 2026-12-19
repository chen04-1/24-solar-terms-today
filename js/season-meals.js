// 旁白文案和视频使用相同的节气文件名。标题与食物名称沿用详情页数据。
const mealNotes = {
  lichun: { intro: '咬一口春天。', meal: '春饼里卷上炒熟的豆芽，再添胡萝卜丝和黄瓜条。', tip: '春寒未尽', advice: '早晚出门，带一件薄外套，等到午后暖和了再脱。' },
  yushui: { intro: '一场雨，几竿新笋。', meal: '春笋剥壳切片，先焯水，再和香菇一起炒熟。', tip: '雨天出行', advice: '出门前看一眼降雨预报，随身带伞，雨后慢走。' },
  jingzhe: { intro: '春雷响，尝一口梨。', meal: '把梨洗净，去核切成小块，加些清水，慢慢炖到软甜。', tip: '听见雷声', advice: '尽快进入有防雷设施的建筑，别在大树下躲雨。' },
  chunfen: { intro: '一盘春菜，满桌新绿。', meal: '挑一把嫩菠菜，洗净焯熟，拌入蒜末，淋几滴香油。', tip: '尝鲜有度', advice: '踏青时，别凭叶子猜菜名，不认识的野菜不采也不吃。' },
  qingming: { intro: '一只青团，裹住春色。', meal: '掰开青团，豆沙藏在糯米皮里，配一杯温茶，慢慢尝。', tip: '踏青之前', advice: '先看天气，再选好步道，雨天绕开湿滑的石阶。' },
  guyu: { intro: '新茶入盏，满室清香。', meal: '取一小撮谷雨前后采的绿茶，注水，看嫩芽在杯中舒展。', tip: '收好春茶', advice: '取茶用干燥的茶匙，茶罐盖紧，远离灶台和水汽。' },
  lixia: { intro: '把初夏盛进碗里。', meal: '豌豆、笋丁和米焖成立夏饭，加几粒熟火腿丁，咸香入味。', tip: '米饭趁鲜', advice: '按人数准备饭量，剩饭及时冷藏，再吃要热透。' },
  xiaoman: { intro: '麦粒渐满，菜有微苦。', meal: '选购可食用的苦菜，洗净焯熟，加一点蒜泥和醋，拌匀上桌。', tip: '认准食材', advice: '野外的叶子看起来相似，拿不准品种，就别采来吃。' },
  mangzhong: { intro: '麦子黄了，梅子还青。', meal: '青梅洗净去核，煮成酸甜的梅酱，抹在面包上，薄薄一层就好。', tip: '忙里歇一歇', advice: '赶上高温天，避开正午，户外劳作记得到阴凉处休息。' },
  xiazhi: { intro: '长长的白昼，一碗面。', meal: '面条煮熟，铺上黄瓜丝，把调开的芝麻酱淋在面上。', tip: '凉拌有讲究', advice: '切黄瓜用干净的刀和案板，和处理生肉的那套分开。' },
  xiaoshu: { intro: '暑气渐浓，饺子上桌。', meal: '把韭菜切碎，拌入炒好的鸡蛋，包进面皮，煮一盘鲜香的饺子。', tip: '暑天出门', advice: '随身带一瓶水，分几次喝，别等口渴了才想起补水。' },
  dashu: { intro: '树荫下，歇一歇。', meal: '有些地方，三伏天会饮伏茶。各家用料不同，喝前先问一问。', tip: '盛夏避暑', advice: '高温时少在烈日下停留，到阴凉处歇脚，及时喝水。' },
  liqiu: { intro: '一口秋桃，暑气犹在。', meal: '挑一只熟透的秋桃，洗净去核，切成小瓣，和原味酸奶一起吃。', tip: '秋来暑未退', advice: '立秋后也会有炎热的日子，还得看气温，出门记得遮阳。' },
  chushu: { intro: '薄切一盘，留住鸭香。', meal: '把熟鸭肉切成薄片，配上葱丝和黄瓜，卷进薄饼。', tip: '熟食分开切', advice: '切熟鸭肉的刀和案板，别和处理生禽的混用。' },
  bailu: { intro: '晨有露，果有甜。', meal: '龙眼洗净，剥壳去核，果肉配一小碗温热的银耳羹。', tip: '早晚添衣', advice: '清晨要是有凉意，带件外套，午后升温了，再适当减衣。' },
  qiufen: { intro: '一把秋菜，一碗清汤。', meal: '瘦肉切片，和时令青菜煮汤，等肉片熟透，再端上桌。', tip: '菜叶洗仔细', advice: '把叶片一片片掰开，用流动的清水洗净叶柄和叶缝。' },
  hanlu: { intro: '小小芝麻，炒出香气。', meal: '熟黑芝麻轻轻碾碎，撒在热米饭上，拌出一碗香。', tip: '趁香现磨', advice: '一次只磨一餐的量，其余的芝麻密封放在阴凉处。' },
  shuangjiang: { intro: '枝头一点橙红。', meal: '选一只熟透的软柿子，洗净去蒂，用小勺舀着吃。', tip: '秋游看路', advice: '赏红叶时留心脚下，遇到带霜的台阶，放慢脚步。' },
  lidong: { intro: '面皮里，包住冬意。', meal: '白菜切碎，和肉馅拌匀，捏紧饺子边，煮到馅心熟透。', tip: '包完别忘了', advice: '碰过生肉馅，先把手洗干净，再去拿盛熟饺子的盘子。' },
  xiaoxue: { intro: '一块糍粑，软糯香甜。', meal: '糍粑切成小块，煎到两面金黄，出锅后，淋上少许红糖汁。', tip: '热食慢尝', advice: '刚出锅的糍粑又热又黏，先放一放，分成小口慢慢吃。' },
  daxue: { intro: '寒风里，飘来腊香。', meal: '腊肉蒸熟切薄片，配蒜苗快炒，几片腊肉就能给一盘菜添香。', tip: '调味留一手', advice: '腊肉本身有咸味，多配蔬菜，起锅前先尝一尝，再决定加盐。' },
  dongzhi: { intro: '长夜里，围坐一桌。', meal: '有的家里包饺子，有的煮汤圆。轻轻舀开汤圆，满是芝麻香。', tip: '当心热馅', advice: '汤圆的内馅可能还很烫，先用勺子分开，晾一晾再吃。' },
  xiaohan: { intro: '寒风起，蒸一笼糯米饭。', meal: '糯米配上香菇丁和胡萝卜丁，一起蒸熟，趁热盛进小碗。', tip: '冰雪慢行', advice: '路上有积雪，穿上防滑鞋，尽量绕开冰面，迈小步慢走。' },
  dahan: { intro: '一锅杂粮，慢慢熬。', meal: '赶上腊八节，把米、豆和红枣，一起熬成一锅绵软的腊八粥。', tip: '守好粥锅', advice: '熬粥别离开灶台，不时搅一搅，免得糊底或溢锅。' }
};

function mountMealFilm(root, index) {
  const key = visualNames[index];
  const notes = mealNotes[key];
  const title = terms[index].name;
  const url = `video/flavors/${key}.mp4`;
  const volume = Math.floor(index / 6);
  const number = String(index + 1).padStart(2, '0');

  root.innerHTML = `
    <div class="feature-wrap meal-layout">
      <div class="meal-screen">
        <video width="1280" height="720" playsinline preload="none" aria-label="${title}食记，${foods[index]}的吃法与生活提醒" src="${url}">
          <a href="${url}">打开${title}短片</a>
        </video>
        <button type="button" class="meal-cover" aria-label="播放${title}食记，23 秒">
          <span class="meal-inscription">
            <span class="meal-term">${title}<small>食记</small></span>
            <span class="meal-verse">${notes.intro}</span>
            <span class="meal-play"><i aria-hidden="true"></i> 播放短片　00:23</span>
          </span>
          <img src="assets/flavors/${key}.webp" width="500" height="500" loading="lazy" alt="">
        </button>
      </div>
      <div class="meal-text">
        <p class="meal-serial">节气食记 <span>${number} / 24</span></p>
        <h2 id="meal-title">${title} · ${foods[index]}</h2>
        <dl>
          <dt>时令吃法</dt><dd>${notes.meal}</dd>
          <dt>${notes.tip}</dt><dd>${notes.advice}</dd>
        </dl>
        <p class="meal-error" role="status" hidden>暂时无法播放，<a href="${url}">直接打开视频</a></p>
      </div>
      <div class="meal-library">
        <div class="meal-choices">
          <h3>四季选集</h3>
          <div role="group" aria-label="按季节浏览短片">
            ${seasons.map((season, n) => `<button type="button" data-volume="${n}" aria-pressed="${n === volume}">${season}季</button>`).join('')}
          </div>
        </div>
        <div class="meal-list" role="group" aria-label="节气短片"></div>
        <p class="meal-caption">各地食俗不同，吃法仅供参考。出行请留意当地天气。</p>
        <details class="meal-references">
          <summary>制作与参考资料</summary>
          <p>本系列采用 AI 食物插画、普通话合成旁白和《四时有信》配乐。饮食示例取自本站节气资料，生活提醒参考以下内容。</p>
          <a href="https://www.cnts.gov.cn/jmtssghz/gkmlpt/content/2/2972/post_2972424.html">食品安全五要点</a>
          <a href="https://www.samr.gov.cn/xw/zj/art/2023/art_ef7ab7e7dbd64511b3f75c0fc6ff4587.html">野菜食用提示</a>
          <a href="https://www.yantai.gov.cn/col/col92865/art/2026/art_02872ad554194856ab30b4075dad5e77.html">春菜处理</a>
          <a href="https://wjw.hubei.gov.cn/bmdt/jkhb/spyy/202602/t20260204_5870264.shtml">餐桌减盐</a>
          <a href="https://www.weather.com.cn/tianjin/tqyw/08/3832321.shtml">雷雨避险</a>
          <a href="https://www.ndcpa.gov.cn/jbkzzx/c100008/common/content/content_1683807837287215104.html">高温防护</a>
          <a href="https://gaj.huaibei.gov.cn/jwzx/jfts/58066065.html">雪天出行</a>
        </details>
      </div>
    </div>`;

  const video = root.querySelector('video');
  const cover = root.querySelector('.meal-cover');
  const error = root.querySelector('.meal-error');
  const list = root.querySelector('.meal-list');
  const filters = root.querySelectorAll('[data-volume]');

  function displayShelf(n) {
    filters.forEach((button, k) => button.setAttribute('aria-pressed', String(n === k)));
    list.innerHTML = terms.slice(n * 6, n * 6 + 6).map(t => `
      <a href="seasons.html?term=${t.i}#food-film" data-episode="${t.i}" ${t.i === index ? 'aria-current="true"' : ''}>
        <img src="assets/flavors/${visualNames[t.i]}.webp" alt="" width="500" height="500" loading="lazy">
        <span>${t.name}<small>${foods[t.i]}</small></span>
      </a>`).join('');
  }
  filters.forEach((button, n) => button.addEventListener('click', () => displayShelf(n)));
  displayShelf(volume);

  function play() {
    cover.hidden = true;
    video.controls = true;
    video.focus({ preventScroll: true });
    const bounds = video.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
      video.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    video.play().catch(reason => {
      if (reason.name !== 'AbortError' && reason.name !== 'NotAllowedError') error.hidden = false;
    });
  }
  cover.addEventListener('click', play);
  video.addEventListener('error', () => { error.hidden = false; });
  video.addEventListener('playing', () => { error.hidden = true; });
  video.addEventListener('ended', () => {
    if (document.fullscreenElement === video) return;
    video.controls = false;
    cover.hidden = false;
    if (document.activeElement === video) cover.focus({ preventScroll: true });
  });
  list.addEventListener('click', event => {
    const link = event.target.closest('[data-episode]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const next = Number(link.dataset.episode);
    const button = document.querySelectorAll('.season-group button')[next];
    if (!button) return;
    event.preventDefault();
    if (next !== index) {
      video.pause();
      // 沿用节气选择器，同步更新风物、三候、诗词和地址。
      history.replaceState(null, '', link.href);
      button.click();
    }
    const film = document.getElementById('food-film');
    film.scrollIntoView({ block: 'start', behavior: 'instant' });
    if (next === index) play();
    else film.querySelector('.meal-cover').click();
  });
}
