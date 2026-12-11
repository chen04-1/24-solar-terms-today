from pathlib import Path
from bs4 import BeautifulSoup
import subprocess, tempfile, re
p=Path(__file__).parent
chrome=r'C:\Program Files\Google\Chrome\Application\chrome.exe'
for f in p.glob('*.html'):
    soup=BeautifulSoup(f.read_text(encoding='utf-8'),'html.parser')
    print(f.name, 'charset=', bool(soup.select_one('meta[charset="UTF-8"]')))
    for el in soup.select('[src], link[href], a[href]'):
        v=el.get('src') or el.get('href')
        if v and not v.startswith(('http:','https:','#','mailto:')):
            path=v.split('?')[0].split('#')[0]
            if path and not (p/path).exists(): print(' missing:',v)
    with tempfile.TemporaryDirectory() as profile:
        result=subprocess.run([chrome,'--headless=new','--disable-gpu','--no-sandbox','--user-data-dir='+profile,'--dump-dom',f.as_uri()],capture_output=True,timeout=30)
        dom=result.stdout.decode('utf-8',errors='replace')
        print(' browser:',result.returncode,'chinese:',bool(re.search('[\u4e00-\u9fff]',dom)),'replacement:', '\ufffd' in dom)
        if f.name=='index.html': print(' home term links:',dom.count('calendar.html?term='))
        if f.name=='calendar.html': print(' calendar buttons:',dom.count('<button>'))
        if f.name=='seasons.html': print(' season buttons:',dom.count('<button>'))
