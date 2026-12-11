// 四季页只维护选中状态；可见飘落物由 season-fall.js 绘制。
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches, sceneIndex = 0;
const canvas = document.querySelector('#particles');
function setScene(i) {
  if (!Number.isInteger(i) || i < 0 || i >= 24) return;
  sceneIndex = i;
  canvas.dataset.scene = String(i);
  document.dispatchEvent(new CustomEvent('solar:scene', {detail: i}));
}
function sizeSeasonCanvas() { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; }
sizeSeasonCanvas(); setScene(0);
addEventListener('resize', sizeSeasonCanvas);
const pauseButton = document.querySelector('#pause');
pauseButton.textContent = paused ? '继续动画' : '暂停动画';
pauseButton.setAttribute('aria-pressed', String(paused));
pauseButton.addEventListener('click', () => {
  paused = !paused;
  pauseButton.textContent = paused ? '继续动画' : '暂停动画';
  pauseButton.setAttribute('aria-pressed', String(paused));
});
document.querySelector('#fullscreen')?.addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.querySelector('#hero').requestFullscreen?.();
});
