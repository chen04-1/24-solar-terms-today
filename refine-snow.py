from pathlib import Path
f=Path(__file__).parent/'js'/'animation.js'
s=f.read_text(encoding='utf-8')
s=s.replace("else if(type==='ice'||type==='frost')", "else if(type==='snow'&&sceneIndex===20){ctx.globalAlpha=p.a*(p.layer===0?.4:p.layer===1?.65:.8);if(p.layer===0)ctx.filter='blur(1px)';let r=p.r*(p.layer===2?1.7:p.layer===1?1:.6);for(let k=0;k<3;k++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.stroke()}}else if(type==='ice'||type==='frost')")
f.write_text(s,encoding='utf-8')
