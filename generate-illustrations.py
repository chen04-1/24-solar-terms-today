from pathlib import Path
import math, random
p=Path(__file__).parent/'images'/'solar-terms'; p.mkdir(parents=True,exist_ok=True)
names='lichun yushui jingzhe chunfen qingming guyu lixia xiaoman mangzhong xiazhi xiaoshu dashu liqiu chushu bailu qiufen hanlu shuangjiang lidong xiaoxue daxue dongzhi xiaohan dahan'.split()
palettes=[('#dce8d9','#668a76','#e9b5ae'),('#cadfe0','#627e7c','#b2d7dc'),('#d6dabc','#67795f','#f5d988'),('#e7e6db','#839982','#efb9bb'),('#d6e2da','#708b80','#b5d4c9'),('#d7e4c8','#62836a','#accb83'),('#d4e4d6','#578071','#adcba1'),('#e3e8c9','#809268','#c9d79b'),('#eee0af','#997f4f','#e2c37b'),('#d7e2c0','#648577','#f5e49c'),('#eed9b5','#a8855f','#f4d585'),('#d5e3d5','#588177','#e5aeb0'),('#ead6b1','#988058','#e6bc71'),('#e6c9ba','#947d76','#e5a57e'),('#dbe3db','#78938b','#e0f1e8'),('#e8dfc2','#958767','#edca83'),('#e2c8b5','#8a7162','#cb6a4a'),('#d6ded7','#7c8d86','#eef1df'),('#d9e0df','#70817f','#c2d0cf'),('#dae5e6','#83989b','#f1f5f3'),('#dbe8eb','#708b8c','#bb5354'),('#b8cbd3','#516b78','#de925e'),('#d3e6ed','#728f9e','#e9faff'),('#c5d9df','#69808c','#edf7f7')]
for i,(name,(sky,hill,accent)) in enumerate(zip(names,palettes)):
 random.seed(i); parts=[]
 def add(x):parts.append(x)
 # Layered wash silhouettes and a river establish a common visual language.
 add(f'<path d="M0 300 Q120 115 240 280 Q360 80 510 295 Q640 155 800 290 V500 H0Z" fill="{hill}" opacity=".25"/><path d="M0 355 Q140 240 275 330 Q440 195 610 330 Q720 260 800 315 V500 H0Z" fill="{hill}" opacity=".62"/><path d="M0 410 Q240 355 400 420 T800 405 V500 H0Z" fill="{hill}"/><path d="M230 500 Q430 390 800 410 Q570 424 410 500Z" fill="{sky}" opacity=".55"/>')
 if i in [0,3,4,5,12,15,16,17,18,20]:
  add('<path d="M795 500 Q700 310 705 125 M705 290 Q630 250 590 175 M705 220 Q765 150 790 110" stroke="#465e53" stroke-width="13" fill="none" stroke-linecap="round"/>')
  for j in range(30):
   x=random.randrange(575,800);y=random.randrange(100,340);r=random.randrange(3,10);add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{accent}" opacity=".85"/>')
 if i in [1,4,5]:
  for j in range(50):
   x=random.randrange(800);y=random.randrange(360);add(f'<path d="M{x} {y} l-8 25" stroke="#edf9f4" opacity=".55"/>')
 if i==2:
  add('<path d="M630 30 L575 130 L630 126 L568 220" fill="none" stroke="#fff4b8" stroke-width="7"/><ellipse cx="650" cy="385" rx="24" ry="13" fill="#324d42"/><circle cx="674" cy="382" r="8" fill="#324d42"/>')
 if i in [6,9,11]:
  for j in range(5):
   x=500+j*58;y=405+j%2*20;add(f'<ellipse cx="{x}" cy="{y}" rx="44" ry="13" fill="#729e78"/><path d="M{x} {y-7} q-20 -25 0 -45 q20 20 0 45" fill="{accent}"/>')
 if i in [7,8,12]:
  for j in range(27):
   x=420+j*15;y=450-random.randrange(40);add(f'<path d="M{x} 500 Q{x-8} 465 {x} {y}" stroke="{accent}" stroke-width="3" fill="none"/><ellipse cx="{x}" cy="{y}" rx="4" ry="13" fill="{accent}"/>')
 if i in [19,20,21,22,23]:
  for j in range(60):
   x=random.randrange(800);y=random.randrange(500);r=random.randrange(1,5);add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" opacity=".75"/>')
 if i==21:
  add('<path d="M610 0v120 M700 0v75" stroke="#e5c497" stroke-width="3"/><ellipse cx="610" cy="140" rx="19" ry="25" fill="#cb6550"/><ellipse cx="700" cy="95" rx="19" ry="25" fill="#cb6550"/>')
 if i in [10,13]:add(f'<circle cx="635" cy="145" r="63" fill="{accent}" opacity=".6"/>')
 if i in [14,15,22]:
  for j in range(20):
   x=random.randrange(420,790);y=random.randrange(180,460);add(f'<circle cx="{x}" cy="{y}" r="{random.randrange(2,7)}" fill="{accent}" opacity=".75"/>')
 svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{sky}"/><stop offset="1" stop-color="#f3efe2"/></linearGradient></defs><rect width="800" height="500" fill="url(#sky)"/>{''.join(parts)}</svg>'''
 (p/(name+'.svg')).write_text(svg,encoding='utf-8')
