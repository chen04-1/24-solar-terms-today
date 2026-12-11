from pathlib import Path
f=Path(__file__).parent/'js/animation.js'
s=f.read_text(encoding='utf-8')
old="else{ctx.beginPath();ctx.arc(0,0,p.r*(type==='glow'?2:1),0,7);if(type==='firefly'||type==='glow'){ctx.shadowColor=color;ctx.shadowBlur=15}ctx.fill()}ctx.restore()"
new="""else if(type==='insect'){ctx.fillStyle='#243c31';ctx.beginPath();ctx.ellipse(0,0,p.r*.6,p.r*1.1,0,0,7);ctx.fill();ctx.globalAlpha*=.6+.4*Math.sin(time*8+p.phase);ctx.beginPath();ctx.ellipse(-p.r,0,p.r,.5*p.r,-.4,0,7);ctx.ellipse(p.r,0,p.r,.5*p.r,.4,0,7);ctx.fill()}else if(type==='blizzard'){ctx.beginPath();ctx.moveTo(-p.r*3,0);ctx.lineTo(p.r*3,0);ctx.lineWidth=1+p.layer;ctx.stroke()}else if(type==='dew'){ctx.beginPath();ctx.arc(0,0,p.r,0,7);ctx.fill();ctx.globalAlpha=.9;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-p.r/3,-p.r/3,p.r/4,0,7);ctx.fill()}else{ctx.beginPath();ctx.arc(0,0,p.r*(type==='glow'?2:1),0,7);if(type==='firefly'||type==='glow'){ctx.globalAlpha*=.5+.5*Math.sin(time*2+p.phase);ctx.shadowColor=color;ctx.shadowBlur=15}ctx.fill()}ctx.restore()"""
if old not in s: raise RuntimeError('particle code changed')
f.write_text(s.replace(old,new),encoding='utf-8')
