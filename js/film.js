(() => {
  const frame = document.querySelector('.film-frame');
  if (!frame) return;

  const video = frame.querySelector('video');
  const cover = frame.querySelector('.film-cover');
  const error = frame.parentElement.querySelector('.media-error');
  function showError() {
    error.hidden = false;
    cover.hidden = true;
    video.controls = true;
  }
  video.addEventListener('error', showError);
  video.querySelector('source').addEventListener('error', showError);
  video.addEventListener('playing', () => { error.hidden = true; });

  const music = document.getElementById('audio');
  if (music) {
    music.addEventListener('play', () => video.pause());
    video.addEventListener('play', () => music.pause());
    music.addEventListener('pause', () => {
      document.getElementById('audioStatus').textContent = '已暂停';
    });
  }

  // 初次播放前显示整张可点击的封面，播放时保留浏览器原生控制条。
  function playFrom(seconds) {
    cover.hidden = true;
    video.controls = true;
    video.currentTime = seconds;
    video.play().catch(reason => {
      if (reason.name !== 'AbortError' && reason.name !== 'NotAllowedError') showError();
    });
  }

  video.controls = false;
  cover.hidden = false;
  cover.addEventListener('click', () => {
    playFrom(0);
    video.focus({ preventScroll: true });
  });
  video.addEventListener('ended', () => {
    if (document.fullscreenElement === video) return;
    cover.hidden = false;
    video.controls = false;
  });

  const chapters = [...document.querySelectorAll('.chapters button')];
  if (!chapters.length) return;

  const hero = document.getElementById('hero');
  const topButton = document.getElementById('top');
  if (hero && topButton && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      topButton.hidden = entry.isIntersecting;
    }).observe(hero);
  }

  function markChapter() {
    const time = video.currentTime;
    // 最后四秒是片尾。
    chapters.forEach((button, index) => {
      const end = Number(chapters[index + 1]?.value ?? 92);
      if (time >= Number(button.value) && time < end) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }
  video.addEventListener('timeupdate', markChapter);
  video.addEventListener('seeked', markChapter);
  chapters.forEach(button => button.addEventListener('click', () => {
    playFrom(Number(button.value));
    const rect = video.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > innerHeight) video.scrollIntoView({ block: 'center' });
  }));
})();
