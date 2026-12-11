from pathlib import Path

root=Path(__file__).parent/'images'/'icons'/'24-solar-terms'
root.mkdir(parents=True,exist_ok=True)
# Each icon is drawn separately on a common 64-unit canvas.
icons={
'lichun':'<path d="M32 53V31M32 39C14 39 15 24 15 24c12 0 17 6 17 15ZM32 34c0-11 8-17 18-17 0 11-7 17-18 17Z"/><path d="M17 53h30"/>',
'yushui':'<path d="M25 10c-2 5-9 11-9 17a9 9 0 0 0 18 0c0-6-7-12-9-17Z"/><path d="M44 52V34m0 9c-9 0-13-5-13-11 8 0 13 4 13 11Zm0-3c0-8 5-12 12-12 0 7-4 12-12 12Z"/>',
'jingzhe':'<path d="M29 8 19 27h10l-4 13 17-22H31l4-10Z"/><ellipse cx="46" cy="47" rx="8" ry="6"/><path d="M46 41v12m-8-10-5-3m5 8-5 3m21-8 5-3m-5 8 5 3m-11-10 3-5m-7 5-3-5"/>',
'chunfen':'<circle cx="31" cy="24" r="9"/><path d="M31 9V5m0 38v-4M16 24h-4m38 0h-4M20 13l-3-3m28 28-3-3m0-22 3-3M20 35l-3 3"/><path d="M32 56V43m0 9c-7 0-10-3-11-8 7-1 11 2 11 8Zm0-2c0-6 4-9 10-9 0 6-3 9-10 9Z"/>',
'qingming':'<path d="M11 12c16 0 29 8 29 23M19 17c-1 12-4 17-9 21M27 22c-1 12-3 19-8 24M35 29c0 8-1 13-5 19"/><path d="M43 18c5-5 8-5 12-3l-4 3 5 5c-6 0-8-1-11-4l-5 3Z"/>',
'guyu':'<path d="M19 8c-2 5-8 10-8 15a8 8 0 0 0 16 0c0-5-6-10-8-15Z"/><path d="M38 55c3-16 7-28 15-39M43 38l-9-8m11 3-8-8m11 2-7-8m8 15 8-5m-11 13 9-4"/>',
'lixia':'<path d="M32 53V35M31 37C16 39 9 32 9 23c9-8 21-4 23 5 3-9 14-13 23-5 0 9-8 16-23 14Z"/><path d="M32 31 18 24m14 7 15-7"/>',
'xiaoman':'<path d="M32 56V17m0 19c-11 0-15-5-15-11 9 0 14 4 15 11Zm0-8c0-7 5-11 14-11 0 7-5 11-14 11Zm0 17c-10 0-14-4-14-10 8 0 13 4 14 10Zm0-8c0-6 5-10 13-10 0 7-4 10-13 10Z"/>',
'mangzhong':'<path d="M31 56c0-18 4-29 12-42M37 37 25 25m14 8-9-13m13 6-4-15m-2 32 13-9m-9-5 12-10m-8 22 12-6"/><path d="m21 20 4 5m0-13 5 8m8-14 1 5m18 3-4 5m9 11-5 5"/>',
'xiazhi':'<circle cx="32" cy="30" r="13"/><path d="M32 5v7m0 36v7M7 30h7m36 0h7M14 12l5 5m26 26 5 5m0-36-5 5M19 43l-5 5"/>',
'xiaoshu':'<path d="M14 27c6-13 30-13 36 0L32 51 14 27Z"/><path d="M32 51 23 23m9 28V21m0 30 9-28M11 53h42"/>',
'dashu':'<circle cx="32" cy="23" r="10"/><path d="M32 5V1m0 44v-6M14 23h-5m46 0h-5M19 10l-4-4m34 34-4-4M45 10l4-4M19 36l-4 4M13 51c4-5 7 5 11 0s7 5 11 0 7 5 11 0 7 5 10 0"/>',
'liqiu':'<path d="M49 12C28 9 14 21 16 41c4 9 14 11 22 5C48 38 49 24 49 12Z"/><path d="M19 48c7-13 15-22 25-29M29 35l-9-3m16-6-1-9m-9 24 11 1"/>',
'chushu':'<path d="M7 23h31c10 0 9-11 2-11-4 0-6 3-6 6M7 33h44c9 0 8 12 1 12-4 0-6-3-6-6M7 43h23c8 0 8 10 2 10"/>',
'bailu':'<path d="M14 48C12 31 25 18 48 18c1 19-12 32-30 30Z"/><path d="M15 50c9-10 19-17 30-24"/><path d="M41 7c-1 3-5 6-5 10a5 5 0 0 0 10 0c0-4-4-7-5-10Z"/>',
'qiufen':'<path d="M40 10a19 19 0 1 0 10 35A18 18 0 0 1 40 10Z"/><path d="M17 47c7-11 16-15 26-13-2 12-11 18-23 17Zm4 3 18-12"/>',
'hanlu':'<path d="M32 8c-3 7-13 16-13 25a13 13 0 1 0 26 0c0-9-10-18-13-25Z"/><path d="M25 36c1 4 3 6 7 7M12 53h40"/>',
'shuangjiang':'<path d="m32 11 5 10 9-3-3 10 10 6-11 4 2 10-9-5-3 11-4-11-10 5 3-10-10-4 10-6-3-10 9 3Z"/><path d="M32 52V27m0 8-8-7m8 11 8-9"/><path d="M12 13h8m-4-4v8m31-8v8m-4-4h8"/>',
'lidong':'<path d="M31 55V12m0 21L17 20m14 18 16-17M22 24l-3-9m-2 5-8-1m28 9 2-10m8 3 7-3M13 55h38"/>',
'xiaoxue':'<path d="M32 12v40M15 22l34 20M15 42l34-20M32 12l-4 5m4-5 4 5m-4 35-4-5m4 5 4-5"/><circle cx="13" cy="10" r="2"/><circle cx="52" cy="14" r="1.5"/><circle cx="51" cy="53" r="2"/>',
'daxue':'<path d="M32 7v50M10 19l44 26M10 45l44-26M32 7l-5 7m5-7 5 7m-5 43-5-7m5 7 5-7M10 19l8 1m-8-1 4 7m40 19-8-1m8 1-4-7M10 45l4-7m-4 7 8-1m36-25-8 1m8-1-4 7"/><circle cx="32" cy="32" r="5"/>',
'dongzhi':'<circle cx="32" cy="31" r="11"/><path d="M32 6v6m0 38v6M7 31h6m38 0h6M14 13l4 4m28 28 4 4m0-36-4 4M18 45l-4 4"/><path d="M41 23a10 10 0 0 0-9 19 11 11 0 0 1 9-19Z"/>',
'xiaohan':'<path d="M32 8v48M11 20l42 24M11 44l42-24M32 8l-5 7m5-7 5 7M32 56l-5-7m5 7 5-7M11 20l8 1m-8-1 3 7m39 17-8-1m8 1-3-7"/><path d="m25 28 7-5 7 5v8l-7 5-7-5Z"/>',
'dahan':'<path d="M12 13h9l-4 20-5-20Zm15 0h11l-5 29-6-29Zm17 0h9l-4 17-5-17Z"/><path d="M8 47h35c9 0 8-10 2-10-3 0-5 2-5 5M11 55h40"/>'
}
for name,body in icons.items():
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#587c6a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><title>{name}</title>{body}</svg>'
    (root/f'{name}.svg').write_text(svg,encoding='utf-8')
print(f'{len(icons)} original SVG icons generated in {root}')
