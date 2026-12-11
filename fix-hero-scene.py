from pathlib import Path
f=Path(__file__).parent/'js'/'animation.js'
s=f.read_text(encoding='utf-8').replace('scenery(w,h,motif,color,time);particles.forEach',"if(!(canvas.closest('.hero')&&sceneIndex===20))scenery(w,h,motif,color,time);particles.forEach")
f.write_text(s,encoding='utf-8')
