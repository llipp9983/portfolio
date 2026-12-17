/* 메인 프로젝트 — 기획서(조사, 콘셉트, 스케치, 제작, 완성)를 함께 보여 주는 대표 작업.
   새 작업은 맨 아래에 같은 모양으로 추가합니다. 영상 작업은 video 에 유튜브 주소를 넣으면
   카드에 재생 표시가 붙고, 상세 페이지의 '완성' 단계에 영상이 들어갑니다.

   한 작업의 모양
   - id: 주소에 쓰는 이름 (project.html?id=...)
   - name: 작업 이름, field: 분야, line: 작업을 대표하는 한 줄 (영문 카피 등)
   - summary: 무엇을 왜 만들었는지 한두 문장
   - cover: 카드 그림, ratio: 카드 그림 비율 ('4 / 5', '16 / 9' 등)
   - final: 완성 그림 { src, w, h }, video: 완성 영상 주소 (없으면 '')
   - facts: [이름, 값] 목록 (도구, 크기 등)
   - steps: 과정 단계. 단계마다 name(단계 이름), lead(한 줄 요약)와 아래 중 필요한 것만:
       text(문단), quote(큰 문구), swatches(색 [{name, hex}]), images([{src, caption, w, h}]),
       points([{h: 소제목, items: [...]}]), notes(그림 옆 메모 목록)
   - compare: 완성 단계에서 완성본과 겹쳐 보여 줄 스케치 그림 (없으면 ''), finalLead: 완성 단계 한 줄 요약
   - mockups: 완성 단계 아래에 넣는 적용 목업 [{ src, caption, w, h }] (첫 장은 넓게)
   - note: 작은 안내 문구 */
window.PROJECTS = [
  {
    id: 'sony-focus',
    name: 'Sony 콘셉트 포스터',
    field: '2D 그래픽',
    line: "Because some moments don't come twice",
    summary: '사각형 초점 안만 선명하게, 바깥은 흐릿하게 담아 Sony 카메라의 빠른 초점과 순간 포착 능력을 보여 주는 포스터입니다.',
    cover: 'assets/projects/sony/cover.webp',
    ratio: '4 / 5',
    final: { src: 'assets/projects/sony/final.webp', w: 1080, h: 1350 },
    video: '',
    facts: [['분야', '2D 그래픽, 포스터'], ['도구', 'Photoshop'], ['크기', '1080 × 1350 (4:5)']],
    note: 'Sony의 공식 광고가 아닌, 브랜드를 주제로 직접 기획하고 만든 콘셉트 포스터입니다.',
    steps: [
      {
        name: '자료조사 및 분석',
        lead: '사각형으로 한 곳을 강조하는 포스터 두 장을 골라, 가져올 점을 다섯 가지로 나눠 정리했습니다.',
        images: [
          { src: 'assets/projects/sony/ref-focus.webp', caption: '참고 1. 사람을 크게 두고 가운데 사각형으로 강조한 포스터', w: 598, h: 798 },
          { src: 'assets/projects/sony/ref-apple.webp', caption: '참고 2. 여러 사각형을 불규칙하게 흩어 놓은 포스터', w: 736, h: 1039 }
        ],
        points: [
          { h: '레이아웃 구조', items: ['참고 1의 사람을 크게 배치한 구도와 가운데 사각형 강조 방식', '참고 2의 여러 사각형을 불규칙하게 배치하는 구성', '두 포스터 모두 사각형으로 특정 부분을 강조하고 화면에 공간감을 만든다'] },
          { h: '타이포그래피', items: ['참고 1의 깔끔하고 간결한 글씨체', '참고 2처럼 메인 문구를 크게, 작은 설명 문구를 함께 구성', '글자가 사진을 가리지 않도록 여백을 쓰는 방식'] },
          { h: '이미지와 텍스트의 결합', items: ['참고 1의 사각형 안쪽만 선명하고 바깥은 흐릿한 표현', '참고 2의 얇은 세리프 글씨체와 큰 제목이 주는 세련된 분위기', '사각형 안의 이미지와 주변의 흐릿한 이미지가 자연스럽게 이어지도록'] },
          { h: '색감과 질감', items: ['참고 1의 파란색 배경과 강한 색상 대비', '참고 2처럼 글자를 여백에 두어 시선이 이미지에 모이도록', '흐릿한 배경과 선명한 사각형 영역의 차이가 잘 보이도록'] },
          { h: '디테일 장식', items: ['사각형 테두리와 십자 표시로 초점을 맞추는 듯한 느낌', '작은 영문 문구와 가는 선으로 화면을 정리'] }
        ]
      },
      {
        name: '콘셉트 설정',
        lead: '다시 오지 않을 순간을 선명하게 기록하는 브랜드라는 점을, 선명함과 흐림의 대비로 보여 주기로 했습니다.',
        quote: "Because some moments don't come twice",
        text: '야생동물이나 스포츠의 찰나를 담은 사진을 중심으로, 사각형 안쪽은 선명하게 바깥쪽은 흐릿하게 표현해 빠른 초점과 순간 포착 능력을 강조합니다. 크기가 다른 사각형을 불규칙하게 배치해 역동적인 느낌을 주고, 흐림 효과와 점무늬 질감, 카메라 초점 표시로 기술적인 분위기를 만듭니다.',
        swatches: [
          { name: '블루', hex: '#2F86D6' },
          { name: '블랙', hex: '#0D1424' },
          { name: '화이트', hex: '#FFFFFF' },
          { name: '포인트', hex: '#FAAE1D' }
        ]
      },
      {
        name: '아이디어 스케치',
        lead: '손으로 화면을 먼저 나누고, 요소마다 어떻게 처리할지 메모했습니다.',
        images: [{ src: 'assets/projects/sony/sketch.webp', caption: '아이디어 스케치', w: 491, h: 533 }],
        notes: [
          '왼쪽 위에 Sony 로고',
          '오른쪽 위에 회사의 대표 기능과 특징을 나타내는 단어 세 개',
          '배경은 구름과 하늘, 아래쪽에 산(에베레스트)',
          '초점이 모이는 부분은 선명하게, 배경은 필터와 가우시안 블러로 흐릿하게',
          '대표 특징을 아이콘과 단어로 정리',
          '메인 문구는 흰색 두 줄로 나눠 긴 문구의 균형을 맞춘다',
          '산세리프 글씨체로 깔끔하게, 크기 1080 × 1350 (4:5)'
        ]
      },
      {
        name: '디자인 구현',
        lead: 'Photoshop에서 안내선으로 여백을 잡고, 선명한 사각형과 흐린 배경을 레이어로 나눠 합성했습니다.',
        images: [{ src: 'assets/projects/sony/photoshop.webp', caption: 'Photoshop 작업 화면', w: 1308, h: 702 }]
      }
    ],
    compare: 'assets/projects/sony/sketch-frame.webp',
    mockups: [
      { src: 'assets/projects/sony/mockup-station.webp', caption: '역사 벽면 광고판', w: 1536, h: 1024 },
      { src: 'assets/projects/sony/mockup-print.webp', caption: '인쇄물', w: 1536, h: 1024 },
      { src: 'assets/projects/sony/mockup-gallery.webp', caption: '전시장 라이트박스', w: 1536, h: 1024 }
    ],
    finalLead: '스케치에서 정한 배치대로 로고와 세 단어, 크기가 다른 초점 사각형 세 개, 두 줄 문구를 넣어 완성했습니다.'
  }
];
