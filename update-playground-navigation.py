from pathlib import Path
p=Path(__file__).parent
for name in ['index.html','calendar.html','seasons.html','culture.html','project-info.html']:
 f=p/name;s=f.read_text(encoding='utf-8')
 s=s.replace('<a href="about.html">关于我们</a>','<a href="about.html">互动乐园</a>')
 s=s.replace('<a href="about.html">演示视频</a>','<a href="project-info.html">演示视频</a>')
 f.write_text(s,encoding='utf-8')
