from pathlib import Path
p=Path(__file__).parent
f=p/'calendar.html';s=f.read_text(encoding='utf-8');s=s.replace('<p class="lead">以太阳为笔，写下一年流转的二十四个瞬间。</p>','<p class="lead">一岁有二十四节，四时有万物生。</p><div id="seasonFilters" class="season-filters" aria-label="按季节筛选"></div><div id="termGallery"></div><h2>节气轮盘</h2>');s=s.replace('</body>','<script src="js/gallery.js"></script></body>');f.write_text(s,encoding='utf-8')
f=p/'seasons.html';s=f.read_text(encoding='utf-8').replace('</body>','<script src="js/gallery.js"></script></body>');f.write_text(s,encoding='utf-8')
