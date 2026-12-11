from pathlib import Path
import json,re
p=Path(__file__).parent
names='lichun yushui jingzhe chunfen qingming guyu lixia xiaoman mangzhong xiazhi xiaoshu dashu liqiu chushu bailu qiufen hanlu shuangjiang lidong xiaoxue daxue dongzhi xiaohan dahan'.split()
motifs=[]
for name in names:
 text=(p/'images'/'icons'/'24-solar-terms'/f'{name}.svg').read_text(encoding='utf-8')
 body=text.split('>',1)[1].rsplit('</svg>',1)[0]
 body=re.sub(r'<title>.*?</title>','',body)
 body=re.sub(r'<(path|circle|ellipse)\b',r'<\1 pathLength="1"',body)
 motifs.append(body)
target=p/'js'/'paint-motifs.js'
if target.exists():raise FileExistsError(target)
target.write_text('// 本地原创线描元素，由 24 个独立 SVG 图标生成。\nconst paintMotifs='+json.dumps(motifs,ensure_ascii=False)+';\n',encoding='utf-8')
