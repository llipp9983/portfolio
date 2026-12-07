# 사용한 외부 소스

| 이름 | 용도 | 라이선스 |
|---|---|---|
| [Pretendard](https://github.com/orioncactus/pretendard) | 본문·제목 서체 | SIL Open Font License 1.1 |
| MotionSites "Reelmark" | 히어로 곡면 카드 띠의 구성 참고 | 무료 공개 프롬프트, 코드와 문구는 새로 작성 |
| [React Bits](https://github.com/DavidHDev/react-bits) | 움직임 효과 참고 (아래 목록) | MIT + Commons Clause |

- 효과음은 Web Audio API로 직접 합성했습니다. 외부 음원 파일은 쓰지 않았습니다.
- 사진과 영상은 모두 본인 작업물로 채우는 자리입니다. 스톡 이미지는 쓰지 않았습니다.

## 본인 작업물

| 파일 | 출처 | 권리 |
|---|---|---|
| assets/insta/redu-*.jpg | 김순규 본인이 운영하는 인스타그램 @redoodle.studio 게시물 표지 (2026-11) | 본인 저작물 |
| assets/work/*.webp, assets/posters/*.webp | 김순규 본인 작업물 (이전 포트폴리오 사이트 sunkyukim-portfolio.choyatv.chatgpt.site 에서 옮김) | 본인 저작물 |
| assets/works/*.webp | 김순규 본인 작업물 55개 (이전 포트폴리오 사이트와 노트폴리오에서 옮김) | 본인 저작물 |

## 샘플 사진 (임시)
`assets/sample/` 의 사진은 Unsplash 무료 사진이며, 주소에 `?sample` 을 붙였을 때만 빈 영상 자리에 보입니다 (공개 화면에서는 영상이 없는 항목을 숨김). 본인 작업이 아니므로 실제 영상이 준비되면 지우세요.
- 브이로그: https://unsplash.com/photos/UqlWfdDiEIM
- 요리 레시피: https://images.unsplash.com/photo-1506368249639-73a05d6f6488 (Unsplash)
- AI 활용 니콘 영상: https://unsplash.com/photos/rUg_pbQCWcs
- 소개 예시 사진 (작업 화면): https://unsplash.com/photos/mQxttWjHFjA — 실제 사진으로 바꾸면 content.js 의 about.photo 를 고치고 sample 을 false 로

## 첫 화면 카드 띠 장면
`assets/reel/` 은 본인 유튜브 영상(브랜드 홍보영상, 기업 소개 영상)의 장면입니다.

## 효과 참고 (React Bits)
React Bits(https://github.com/DavidHDev/react-bits, MIT + Commons Clause)의 아래 효과를 참고해, React와 외부 라이브러리 없이 바닐라 JS와 CSS로 새로 작성했습니다. 원본 코드를 그대로 옮기지 않았고, 이 사이트 안에서만 씁니다.
- `js/effects.js`: BlurText, ScrollFloat, CountUp, ScrollReveal, ScrollVelocity, ScrollStack, AnimatedContent, LogoLoop, CircularText, ClickSpark
- `js/lens.js`: SpotlightCard, TiltedCard, GlareHover, Magnet, VariableProximity
- `css/site.css`: ShinyText, StarBorder

## 로고와 프로그램 아이콘
- `assets/brand/soonity-logo-light.png`: 본인 로고 (portfolio-test-kim-20261106.choyatv.chatgpt.site 에서 옮김). 어두운 구역에서는 CSS 로 흰색으로 바꿔 보여 줍니다.
- `assets/tools/` 의 Photoshop, Illustrator, InDesign, Premiere Pro, After Effects, PowerPoint, Word, 한컴오피스, 3ds Max, Unity, HTML5, CSS3 아이콘: 같은 사이트에서 옮김.
- ChatGPT, Claude, Excel 아이콘: Simple Icons(CC0)의 모양을 색 사각형 위에 얹어 새로 만듦.
- 카페24: 카페24 공식 사이트(cafe24.com)의 사이트 아이콘. 네이버 스마트스토어(스마트스토어센터 앱), 옥션, 지마켓, 11번가: 각 회사의 Google Play 공식 앱 아이콘. 작게 줄이고 모서리만 둥글게 다듬음.
- 각 상표는 해당 회사의 것이며, 다룰 수 있는 프로그램을 알아보기 쉽게 표시하는 데만 씁니다.
