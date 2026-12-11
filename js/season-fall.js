// 四季页的粒子只在切换场景或跨越移动断点时创建，不逐帧操作 DOM。
(() => {
  const scene = document.querySelector('.scene');
  if (!scene) return;
  const configs = [
    [['petal','catkin'],24], [['rain','drop'],30], [['petal','glimmer','insect'],21],
    [['petal'],26], [['petal','rain'],28], [['rain','leaf'],26],
    [['leaf','petal'],22], [['grain','leaf'],23], [['awn','grain'],26],
    [['lotus','firefly'],21], [['lotusleaf','glimmer'],18], [['lotus','drop'],22],
    [['ginkgo','maple'],25], [['brownleaf'],24], [['drop'],18],
    [['osmanthus','ginkgo'],25], [['maple','drop'],23], [['darkmaple','crystal'],22],
    [['brownleaf','snow'],22], [['snow','crystal'],21], [['snow','snow','crystal'],42],
    [['snow','crystal'],26], [['snow','crystal'],30], [['snow','crystal','mist'],36]
  ];
  const host = document.createElement('div');
  host.className = 'season-fall'; host.setAttribute('aria-hidden','true');
  scene.insertBefore(host, scene.querySelector('.scene-copy'));
  const mobile = matchMedia('(max-width: 700px)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let current = sceneIndex;
  function build(i) {
    if (!configs[i]) return;
    current = i;
    host.dataset.term = String(i);
    const [types, desktopCount] = configs[i];
    const count = mobile.matches ? Math.max(9, Math.round(desktopCount * .52)) : desktopCount;
    const fragment = document.createDocumentFragment();
    for (let n = 0; n < count; n++) {
      const depth = n % 3;
      const type = types[Math.floor(n / 3) % types.length];
      const flake = document.createElement('i');
      flake.className = `fall-item fall-${type} depth-${depth}`;
      const size = (depth === 0 ? .65 : depth === 1 ? 1 : 1.4) * (0.8 + Math.random() * .4);
      flake.style.cssText = `--x:${3+Math.random()*94}%;--size:${size.toFixed(2)};--duration:${(8+Math.random()*9+depth*2).toFixed(1)}s;--delay:${(-Math.random()*17).toFixed(1)}s;--drift:${Math.round(35+Math.random()*85)}px;--angle:${Math.round(Math.random()*360)}deg`;
      if (type === 'snow' || type === 'crystal') flake.innerHTML = '<span></span><span></span><span></span>';
      fragment.append(flake);
    }
    host.replaceChildren(fragment);
  }
  function syncState() { host.classList.toggle('is-paused', paused || document.hidden || reduce.matches); }
  document.addEventListener('solar:scene', e => build(e.detail));
  document.querySelector('#pause')?.addEventListener('click', syncState);
  document.addEventListener('visibilitychange', syncState);
  mobile.addEventListener('change', () => build(current));
  reduce.addEventListener('change', syncState);
  build(current); syncState();
})();
