/* 배포 전에 실행: index.html·works.html 의 css/js 주소에 새 버전 번호를 붙여
   방문자 브라우저가 예전 파일(최대 10분 캐시)을 쓰지 않고 바로 새 파일을 받게 한다. */
const fs = require('fs');
const path = require('path');
const v = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
for (const f of ['index.html', 'works.html']) {
  const p = path.join(__dirname, '..', f);
  const s = fs.readFileSync(p, 'utf8')
    .replace(/((?:href|src)="(?:css|js)\/[^"?]+\.(?:css|js))(?:\?v=\d+)?"/g, '$1?v=' + v + '"');
  fs.writeFileSync(p, s);
}
console.log('version', v);
