from pathlib import Path
p=Path(__file__).parent
for name in ('index.html','seasons.html'):
 f=p/name;s=f.read_text(encoding='utf-8').replace('<script src="js/main.js"></script>','<script src="js/visual-scenes.js"></script><script src="js/main.js"></script>');f.write_text(s,encoding='utf-8')
