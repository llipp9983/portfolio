# 김순규 포트폴리오 사이트

채용 담당자에게 이력서와 함께 보내는 한 페이지 포트폴리오입니다.
**내용은 `js/content.js` 파일 하나만 고치면 바뀝니다.** 다른 파일은 건드리지 않아도 됩니다.

---

## 1. 내 컴퓨터에서 보기

- 가장 쉬운 방법: `index.html`을 더블클릭합니다.
- 실제 서버와 똑같이 보려면 이 폴더에서 아래 명령을 실행하고 http://localhost:3000 을 엽니다.
  ```
  npx serve .
  ```

## 2. 내용 바꾸기 (`js/content.js`)

메모장이나 VS Code로 `js/content.js`를 열고, 따옴표 `' '` 안의 글자만 바꿉니다.

| 바꾸고 싶은 것 | 고칠 칸 |
|---|---|
| 첫 화면 큰 문구 | `hero.headline` (`\n`은 줄바꿈) |
| 첫 화면 빨간 손글씨 메모 | `hero.noteLeft`, `hero.noteRight` |
| 강점 3가지, 성과 숫자 | `strengths` (숫자는 `metric.value`에 넣으면 나타남) |
| 영상 4개 | `videos` |
| 편집·웹디자인 | `design` |
| 소개글, 경력 | `about` |
| 다루는 프로그램 (그래프) | `tools`, `toolLevels` |
| 이메일, 이력서 | `contact` |

**빈칸(`''`)으로 두면 그 자리는 "작업물 준비 중" 디자인 타일로 표시됩니다.** 그래서 작업물이 없어도 사이트가 깨지지 않습니다.

## 3. 영상 넣기

영상 하나에 칸이 3개 있습니다.

| 칸 | 넣을 것 | 권장 규격 |
|---|---|---|
| `poster` | 대표 이미지 | jpg, 가로 1600px, 300KB 이하 |
| `preview` | 마우스를 올리면 나오는 짧은 클립 (선택) | mp4, 5~8초, 소리 없음, 1MB 안팎, 가로 960px |
| `full` | 클릭하면 재생되는 전체 영상 | 유튜브/비메오 주소 **추천**, 또는 mp4 경로 |

예시:
```js
{
  id: 'vlog',
  title: '브이로그',
  ...
  poster: 'assets/posters/vlog.jpg',
  preview: 'assets/videos/vlog-preview.mp4',
  full: 'https://youtu.be/영상ID'
}
```

### 전체 영상은 유튜브 '일부 공개'를 추천합니다
1. 유튜브 스튜디오에서 영상을 올리고, 공개 설정을 **일부 공개**로 둡니다(링크가 있는 사람만 볼 수 있음).
2. 공유 링크(`https://youtu.be/...`)를 복사해 `full` 칸에 붙여 넣습니다.

큰 mp4 파일을 사이트에 직접 넣으면 느려지고, GitHub에는 100MB가 넘는 파일을 올릴 수 없기 때문입니다.

### 미리보기 클립 만들기
프리미어에서 5~8초를 잘라 오디오를 끄고, H.264, 960px, 비트레이트 1.5Mbps 정도로 내보내면 1MB 안팎이 됩니다.

### 쇼릴
`hero.reel.full`에 쇼릴 주소를 넣으면 첫 화면에 **쇼릴 재생** 버튼이 생깁니다.

## 3-1. 대표 프로젝트 넣기 (`js/projects-data.js`)

메인의 '기획부터 완성까지'와 상세 페이지(`project.html?id=...`)는 이 파일 하나로 만들어집니다.
기획서의 순서(자료조사, 콘셉트, 스케치, 디자인 구현, 완성)를 `steps` 에 그대로 옮기면 됩니다.

- 그림은 `assets/projects/<작업 이름>/` 폴더에 넣습니다.
- 첫 작업은 메인에서 넓게, 나머지는 두 칸씩 나옵니다. 순서를 바꾸려면 목록 순서를 바꿉니다.
- 영상 작업은 `video` 에 유튜브 주소를 넣습니다. 카드에 '영상' 표시가 붙고 완성 단계에 영상이 들어갑니다.
- `compare` 에 스케치 그림을 넣으면 완성 단계에서 스케치와 완성본을 겹쳐 볼 수 있습니다.
- 칸마다 넣는 내용은 파일 맨 위 설명에 있습니다.

## 4. 이미지 넣기
- 편집·웹디자인: `assets/work/` 폴더에 넣고 `design` 항목의 `image`에 경로를 적습니다. 웹사이트라면 `link`에 주소를 넣으면 클릭했을 때 열립니다.
  - 편집디자인(`type: 'Editorial'`)은 세로 3:4, 웹디자인(`type: 'Web'`)은 가로 16:10 비율로 보입니다.
- 운영 채널(인스타그램): `assets/insta/` 폴더에 게시물 표지 이미지(세로 4:5)를 넣고 `channel.images` 칸에 경로를 적습니다. 비워 두면 계정 소개와 시리즈 목록만 보입니다. 새 시리즈가 생기면 `channel.series`에 한 줄 추가하세요.
- 이력서: 지금은 쓰지 않습니다. 넣으려면 `assets/resume.pdf` 로 넣고 `js/content.js` 의 `contact.resume` 에 그 경로를 적습니다 (상단 메뉴 버튼은 index.html 에 다시 넣어야 합니다).

## 5. 인터넷에 올리기 (Netlify, 무료)
1. https://app.netlify.com/drop 에 들어갑니다.
2. 이 폴더 전체를 브라우저 창으로 끌어다 놓습니다.
3. 주소가 생기면 이력서에 그 주소를 넣습니다. (Netlify 사이트 설정에서 주소 이름을 바꿀 수 있습니다.)

내용을 고친 뒤에는 같은 사이트의 **Deploys** 탭에 폴더를 다시 끌어다 놓으면 업데이트됩니다.

## 6. 파일 구조
```
index.html         페이지 뼈대 (works.html: 작업 전체 페이지, project.html: 프로젝트 상세)
css/site.css       디자인 (두 페이지 공용)
js/content.js      ← 내용 (여기만 고치면 됨)
js/works-data.js   작업 전체 목록
js/projects-data.js 대표 프로젝트 (기획 과정 포함)
js/projects.js     메인의 대표 프로젝트 목록
js/project.js      프로젝트 상세 페이지
js/engine.js       공용 애니메이션 루프 (보일 때만 움직임)
js/arc.js          첫 화면 3D 카드 띠
js/effects.js      스크롤 등장 효과
js/lens.js         마우스 효과 (스포트라이트, 기울기, 끌림)
js/render.js       내용을 화면에 그림
js/lightbox.js     영상 재생 창
assets/fonts/      사이트에 쓰인 글자만 담은 Pretendard 글꼴
scripts/stamp.cjs  배포 전 실행: 버전 번호, 첫 화면 글자 미리 넣기, 글꼴에 없는 글자 알림
scripts/subset-font.py  글꼴 다시 만들기 (stamp 가 '글꼴에 없는 글자' 를 알려 줄 때)
assets/            영상·이미지·이력서
tests/             기본 로직 테스트 (npm test)
```

## 인터넷 주소 (GitHub Pages)

- 사이트 주소: https://llipp9983.github.io/portfolio/
- 내용을 고친 뒤 다시 올리기 (이 폴더에서 PowerShell로 실행):

```powershell
npm run stamp; git add -A; git commit -m "내용 수정"; git push
```

올리고 1~2분 뒤 주소에 반영됩니다.
