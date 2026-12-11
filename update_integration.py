from pathlib import Path
p=Path(__file__).parent
for name in ['index.html','calendar.html','seasons.html','culture.html','about.html']:
 f=p/name;s=f.read_text(encoding='utf-8');s=s.replace('</body>', '<script src="js/enhancements.js"></script></body>');f.write_text(s,encoding='utf-8')
f=p/'js/main.js';s=f.read_text(encoding='utf-8');s=s.replace("+'（估算）';document.querySelector('#countdown')", "+(c.current.verified?'（香港天文台，精度至分钟）':'（估算）');document.querySelector('#countdown')")
s=s.replace("${Math.floor(d/1000)%60} 秒`", "${Math.floor(d/1000)%60} 秒${c.next.verified?'（香港天文台）':'（估算）'}`")
f.write_text(s,encoding='utf-8')
f=p/'calendar.html';s=f.read_text(encoding='utf-8').replace('交节时刻为太阳黄经的近似计算，非官方天文历表；显示为设备本地时间。','2026 年采用香港天文台年历时刻（精度至分钟）；其他年份为太阳黄经近似估算。显示为设备本地时间。');f.write_text(s,encoding='utf-8')
