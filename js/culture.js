
const cultureVisuals = [
  ['qingming', 'ORIGIN / THE SOLAR PATH'],
  ['jingzhe', 'PHENOLOGY / THREE SIGNS'],
  ['guyu', 'LIFE / SEASONAL RHYTHM'],
  ['daxue', 'POETRY / WORDS OF TIME']
];
document.querySelectorAll('.culture-grid article').forEach((article, i) => {
  const [image, label] = cultureVisuals[i] || cultureVisuals[0];
  const visual = document.createElement('figure');
  visual.className = 'culture-visual';
  visual.innerHTML = `<img src="images/solar-terms/${image}.jpg" alt="${terms[i * 5]?.name || ''}????" loading="lazy"><figcaption>${label}<span>0${i + 1}</span></figcaption>`;
  visual.querySelector('img').addEventListener('error', event => {
    event.currentTarget.src = `images/solar-terms/${image}.svg`;
  }, { once: true });
  article.prepend(visual);
});

let sel=document.querySelector('#termSelect');terms.forEach(t=>sel.add(new Option(t.name,t.name)));document.querySelector('#feedback').onsubmit=e=>{e.preventDefault();let data=Object.fromEntries(new FormData(e.target));try{localStorage.setItem('solar-feedback',JSON.stringify(data));document.querySelector('#feedbackResult').textContent='留言已保存在本设备，不会发送至服务器。';e.target.reset()}catch{document.querySelector('#feedbackResult').textContent='无法保存，请检查浏览器存储设置。'}};