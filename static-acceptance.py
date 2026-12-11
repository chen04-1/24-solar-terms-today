"""Inventory local references without changing site files."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
from bs4 import BeautifulSoup
import re, json, os, hashlib
root=Path(__file__).parent
missing=[];links=[];empty=[]
pages=['index.html','calendar.html','seasons.html','culture.html','about.html']
def check(source,value,kind):
    if not value or value=='#':
        empty.append([str(source.relative_to(root)),kind,value]);return
    if value.startswith(('data:','http:','https:','mailto:','tel:','#','javascript:')):return
    part=unquote(urlsplit(value).path)
    if not part:return
    target=(source.parent/part).resolve()
    if not target.exists():missing.append([str(source.relative_to(root)),kind,value])
    elif kind=='href' and target.suffix=='.html':links.append([str(source.relative_to(root)),value])
for name in pages:
    f=root/name;soup=BeautifulSoup(f.read_text(encoding='utf-8'),'html.parser')
    for e in soup.select('[src],[href]'):
        if e.has_attr('src'):check(f,e['src'],'src')
        if e.has_attr('href'):check(f,e['href'],'href')
for f in (root/'css').glob('*.css'):
    for m in re.finditer(r'url\(\s*[\'"]?([^\)\'\"]+)',f.read_text(encoding='utf-8')):check(f,m.group(1).strip(),'css-url')
names='lichun yushui jingzhe chunfen qingming guyu lixia xiaoman mangzhong xiazhi xiaoshu dashu liqiu chushu bailu qiufen hanlu shuangjiang lidong xiaoxue daxue dongzhi xiaohan dahan'.split()
images=[root/'images'/'solar-terms'/f'{n}.{ext}' for n in names for ext in ['jpg','svg']]
for p in images:
    if not p.is_file():missing.append(['dynamic-resource','image',str(p.relative_to(root))])
hashes=[hashlib.sha256((root/'images'/'solar-terms'/f'{n}.jpg').read_bytes()).hexdigest() for n in names if (root/'images'/'solar-terms'/f'{n}.jpg').is_file()]
print(json.dumps({'missing':missing,'empty':empty,'htmlLinks':len(links),'jpgCount':len(hashes),'uniqueJpg':len(set(hashes)),'zeroFiles':[str(p.relative_to(root)) for p in root.rglob('*') if p.is_file() and p.stat().st_size==0]},ensure_ascii=True))
