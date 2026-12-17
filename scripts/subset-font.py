"""사이트에 쓰인 글자만 담은 작은 Pretendard 글꼴을 만든다 (약 130KB, 전체 동적 서브셋은 약 440KB).

언제: npm run stamp 가 "글꼴에 없는 글자" 를 알려 줄 때 (안 해도 깨지지는 않는다.
      없는 글자는 시스템 글꼴로 보인다).
필요: python -m pip install fonttools brotli
실행: python scripts/subset-font.py
결과: assets/fonts/pretendard-site.woff2, css/site.css 의 unicode-range 갱신
"""
import io
import os
import re
import tempfile
import urllib.request

from fontTools import subset

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_URL = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/variable/woff2/PretendardVariable.woff2'
OUT = os.path.join(ROOT, 'assets', 'fonts', 'pretendard-site.woff2')
CSS = os.path.join(ROOT, 'css', 'site.css')

# 1) 쓰인 글자 모으기
text = ''
for rel in ['index.html', 'works.html', 'project.html'] + ['js/' + f for f in os.listdir(os.path.join(ROOT, 'js')) if f.endswith('.js')]:
    text += io.open(os.path.join(ROOT, rel), encoding='utf-8').read()
chars = set(c for c in text if ord(c) >= 0x20)
chars.update(chr(c) for c in range(0x20, 0x7F))  # 영문, 숫자, 기호 전부
chars.update('·—–…‘’“”→←↗×©₩')
cps = sorted(ord(c) for c in chars)

# 2) 원본 글꼴 받아서 줄이기
src = os.path.join(tempfile.gettempdir(), 'PretendardVariable.woff2')
if not os.path.exists(src):
    urllib.request.urlretrieve(SRC_URL, src)
opts = subset.Options()
opts.flavor = 'woff2'
opts.layout_features = ['kern', 'liga', 'calt', 'tnum']
opts.hinting = False
opts.desubroutinize = True
font = subset.load_font(src, opts)
sub = subset.Subsetter(opts)
sub.populate(unicodes=cps)
sub.subset(font)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
subset.save_font(font, OUT, opts)

# 3) 실제로 글꼴에 들어간 글자만 unicode-range 로 적는다 (없는 글자는 CDN 글꼴로 넘어가게)
have = sorted(set(cps) & set(font.getBestCmap().keys()))
ranges, start, prev = [], None, None
for cp in have:
    if start is None:
        start = prev = cp
    elif cp == prev + 1:
        prev = cp
    else:
        ranges.append((start, prev)); start = prev = cp
ranges.append((start, prev))
ur = ', '.join('U+%X' % a if a == b else 'U+%X-%X' % (a, b) for a, b in ranges)

css = io.open(CSS, encoding='utf-8').read()
css = re.sub(r'(/\* font-range:start \*/).*?(/\* font-range:end \*/)', lambda m: m.group(1) + ' unicode-range: ' + ur + '; ' + m.group(2), css, flags=re.S)
io.open(CSS, 'w', encoding='utf-8', newline='\n').write(css)
print('글자', len(have), '개,', os.path.getsize(OUT) // 1024, 'KB')
