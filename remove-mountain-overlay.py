from pathlib import Path
f=Path(__file__).parent/'js/animation.js'
s=f.read_text(encoding='utf-8').replace("if(['hills','plum','frozen'].includes(m)){", "if(['hills','plum','frozen'].includes(m)&&!document.querySelector('.visual-layer')){")
f.write_text(s,encoding='utf-8')
