/* ================================================================
   사이트 내용 — 이 파일 하나만 고치면 됩니다.

   · 따옴표 '' 안의 글자만 바꾸세요. 쉼표와 괄호는 지우지 마세요.
   · 칸을 '' (빈칸)으로 두면 그 자리는 "준비 중" 디자인 타일로 자동 표시됩니다.
   · 영상 칸 설명
       poster  : 대표 이미지   예) 'assets/posters/vlog.jpg'
       preview : 짧은 미리보기 (5~8초, 소리 없는 mp4, 1MB 안팎)   예) 'assets/videos/vlog-preview.mp4'
       full    : 전체 영상. mp4 경로 또는 유튜브/비메오 주소
                 예) 'https://youtu.be/영상ID'   예) 'assets/videos/vlog.mp4'
   · 자세한 방법은 README.md 를 보세요.
   ================================================================ */

window.CONTENT = {
  profile: {
    name: '김순규',
    nameEn: 'Kim Soongyu',
    title: 'AI 영상 디자인 마케터',
    titleEn: 'AI Video Design Marketer',
    brand: 'redoodle.studio'
  },

  hero: {
    // \n 은 줄바꿈입니다
    headline: 'AI로 기획하고,\n영상으로 팔리게 만듭니다',
    sub: '기획, 촬영, 편집, 모션그래픽, 웹까지 한 사람이 끝까지 책임집니다. AI는 시간을 줄이는 데 쓰고, 판단은 직접 합니다.',
    // 손글씨 메모 (빨간 펜)
    noteLeft: 'AI는 도구,\n판단은 사람',
    noteRight: '전부 직접\n기획·촬영·편집',
    // 쇼릴(대표 영상) — 있으면 '쇼릴 보기' 버튼이 생깁니다
    reel: { poster: '', preview: '', full: '' }
  },

  strengths: [
    {
      title: 'AI를 쓰는 영상 마케팅',
      desc: '아이디어 발상, 스크립트, 이미지·영상 생성에 AI를 붙여 한 편을 만드는 시간을 줄입니다. 남는 시간은 메시지와 완성도에 씁니다.',
      metric: { value: '', label: '' } // 예) value: '3배', label: '제작 속도'
    },
    {
      title: '팔리는 장면을 찍고 자르는 영상·모션',
      desc: '브이로그, 제품 광고, 레시피 모션그래픽까지. 첫 3초에 멈추게 하고 끝까지 보게 만드는 편집을 합니다.',
      metric: { value: '', label: '' }
    },
    {
      title: '웹과 편집디자인까지',
      desc: '영상이 올라갈 랜딩 페이지와 인쇄물까지 같은 톤으로 이어서 만듭니다. 팀 안에서 외주 없이 캠페인 하나를 끝까지 낼 수 있습니다.',
      metric: { value: '', label: '' }
    }
  ],

  videos: [
    {
      id: 'vlog',
      title: '브이로그',
      category: 'Vlog',
      year: '2026',
      role: ['기획', '촬영', '편집', '색보정'],
      tools: ['Premiere Pro', 'DaVinci Resolve'],
      intent: '일상의 리듬을 컷 길이로 설계했습니다.',
      poster: '',
      preview: '',
      full: ''
    },
    {
      id: 'product',
      title: '제품 광고',
      category: 'Commercial',
      year: '2026',
      role: ['기획', '촬영', '편집', '모션'],
      tools: ['Premiere Pro', 'After Effects'],
      intent: '제품이 손에 들리는 순간을 가장 먼저 보여줍니다.',
      poster: '',
      preview: '',
      full: ''
    },
    {
      id: 'recipe',
      title: '요리 레시피 모션그래픽',
      category: 'Motion Graphics',
      year: '2026',
      role: ['기획', '일러스트', '모션'],
      tools: ['After Effects', 'Illustrator'],
      intent: '따라 하기 쉬운 순서를 움직임으로 정리했습니다.',
      poster: '',
      preview: '',
      full: ''
    },
    {
      id: 'nikon-ai',
      title: 'AI 활용 니콘 영상',
      category: 'AI Film',
      year: '2026',
      role: ['기획', 'AI 생성', '편집', '사운드'],
      tools: ['Midjourney', 'Runway', 'Premiere Pro'],
      intent: '카메라가 담는 순간을 AI 이미지와 실제 촬영으로 엮었습니다.',
      poster: '',
      preview: '',
      full: ''
    }
  ],

  // AI 작업 흐름 — 4단계
  workflow: [
    { title: '기획', ai: ['ChatGPT', 'Claude'], human: '타깃과 한 줄 메시지는 직접 정합니다.' },
    { title: '생성', ai: ['Midjourney', 'Runway', 'ElevenLabs'], human: '수십 개 시안 중 브랜드에 맞는 것만 고릅니다.' },
    { title: '편집', ai: ['Premiere Pro 생성형 확장', 'CapCut 자동 자막'], human: '컷의 길이와 리듬은 손으로 맞춥니다.' },
    { title: '배포', ai: ['플랫폼별 리사이즈', '카피 변형 테스트'], human: '반응을 보고 다음 편을 고칩니다.' }
  ],

  // 편집·웹디자인 — 항목을 복사해서 늘릴 수 있습니다
  // type: 'Editorial' 또는 'Web'
  design: [
    { title: '편집디자인 01', type: 'Editorial', image: '', link: '' },
    { title: '웹디자인 01', type: 'Web', image: '', link: '' },
    { title: '편집디자인 02', type: 'Editorial', image: '', link: '' },
    { title: '웹디자인 02', type: 'Web', image: '', link: '' },
    { title: '편집디자인 03', type: 'Editorial', image: '', link: '' },
    { title: '웹디자인 03', type: 'Web', image: '', link: '' }
  ],

  about: {
    intro: '영상과 디자인을 각각 다른 사람이 맡으면 톤이 흩어집니다. 저는 기획부터 마지막 업로드까지 한 흐름으로 만들 수 있어서, 마케팅 팀에서 한 사람 몫 이상을 합니다. AI는 더 빨리, 더 많이 시도하는 데 씁니다.',
    // 경력 — period(기간)와 text(내용)를 채워주세요
    timeline: [
      { period: '', text: '' },
      { period: '', text: '' },
      { period: '', text: '' }
    ]
  },

  tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Midjourney', 'Runway', 'ChatGPT'],

  // 직접 운영하는 인스타그램 브랜드 계정
  channel: {
    name: '레두들 REDOODLE',
    handle: '@redoodle.studio',
    url: 'https://www.instagram.com/redoodle.studio/',
    summary: '레서판다 캐릭터 ‘레두’와 함께 게임, 디자인, AI, 일상 이야기를 카드뉴스로 올리는 계정입니다. 캐릭터 설정부터 시리즈 기획, 디자인, 업로드까지 직접 운영합니다. 2026년 11월에 시작했습니다.',
    // 연재 중인 시리즈 — 새 시리즈가 생기면 한 줄 복사해서 추가
    series: [
      { name: 'REDU LIFE', desc: '창작자의 작업실과 하루' },
      { name: 'REDU AI', desc: '창작자가 알아두면 좋은 AI 도구' },
      { name: 'REDU DESIGN', desc: '디자이너가 저장해 둘 무료 사이트' },
      { name: 'REDU PLAY', desc: '쉬어 갈 때 좋은 힐링 인디게임' }
    ],
    skills: ['캐릭터 브랜딩', '시리즈 콘텐츠 기획', '카드뉴스 디자인', '채널 운영'],
    // 게시물 표지 — image: assets/insta/ 안의 이미지(세로 4:5 권장), link: 그 게시물 주소
    // 최대 6개까지 보입니다. 모두 지우면 이미지 없이 계정 소개만 보입니다
    images: [
      { image: 'assets/insta/redu-01-life.jpg', link: 'https://www.instagram.com/p/DgWeEbGIH0s/', alt: 'REDU LIFE #001 레두의 작업실 그리고 창작자의 하루' },
      { image: 'assets/insta/redu-02-ai.jpg', link: 'https://www.instagram.com/p/DgOoahDk3SS/', alt: 'REDU AI #001 창작자라면 알아두면 좋은 AI 도구 5선' },
      { image: 'assets/insta/redu-03-design.jpg', link: 'https://www.instagram.com/p/DgOmAESE669/', alt: 'REDU DESIGN #001 디자이너라면 저장해 둘 만한 무료 사이트 5선' },
      { image: 'assets/insta/redu-04-play.jpg', link: 'https://www.instagram.com/p/DgMfvfwoEfc/', alt: 'REDU PLAY #001 잠시 쉬어가고 싶을 때, 힐링 인디게임 3선' },
      { image: 'assets/insta/redu-05-hello.jpg', link: 'https://www.instagram.com/p/DgMdaRMoBbz/', alt: '레두와 함께, 새로운 이야기를! 게임·디자인·AI·일상 소개' },
      { image: 'assets/insta/redu-06-start.jpg', link: 'https://www.instagram.com/p/DgMbj0qoFbD/', alt: '레두와 함께 새로운 이야기를 시작합니다' }
    ]
  },

  contact: {
    // 맨 아래 연락 영역 안내 문장
    lede: '영상 마케팅, 영상·콘텐츠 디자인 포지션에 지원합니다. 경력과 자세한 내용은 이력서 PDF에 정리했습니다.',
    email: '',                       // 예) 'hello@example.com'
    resume: 'assets/resume.pdf',     // 이력서 PDF 경로
    instagram: 'https://www.instagram.com/redoodle.studio/',
    instagramHandle: '@redoodle.studio'
  }
};
