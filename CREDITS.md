# 사용한 외부 소스

| 이름 | 용도 | 라이선스 |
|---|---|---|
| [GSAP 3.13](https://gsap.com) + ScrollTrigger | 등장·스크롤 모션 | GSAP Standard License (상업적 사용 무료) |
| [Lenis 1.3](https://github.com/darkroomengineering/lenis) | 부드러운 스크롤 | MIT |
| [Pretendard](https://github.com/orioncactus/pretendard) | 본문·제목 서체 | SIL Open Font License 1.1 |
| [Nanum Pen Script](https://fonts.google.com/specimen/Nanum+Pen+Script) | 빨간 펜 손글씨 메모 | SIL Open Font License 1.1 |
| MotionSites "Reelmark" | 히어로 곡면 카드 띠의 구성 참고 | 무료 공개 프롬프트, 코드와 문구는 새로 작성 |

- 효과음은 Web Audio API로 직접 합성했습니다. 외부 음원 파일은 쓰지 않았습니다.
- 손그림 화살표, 동그라미, 밑줄은 직접 그린 SVG입니다.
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

## 쇼릴 배너 장면
`assets/reel/` 은 본인 유튜브 영상(브랜드 홍보영상, 기업 소개 영상)의 장면입니다.

## 효과 참고
`js/fx.js` 의 Count Up, Scroll Velocity, Scroll Reveal, Magnet, Spotlight Card 는 React Bits(https://reactbits.dev)의 같은 이름 컴포넌트 동작을 참고해 이 사이트용으로 새로 작성했습니다. 연락 구역의 등고선 배경(Topography)과 소개 사진의 망점 효과(Halftone)는 React Bits Tools 의 Background Studio · Texture Lab 을 참고해 WebGL 없이 2D 캔버스로 새로 작성했습니다.
