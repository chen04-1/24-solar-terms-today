from pathlib import Path
p=Path(__file__).parent
for name in ('index.html','seasons.html','calendar.html'):
 f=p/name;s=f.read_text(encoding='utf-8').replace('<script src="js/solar-terms.js"></script>','<script src="js/asset-manifest.js"></script><script src="js/solar-terms.js"></script>');f.write_text(s,encoding='utf-8')
