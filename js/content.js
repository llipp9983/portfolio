/* ================================================================
   사이트 내용 — 이 파일 하나만 고치면 됩니다.

   · 따옴표 '' 안의 글자만 바꾸세요. 쉼표와 괄호는 지우지 마세요.
   · 칸을 '' (빈칸)으로 두면 그 자리는 "준비 중" 디자인 타일로 자동 표시됩니다.
   · 영상 칸 설명
       poster  : 대표 이미지(정사각형)   예) 'assets/posters/vlog.jpg'
       card    : 첫 화면 곡면 카드용 세로 이미지(720×1200). 없으면 poster 를 씁니다
       preview : 짧은 미리보기 (5~8초, 소리 없는 mp4, 1MB 안팎)   예) 'assets/videos/vlog-preview.mp4'
       full    : 전체 영상. mp4 경로 또는 유튜브/비메오 주소
                 예) 'https://youtu.be/영상ID'   예) 'assets/videos/vlog.mp4'
   · 자세한 방법은 README.md 를 보세요.
   ================================================================ */

window.CONTENT = {
  profile: {
    name: '김순규',
    nameEn: 'Kim Soon Gyu',
    title: 'AI 영상 디자인 마케터',
    titleEn: 'AI Video Design Marketer',
    brand: 'redoodle.studio'
  },

  hero: {
    // \n 은 줄바꿈입니다
    headline: 'AI로 기획하고,\n영상과 디자인으로 팔리게 만듭니다',
    sub: '기획, 촬영, 편집, 모션그래픽, 웹까지 한 사람이 끝까지 책임집니다. AI는 시간을 줄이는 데 쓰고, 판단은 직접 합니다.',
    // 첫 화면 카드 띠 위의 짧은 메모
    noteLeft: 'AI는 도구,\n판단은 사람',
    // 쇼릴(대표 영상) — 있으면 '쇼릴 보기' 버튼이 생깁니다
    reel: { poster: '', preview: '', full: 'https://youtu.be/34f73_kPLus' }
  },

  strengths: [
    {
      title: 'AI를 쓰는 영상 마케터',
      desc: '기획, 카피, 이미지, 판매 데이터 정리에 AI를 붙여 속도를 냅니다. 카페24 자사몰을 개선하고 전후 4개월을 비교했더니 월평균 매출은 12.59%, 주문 전환율은 13.45%에서 14.50%로 올랐습니다.',
      metric: { value: '+12.59%', label: '카페24 월평균 매출 (개선 전후 4개월 비교)' }
    },
    {
      title: '제품을 빨리 이해시키는 영상',
      desc: '70초 브랜드 홍보영상, 기업 소개 영상, 30초 세로형 제품소개 영상까지. 짧은 시간 안에 제품의 쓰임과 장점이 보이도록 기획하고 편집합니다.',
      metric: { value: '', label: '' }
    },
    {
      title: '웹, 상세페이지, 편집디자인까지',
      desc: '홈페이지와 랜딩페이지, 상세페이지, 배너, 카탈로그와 리플렛을 같은 톤으로 만들고 쇼핑몰에 직접 올려 운영합니다.',
      metric: { value: '55개', label: '2019–2026 프로젝트' }
    }
  ],

  videos: [
    {
      id: 'bexco-vlog',
      title: '부산국제주류&와인박람회 브이로그',
      category: 'Vlog',
      year: '2026',
      role: ['기획', '촬영', '편집'],
      tools: ['Premiere Pro', 'Galaxy S21'],
      intent: '박람회를 걷는 하루를 2분 15초, 92컷의 하이라이트로 엮었습니다. 부스와 진열, 사람, 먹거리를 음악 비트에 맞춰 편집했고, 기획, 촬영, 편집을 모두 직접 했습니다.',
      poster: 'assets/posters/bexco-frame.webp',
      card: 'assets/posters/bexco-card.webp',
      preview: '',
      full: 'https://youtu.be/6QkhIPVqNLU'
    },
    {
      id: 'songdo-vlog',
      title: '어느 날, 송도',
      category: 'Cinematic Vlog',
      year: '2026',
      role: ['기획', '촬영', '편집'],
      tools: ['Premiere Pro', 'Lumetri Color'],
      intent: '송도 바닷가를 거닐며 마주한 거리, 상점, 바다의 순간을 내레이션 없이 빛과 음악으로 기록한 약 2분의 시네마틱 브이로그입니다. 기획, 촬영, 편집을 모두 직접 했습니다.',
      poster: 'assets/posters/songdo-frame.webp',
      card: 'assets/posters/songdo-card.webp',
      preview: '',
      full: 'https://youtu.be/yADUw7Exmyk'
    },
    {
      id: 'sony-a7c2',
      title: 'Sony α7C II 콘셉트 광고',
      category: 'AI Spec Ad',
      year: '2026',
      ai: true,
      role: ['기획', '조사', 'AI 영상 생성', '컷 편집'],
      tools: ['AI 영상 생성 도구'],
      intent: '골목을 함께 걷던 친구가 돌아보며 웃는 순간을 사진으로 남기는 51초 광고입니다. 기획과 조사는 직접 했고, 영상은 전체를 AI로 생성한 뒤 일부 컷 편집과 로고 추가를 직접 했습니다.',
      poster: 'assets/posters/sony-a7c2-frame.webp',
      card: 'assets/posters/sony-a7c2-card.webp',
      preview: '',
      full: 'https://youtu.be/o9B6yl5pgTo'
    },
    {
      id: 'brand-film',
      aiFootage: true,
      title: '모던위생복 브랜드 홍보영상',
      category: 'Brand Film',
      year: '2026',
      role: ['기획', '제작', '편집', '모션그래픽'],
      tools: ['Premiere Pro', 'After Effects'],
      intent: '“위생의 기준을 만드는 기업”이라는 한 줄 메시지로 위생복부터 소모품까지 70초 안에 소개하고, 마지막에 맞춤 제작과 공식 쇼핑몰로 연결했습니다. AI는 자료 영상을 생성하는 데에만 썼고, 기획·편집·제작은 모두 직접 했습니다.',
      poster: 'assets/posters/brand-film-frame.webp',
      card: 'assets/posters/brand-film-card.webp',
      preview: '',
      full: 'https://youtu.be/34f73_kPLus'
    },
    {
      id: 'md1001s',
      title: 'MD-1001S 제품소개 숏폼',
      category: 'Product Ad',
      year: '2026',
      role: ['기획', '제작', '편집', '모션그래픽'],
      tools: ['Premiere Pro', 'After Effects'],
      intent: '공용 위생복 상의의 특징과 착용 모습을 약 30초 세로 영상으로 압축했습니다. 직접 촬영한 사진으로 만든 영상입니다. 기획·편집·제작도 모두 직접 했습니다.',
      poster: 'assets/posters/md1001s-frame.webp',
      card: 'assets/posters/md1001s-card.webp',
      preview: '',
      full: 'https://youtu.be/UoqZJAncHMI'
    },
    {
      id: 'company-film',
      aiFootage: true,
      title: '모던위생복 기업 소개 영상',
      category: 'Company Film',
      year: '2026',
      role: ['기획', '제작', '편집'],
      tools: ['Premiere Pro', 'After Effects'],
      intent: '회사가 다루는 제품과 서비스를 한눈에 이해할 수 있도록 구성했습니다. AI는 자료 영상을 생성하는 데에만 썼고, 기획·편집·제작은 모두 직접 했습니다.',
      poster: 'assets/posters/company-film-frame.webp',
      card: 'assets/posters/company-film-card.webp',
      preview: '',
      full: 'https://youtu.be/5UvYBxLVJy8'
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
      full: '',
      // 영상이 없으면 공개 화면에서 숨김. 주소에 ?sample 을 붙이면 이 임시 사진(Unsplash)으로 미리보기
      sample: { poster: 'assets/sample/recipe.webp', card: 'assets/sample/recipe-card.webp' }
    },
    {
      id: 'nikon-ai',
      title: 'AI 활용 니콘 영상',
      category: 'AI Film',
      year: '2026',
      role: ['기획', 'AI 생성', '편집'],
      tools: ['Premiere Pro'],
      intent: '카메라가 담는 순간을 AI 이미지와 실제 촬영으로 엮었습니다.',
      poster: '',
      preview: '',
      full: '',
      // 영상이 없으면 공개 화면에서 숨김. 주소에 ?sample 을 붙이면 이 임시 사진(Unsplash)으로 미리보기
      sample: { poster: 'assets/sample/nikon-ai.webp', card: 'assets/sample/nikon-ai-card.webp' }
    }
  ],

  // 첫 화면 타임라인의 V1 트랙 — 작업 단계 이름. 재생 막대가 지나가면 모니터 아래에 표시된다
  ticker: ['기획', '촬영', '편집', '모션그래픽', '상세페이지', '웹디자인', '브랜드 계정 운영'],

  // 첫 화면 모니터와 V2 트랙 — 직접 만든 영상의 장면(16:9). 모니터의 '쇼릴 재생'은 hero.reel.full 영상을 연다
  reelBanner: {
    title: '영상 작업 장면 모음',
    // 첫 화면 카드 띠에 넣는 쇼릴 장면: 세로 카드 모양으로 사람이 보이게 잘라 둔 그림과 장면 이름 (영상 속 자막은 빼고 잘랐다)
    frames: [
      { src: 'assets/reel/card-1.webp', title: '위생모자' },
      { src: 'assets/reel/card-2.webp', title: '위생 작업복' },
      { src: 'assets/reel/card-3.webp', title: '조리복' }
    ]
  },

  // 성과 사례 — 작업 36(이커머스 채널 개선 성과 프로젝트)의 실제 수치만 사용
  caseStudy: {
    title: '디자인을 매출로\n연결한 이커머스 개선',
    lede: '모던위생복의 카페24 자사몰과 쿠팡 판매 채널에서 상품 정보, 상세페이지, 배너, 운영 구조를 함께 고쳤습니다. 보기 좋은 화면보다 구매로 이어지는 화면을 목표로 했습니다.',
    metrics: [
      { value: '+12.59%', label: '카페24 월평균 매출' },
      { value: '14.50%', label: '카페24 주문 전환율 (13.45%에서 +1.05%p)' },
      { value: '+17.22%', label: '쿠팡 판매량 (3,825개)' },
      { value: '+10.84%', label: '쿠팡 방문자 (22.3만 명)' }
    ],
    steps: [
      { title: '상품 체계 정비', desc: '상품명·가격·옵션·사이즈 정보를 정리했습니다.' },
      { title: '콘텐츠·구매 정보 개선', desc: '상세페이지, 배너, 구매 안내를 다시 만들었습니다.' },
      { title: '채널 운영 문제 해결', desc: '쿠팡 로켓그로스 재고와 브랜드 연결을 관리했습니다.' },
      { title: '데이터 분석', desc: '방문·주문·전환율·매출을 함께 비교해 다음 개선점을 정했습니다.' }
    ],
    insight: '주문당 매출은 +0.24%로 거의 그대로였습니다. 매출이 오른 건 가격 인상이 아니라 방문 증가와 구매 전환 개선 덕분이었습니다.',
    images: [
      { src: 'assets/works/w36-4.webp', alt: '카페24 자사몰 전환 효율 개선, 개선 전후 지표 비교 차트' },
      { src: 'assets/works/w36-5.webp', alt: '쿠팡 판매 채널 성장, 판매 지표 증가율 차트' }
    ],
    link: { label: '프로젝트 자세히 보기', url: 'works.html#w36' },
    note: '카페24는 개선 전후 각 4개월, 쿠팡은 최근 180일 기준입니다.'
  },

  // 편집·웹디자인 — 항목을 복사해서 늘릴 수 있습니다
  // type: 'Editorial' 또는 'Web'
  design: [
    { title: '리얼스윔 아카데미 홈페이지', type: 'Web', image: 'assets/work/realswim-web.webp', link: 'works.html#w32' },
    { title: '모던위생복 제품 카탈로그 (34쪽)', type: 'Editorial', image: 'assets/work/catalog.webp', link: 'works.html#w39' },
    { title: 'NODEN 웹사이트', ai: true, type: 'Web', image: 'assets/work/noden-web.webp', link: 'works.html#w44' },
    { title: 'PRO PROW 안전화 4단 리플렛', type: 'Editorial', image: 'assets/work/proprow-leaflet.webp', link: 'works.html#w10' },
    { title: '모던에이치씨 기업 홈페이지', ai: true, type: 'Web', image: 'assets/work/modernhc-web.webp', link: 'works.html#w33' },
    { title: '코오롱글로벌 안전화 잡지 광고', type: 'Editorial', image: 'assets/work/kolon-magazine.webp', link: 'works.html#w17' },
    { title: '반도아이비플래닛 홈페이지', type: 'Web', image: 'assets/work/bando-web.webp', link: 'works.html#w29' }
  ],
  // 작업 전체 페이지 링크 (디자인 섹션 제목 옆). link 의 works.html#w39 는 그 작업 상세를 바로 엽니다
  designArchive: { label: '작업 55개 전체 보기', url: 'works.html' },

  about: {
    // 소개 사진 — 지금은 예시 사진(Unsplash). 실제 사진으로 바꾸면 sample 을 false 로
    photo: { src: 'assets/sample/about-desk.webp', alt: '영상 편집 프로그램 타임라인이 열린 작업 화면', sample: true },
    intro: '5년 8개월 동안 광고, 브랜드, 스포츠, 분양, 이커머스 분야에서 일했습니다. 영상과 디자인, 쇼핑몰 적용과 운영까지 한 흐름으로 이어서 하기 때문에 마케팅 팀에서 한 사람 몫 이상을 합니다.',
    // 경력 — period(기간), text(회사), role(역할), desc(한 일)
    timeline: [
      { period: '~2026.09', text: '모던에이치씨', role: '웹디자인 · 디자인연구개발', desc: '공식 쇼핑몰, 상세페이지, 배너, 오픈마켓 콘텐츠와 운영 체계 개선' },
      { period: '2025', text: '서부산 SK V1 · 반도아이비플래닛', role: '영업마케팅 · 콘텐츠 기획', desc: '분양 웹콘텐츠, 랜딩페이지, 카피라이팅과 영업 홍보물' },
      { period: '2024–25', text: '국제식품 스포츠클럽 · 빅토리회관', role: '마케팅 · 그래픽 디자인', desc: '온·오프라인 프로모션, 웹콘텐츠, 촬영과 공간 커뮤니케이션' },
      { period: '2019–23', text: '빅토스 디자인 · 레브드디자인', role: '브랜드 · 광고 디자인', desc: '브랜드 웹, 상세페이지, E-book, 패키지, 편집물과 제안서' }
    ],
    // 학력·자격 등
    facts: [
      { label: '학력', value: '고신대학교 시각디자인 전공' },
      { label: '자격', value: 'GTQ 그래픽기술자격 1급' },
      { label: '지역', value: '부산광역시' }
    ]
  },

  /* 다루는 프로그램 — '다루는 프로그램' 구역에 3칸 막대 그래프로 보입니다.
     level: 3 = 주력, 2 = 실무 활용, 1 = 기초 활용 (이전 포트폴리오의 숙련도 구분)
     group: 같은 group 끼리 한 묶음으로 보입니다. 새 프로그램은 한 줄 복사해서 추가 */
  toolLevels: [
    { level: 3, name: '주력', desc: '혼자 기획하고 제작해 실무 결과물까지 완성합니다.' },
    { level: 2, name: '실무 활용', desc: '업무 목적에 맞춰 필요한 제작·편집·운영을 합니다.' },
    { level: 1, name: '기초 활용', desc: '기본 기능을 이해하고 보조 작업에 씁니다.' }
  ],
  tools: [
    // icon: assets/tools 안의 아이콘 파일 (여러 개면 배열). 비우면 아이콘 없이 이름만 나온다.
    { name: 'Photoshop', group: '디자인', level: 3, icon: 'assets/tools/photoshop.svg' },
    { name: 'Illustrator', group: '디자인', level: 3, icon: 'assets/tools/illustrator.svg' },
    { name: 'InDesign', group: '디자인', level: 3, icon: 'assets/tools/indesign.svg' },
    { name: 'Premiere Pro', group: '영상', level: 2, icon: 'assets/tools/premiere-pro.svg' },
    { name: 'After Effects', group: '영상', level: 2, icon: 'assets/tools/after-effects.svg' },
    { name: 'ChatGPT', group: 'AI', level: 3, icon: 'assets/tools/chatgpt.svg' },
    { name: 'Claude', group: 'AI', level: 3, icon: 'assets/tools/claude.svg' },
    { name: '카페24', group: '쇼핑몰 운영', level: 2, icon: 'assets/tools/cafe24.png' },
    { name: '네이버 스마트스토어', group: '쇼핑몰 운영', level: 2, icon: 'assets/tools/naver.png' },
    { name: '옥션', group: '쇼핑몰 운영', level: 2, icon: 'assets/tools/auction.png' },
    { name: '지마켓', group: '쇼핑몰 운영', level: 2, icon: 'assets/tools/gmarket.png' },
    { name: '11번가', group: '쇼핑몰 운영', level: 2, icon: 'assets/tools/11st.png' },
    { name: 'PowerPoint', group: '문서', level: 2, icon: 'assets/tools/powerpoint.svg' },
    { name: 'Word', group: '문서', level: 2, icon: 'assets/tools/word.svg' },
    { name: '한컴오피스', group: '문서', level: 2, icon: 'assets/tools/hancom-office.svg' },
    { name: 'Excel', group: '문서', level: 1, icon: 'assets/tools/excel.svg' },
    { name: '3ds Max', group: '3D·게임', level: 1, icon: 'assets/tools/3ds-max.svg' },
    { name: 'Unity', group: '3D·게임', level: 1, icon: 'assets/tools/unity.svg' },
    { name: 'HTML5 · CSS3', group: '웹', level: 1, icon: ['assets/tools/html5.svg', 'assets/tools/css3.svg'] }
  ],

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
    lede: '영상 마케팅, 영상·콘텐츠 디자인 포지션에 지원합니다.',
    phone: '010-9983-3892',
    email: '',                       // 예) 'hello@example.com'
    resume: '',                      // 이력서 PDF 경로 (비워 두면 이력서 버튼을 만들지 않는다)
    instagram: 'https://www.instagram.com/redoodle.studio/',
    instagramHandle: '@redoodle.studio'
  }
};
