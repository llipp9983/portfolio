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
       points([{h: 소제목, items: [...]}]), notes(그림 옆 메모 목록), flow(구성 순서 목록),
       wide(true 이면 분석 아래에 그림을 넓게), cols(그림 한 줄 개수)
     deck: PPT 같은 기획서 전체를 첫 화면 아래에 한눈에 ({ title, src: 'assets/.../deck-', pages, w, h }
       → deck-01.webp ~ 원본, deck-01-s.webp ~ 작은 그림)
   - compare: 완성 단계에서 완성본과 겹쳐 보여 줄 스케치 그림 (없으면 ''), finalLead: 완성 단계 한 줄 요약
   - mockups: 완성 단계 아래에 넣는 적용 목업 [{ src, caption, w, h }] (첫 장은 넓게)
   - gallery, galleryTitle: 완성 단계에 넣는 작업 이미지 목록과 그 제목 (shots('번호', 크기들)로 만들 수 있음)
   - site, siteLabel: 실제 사이트 주소와 버튼 글자 (기본 '사이트 보기'), vertical: 세로 영상이면 true
   - ai: true 이면 'AI 제작' 스티커, aiFootage: true 이면 'AI 자료영상' 스티커를 썸네일에 붙이고 첫 화면 정보에 적음
   - feature: true 이면 메인에서 첫 작업처럼 크게 보여 줌
   - note: 작은 안내 문구 */
window.PROJECTS = [
  {
    id: 'sony-a7c2',
    ai: true,
    name: 'Sony α7C II 콘셉트 광고',
    field: '영상, 콘셉트 광고',
    line: 'TAKE A MOMENT',
    summary: '광고 제작사 러브앤머니의 연출 방식을 분석하고, 그 방식으로 Sony α7C II의 카피와 라디오 · TV 광고를 기획했습니다. 친구가 돌아보며 웃는 평범한 순간을 사진으로 남기는 51초 영상입니다.',
    cover: 'assets/projects/sony-cf/cover.webp',
    ratio: '16 / 9',
    final: { src: 'assets/projects/sony-cf/final.webp', w: 1280, h: 720 },
    video: 'https://youtu.be/o9B6yl5pgTo',
    deck: { title: '광고 제작 기획서', src: 'assets/projects/sony-cf/deck-', pages: 39, w: 1536, h: 864 },
    facts: [['분야', '콘셉트 광고 (Sony α7C II)'], ['길이', '51초, 16:9'], ['타깃', '20~30대 카메라 입문자, 취미 촬영자'], ['AI 활용', '영상 전체 생성'], ['역할', '기획, 조사, 일부 컷 편집, 로고 추가']],
    note: 'Sony의 공식 광고가 아닌, 직접 기획한 콘셉트 광고입니다. 기획과 조사는 직접 했고, 영상은 전체를 AI로 생성한 뒤 일부 컷 편집과 로고 추가를 직접 했습니다.',
    steps: [
      {
        name: '제작사 분석',
        lead: '일상적인 상황에서 인물의 감정을 쌓아 가는 연출과 IT 기기 광고 경험을 기준으로 러브앤머니를 Sony 광고 제작사로 골랐습니다.',
        wide: true,
        points: [
          { h: '대표 광고 유형', items: ['시네마틱 내러티브와 반전 드라마', 'IT 기기 사용 경험, 신제품 출시와 사전예약, 기술 콘셉트와 시각적 비유'] },
          { h: '감독의 연출 특징', items: ['익숙한 상황으로 감정 이입', '복선을 쌓아 완성하는 반전', '기술을 익숙한 사물로 시각화'] },
          { h: '제작 스타일', items: ['일상에서 시작하는 시네마틱 스토리텔링', 'Sony에 적용: 걷다가 남기고 싶은 표정을 발견하고 카메라를 드는 흐름'] }
        ],
        images: [{ src: 'assets/projects/sony-cf/deck-04.webp', caption: '광고 제작사, 러브앤머니', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-05.webp', caption: '대표 광고물 유형과 작품 사례', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-06.webp', caption: '소속 핵심 감독 분석', w: 1536, h: 864 }],
        cols: 3
      },
      {
        name: '연출 · 카피 · 음향 분석',
        lead: '분석작 SK하이닉스 〈HOME〉을 장면, 카피, 영상과 음향으로 나눠 효과와 한계를 정리했습니다.',
        wide: true,
        points: [
          { h: '장면 구성', items: ['도입, 갈등, 반전, 귀결의 네 구간', '명절 귀향 이야기가 ‘반도체의 고향’ 도착으로 뒤집히는 구조'] },
          { h: '카피', items: ['핵심 슬로건 “반도체의 고향 도착”', '‘고향’의 의미 전환, 화면과 카피의 결합, 짧은 도착 문구'] },
          { h: '영상과 음향', items: ['화면은 표정을, 소리는 길을 알려 준다', '한계: 기능과 성능 전달이 약함. Sony 광고는 촬영 모습과 찍은 사진으로 잇기로'] }
        ],
        images: [{ src: 'assets/projects/sony-cf/deck-10.webp', caption: '장면 단위 연출 요소 분석', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-14.webp', caption: '대표 카피와 메시지 유형', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-19.webp', caption: '장면 단위 영상과 음향 요소', w: 1536, h: 864 }],
        cols: 3
      },
      {
        name: '카피라이팅',
        lead: '감성 편은 ‘그 사진’을, 이성 편은 ‘어떻게 찍혔는지’를 말하도록 두 가지 카피를 썼습니다.',
        wide: true,
        points: [
          { h: '감성적 소구', items: ['헤드라인 “오늘도 평범한 날인 줄 알았다.”', '슬로건 “별일 없던 오늘, 오래 남을 한 장.”'] },
          { h: '이성적 소구', items: ['헤드라인 “가볍게 들고 나가고, 움직이는 인물에 초점을 맞추다.”', '약 514g, 실시간 인식 AF, 약 3,300만 화소 풀프레임을 장면마다 하나씩'] },
          { h: '보완점', items: ['한 장면에 한 가지 기능만', '무게 자막 아래에 ‘배터리 및 메모리 카드 포함, 렌즈 제외’ 표기'] }
        ],
        images: [{ src: 'assets/projects/sony-cf/deck-24.webp', caption: '감성적 소구 카피 시안', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-27.webp', caption: '핵심 논리 구조, 기능을 일상 장면에', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-28.webp', caption: '이성적 소구 카피 시안', w: 1536, h: 864 }],
        cols: 3
      },
      {
        name: '라디오 광고',
        lead: '화면 없이도 외출, 산책, 촬영, 다시 보기가 들리도록 30초 라디오 스크립트를 썼습니다.',
        flow: ['도입 · 평범한 외출', '전개 · 웃음과 셔터음', '설득 · 사진으로 남은 표정', '마무리 · 브랜드 각인'],
        text: '지퍼와 현관문 소리로 외출을, 발소리와 친구 목소리로 산책을 그립니다. 친구가 웃는 순간 음악을 낮추고 셔터음을 한 번 넣어 사진을 찍는 순간을 들려줍니다.',
        images: [{ src: 'assets/projects/sony-cf/deck-31.webp', caption: '기획 의도와 청각 연출 포인트', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-32.webp', caption: '30초 라디오 광고 스크립트', w: 1536, h: 864 }]
      },
      {
        name: 'TV 광고 콘티',
        lead: '60초, 열 장면의 콘티로 장면마다 인물, 구도, 자막, 대사, 소리를 정했습니다.',
        flow: ['현관, 지퍼 소리', '카메라를 가방에', '햇빛 드는 골목', '“뭐 해? 얼른 와.”', '실시간 인식 AF', '돌아보며 웃는 얼굴', '나란히 멀어지는 두 사람', '그 사진을 다시 보다', '별일 없던 오늘', 'Sony α7C II'],
        text: '무게는 외출 준비 장면에, 초점 기능은 친구가 돌아서는 장면에, 센서 사양은 촬영 결과를 확인하는 장면에 배치했습니다.',
        cols: 2,
        images: [{ src: 'assets/projects/sony-cf/deck-35.webp', caption: 'TV 광고 콘티 개요', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-36.webp', caption: '콘티 한눈에 보기', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-37.webp', caption: '장면별 콘티 S#01~05', w: 1536, h: 864 },
          { src: 'assets/projects/sony-cf/deck-38.webp', caption: '장면별 콘티 S#06~10', w: 1536, h: 864 }]
      }
    ],
    finalLead: '가방에 카메라를 챙겨 나선 골목에서 친구가 돌아보며 웃고, 그날 저녁 그 사진을 다시 보며 “별일 없던 오늘, 오래 남을 한 장.”으로 닫습니다. 콘티를 바탕으로 영상 전체를 AI로 생성했고, 일부 컷 편집과 로고 추가는 직접 했습니다.'
  },
  {
    id: 'songdo-vlog',
    feature: true,
    name: '어느 날, 송도',
    field: '영상, 시네마틱 브이로그',
    line: 'SONGDO, A DAY BY THE SEA',
    summary: '부산 송도 바닷가를 거닐며 마주한 거리, 상점, 바다의 일상적인 순간을 기록한 약 2분의 시네마틱 브이로그입니다. 기획, 촬영, 편집을 모두 직접 했습니다.',
    cover: 'assets/projects/songdo/cover.webp',
    ratio: '16 / 9',
    final: { src: 'assets/projects/songdo/final.webp', w: 1280, h: 720 },
    video: 'https://youtu.be/yADUw7Exmyk',
    deck: { title: '제작 기획서', src: 'assets/projects/songdo/deck-', pages: 28, w: 1536, h: 864 },
    facts: [['분야', '시네마틱 브이로그'], ['길이', '약 2분, 16:9'], ['장소', '부산 송도 바닷가와 해안 상점가'], ['편집', 'Premiere Pro, Lumetri Color'], ['역할', '기획, 촬영, 편집']],
    note: '기획, 촬영, 편집을 모두 직접 했습니다.',
    steps: [
      {
        name: '기획',
        lead: '관광지 정보를 전하는 영상이 아니라, 송도 바닷가를 걷는 평범한 하루를 빛과 음악으로 기록하기로 했습니다.',
        wide: true,
        points: [
          { h: '핵심 주제', items: ['《어느 날, 송도》 SONGDO, A DAY BY THE SEA', '거리, 상점, 바다에서 마주하는 일상적인 순간을 감각적으로'] },
          { h: '시각적 톤', items: ['레트로 시네마틱과 필름 감성', '저채도의 부드러운 색감에 바다의 블루와 자연광의 따뜻함, 그레인과 빛 번짐, 레터박스'] },
          { h: '청각적 톤', items: ['잔잔한 인디 음악 한 곡을 영상 전체에', '박자와 멜로디에 맞춰 컷 길이, 확대, 전환을 조절'] },
          { h: '화법과 자막', items: ['내레이션, 대화, 설명 자막 없이', '오프닝 타이틀과 엔딩 크레딧만 간결하게'] },
          { h: '차별화', items: ['맛집과 명소 소개 대신 평범한 풍경을 다양한 촬영 기법으로', '인물 대신 관찰자의 시점에서 공간, 사물, 자연의 움직임으로', '잔잔한 음악에 2~6초 컷, 클로즈업, 초점 전환, 매치컷으로 밀도를 유지'] }
        ],
        images: [{ src: 'assets/projects/songdo/deck-11.webp', caption: '콘셉트, 핵심 주제', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-12.webp', caption: '톤앤매너', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-13.webp', caption: '차별화 포인트와 기획 정합성', w: 1536, h: 864 }],
        cols: 3
      },
      {
        name: '레퍼런스 분석',
        lead: '짧고 밀도 높은 레트로 여행 영상 「Enoshima Sunset」(약 2분 13초)을 구성, 색감, 구도, 전환과 사운드로 나눠 분석했습니다.',
        wide: true,
        points: [
          { h: '길이와 구성', items: ['도입, 본편, 감정 고조, 마무리의 네 구간', '본편은 상점가와 골목을 다양한 시점으로, 감정 고조는 바닷가와 일몰을 긴 호흡으로'] },
          { h: '스타일과 색감', items: ['저채도 블루와 그레이, 시간대마다 바뀌는 색온도', '낮은 청량하게, 일몰은 오렌지와 금빛, 야경은 남색과 인공조명'] },
          { h: '구도와 카메라', items: ['공간 와이드와 클로즈업의 반복, 전경을 둔 입체 구도', '같은 피사체를 여러 거리와 각도에서, 절제된 카메라 움직임'] },
          { h: '전환과 사운드', items: ['필름 프레임과 라이트 리크는 오프닝에만, 본편은 리듬 중심의 하드컷', '대화 없이 음악이 감정의 흐름을 이끈다'] }
        ],
        swatches: [
          { name: '낮', hex: '#8FA9B8' },
          { name: '낮', hex: '#6E8796' },
          { name: '일몰', hex: '#E0A867' },
          { name: '일몰', hex: '#C97B45' },
          { name: '야경', hex: '#1F2C3A' },
          { name: '야경', hex: '#E9B872' }
        ],
        images: [{ src: 'assets/projects/songdo/deck-03.webp', caption: '선정 레퍼런스', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-04.webp', caption: '2분 13초의 네 구간', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-05.webp', caption: '스타일과 색감', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-06.webp', caption: '구도와 카메라 워크', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-07.webp', caption: '전환 기법과 사운드 디자인', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-08.webp', caption: '송도에 적용할 점', w: 1536, h: 864 }],
        cols: 3
      },
      {
        name: '스토리보드',
        lead: '필름 오프닝부터 엔딩 크레딧까지 아홉 장면으로 나누고, 장면마다 찍을 피사체와 연출을 정했습니다.',
        cols: 2,
        images: [{ src: 'assets/projects/songdo/deck-15.webp', caption: '01 필름 오프닝, 02 타이틀과 첫인상', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-16.webp', caption: '03 해안 거리 진입, 04 상점과 골목의 디테일', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-17.webp', caption: '05 잠깐의 휴식, 06 해안 산책로', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-18.webp', caption: '07 파도와 빛, 08 해 질 무렵의 거리', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-19.webp', caption: '09 엔딩', w: 1536, h: 864 }]
      },
      {
        name: '촬영',
        lead: '장소마다 공간, 디테일, 움직임 세 가지 컷을 한 번씩 찍는 것을 규칙으로 삼았습니다.',
        wide: true,
        points: [
          { h: '공간 컷', items: ['상점가, 바닷가, 해안 산책로의 전체 모습을 와이드로'] },
          { h: '디테일 컷', items: ['간판, 음료, 파도, 바위, 건축물의 질감과 형태를 클로즈업'] },
          { h: '움직임 컷', items: ['흔들리는 소품, 케이블카, 갈매기, 파도처럼 스스로 움직이는 피사체'] },
          { h: '촬영 규칙', items: ['같은 피사체를 원경, 중경, 근경과 여러 각도로', '나무, 난간, 건물을 앞에 두고 찍어 깊이를 만든다', '역광과 햇빛의 반사를 화면 요소로', '4K로 찍어 편집에서 확대와 크롭할 여유를 둔다', '일몰 시간에 맞춰 바닷가와 거리 장면을 마지막에'] }
        ],
        images: [{ src: 'assets/projects/songdo/deck-09.webp', caption: '촬영과 편집 적용점', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-21.webp', caption: '장소별 촬영 목록', w: 1536, h: 864 }]
      },
      {
        name: '편집 구성',
        lead: '약 2분을 아홉 장면으로 나누고, 대부분 2~6초 컷으로 촘촘하게 엮었습니다.',
        flow: ['필름 오프닝', '타이틀', '거리 진입', '상점 · 골목', '휴식', '산책로', '파도와 빛', '해 질 무렵', '엔딩'],
        text: '거리와 상점가는 박자에 맞춘 짧은 하드컷, 바닷가와 일몰은 길게 이어 갑니다. 전환은 효과보다 장면 자체의 변화로 넘기고, 필름 효과와 보케, 암전은 처음과 끝에만 썼습니다.',
        images: [{ src: 'assets/projects/songdo/deck-22.webp', caption: '장면별 시간 배분', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-23.webp', caption: '장면 전환', w: 1536, h: 864 }]
      },
      {
        name: '색보정 · 타이틀 · 사운드',
        lead: 'Lumetri Color로 저채도 필름 색감을 만들고, 글자는 타이틀과 크레딧 두 장면에만, 소리는 한 곡의 흐름에 맞췄습니다.',
        wide: true,
        points: [
          { h: '색보정', items: ['노출과 화이트밸런스를 먼저 맞춘 뒤 채도를 낮추고 섀도는 블루, 하이라이트는 따뜻하게', '시간대별로 낮은 청량하게, 일몰은 따뜻하게, 야경은 남색과 조명 대비'] },
          { h: '타이틀', items: ['국문 제목과 영문 부제 두 줄, 간결한 산세리프', '초점이 잡히는 순간 페이드 인, 엔딩은 a film by SOONKYU KIM'] },
          { h: '사운드', items: ['인트로는 필름 오프닝, 반복 리듬은 하드컷, 고조는 긴 호흡과 슬로우', '음악이 끝나는 순간 크레딧과 암전'] }
        ],
        images: [{ src: 'assets/projects/songdo/deck-24.webp', caption: 'Lumetri Color 색보정', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-25.webp', caption: '타이틀과 크레딧', w: 1536, h: 864 },
          { src: 'assets/projects/songdo/deck-26.webp', caption: '곡 구조에 맞춘 장면 배치', w: 1536, h: 864 }],
        cols: 3
      }
    ],
    finalLead: '흐릿한 바다에서 초점이 잡히며 타이틀이 오르고, 거리와 상점, 파도와 빛을 지나 해 질 무렵의 보케와 크레딧으로 닫습니다.'
  },
  {
    id: 'bexco-vlog',
    feature: true,
    name: '부산국제주류&와인박람회 브이로그',
    field: '영상, 브이로그',
    line: 'A GLASS AT BEXCO',
    summary: '2026 부산국제주류&와인박람회를 직접 걸으며 찍은 장면으로 만든 2분 15초 하이라이트 브이로그입니다. 기획, 촬영, 편집을 모두 직접 했습니다.',
    cover: 'assets/projects/bexco/cover.webp',
    ratio: '16 / 9',
    final: { src: 'assets/projects/bexco/final.webp', w: 1280, h: 720 },
    video: 'https://youtu.be/6QkhIPVqNLU',
    deck: { title: '제작 기획서', src: 'assets/projects/bexco/deck-', pages: 19, w: 1536, h: 864 },
    facts: [['분야', '브이로그 영상'], ['길이', '2분 15초, 92컷, 16:9'], ['촬영', 'Galaxy S21, 핸드헬드'], ['장소', '부산 벡스코 제1전시장 3홀'], ['역할', '기획, 촬영, 편집']],
    note: '기획, 촬영, 편집을 모두 직접 했습니다.',
    steps: [
      {
        name: '기획',
        lead: '박람회를 걷는 하루를 2분 하이라이트로. 부스를 지나는 동선을 그대로 따라가며 진열과 사람, 먹거리를 음악 비트에 맞춰 엮기로 했습니다.',
        wide: true,
        points: [
          { h: '형식', items: ['가로 16:9, 2분 15초, 92컷', '평균 1.5초 컷. 오프닝과 엔딩만 위스키 매크로와 타이틀로 천천히, 본편은 비트에 맞춘 몽타주'] },
          { h: '주인공', items: ['부스와 진열, 그 앞의 사람들', '술을 따라 주는 직원, 병을 살펴보는 관람객, 시즌 장식과 먹거리'] },
          { h: '사운드', items: ['내레이션 없이 음악과 현장음', '따르는 소리, 부스의 웅성거림, 철판 소리를 음악 사이에 살림'] },
          { h: '하지 않는 것', items: ['술 평점과 순위', '내 얼굴과 소감 자막', '과장된 홍보 문구'] }
        ],
        images: [{ src: 'assets/projects/bexco/deck-03.webp', caption: '기획서, 기획 의도', w: 1536, h: 864 }]
      },
      {
        name: '레퍼런스 분석',
        lead: '주류 박람회 공식 하이라이트 영상 세 편에서 키워드 자막, 사람 중심 몽타주, 매크로와 수치 자막을 가져왔습니다.',
        wide: true,
        points: [
          { h: 'BarShow2026 Official Trailer', items: ['1초 안팎의 컷 위에 짧은 영문 키워드, 검은 화면의 로고와 일정으로 마무리', '가져올 것: 구간마다 영문 키워드 하나, 검은 엔드 카드'] },
          { h: '2025 Seoul Bar & Spirits Show Highlight', items: ['내레이션 없이 음악 비트로 편집한 사람 중심 영상', '가져올 것: 렌즈를 향한 건배, 1초 단위 비트 편집'] },
          { h: 'Whisky Live Germany 2025 Aftermovie', items: ['따르는 매크로 슬로모션으로 열고 수치를 자막으로', '가져올 것: 매크로 오프닝, 수치 자막, 인터뷰 한 마디'] }
        ],
        images: [{ src: 'assets/projects/bexco/deck-04.webp', caption: '기획서, 레퍼런스 분석', w: 1536, h: 864 }]
      },
      {
        name: '스토리보드',
        lead: '답사 전에 24컷 러프 콘티를 그려 도착부터 시음, 엔딩 크레딧까지 구도와 소리를 정했습니다.',
        cols: 2,
        images: [{ src: 'assets/projects/bexco/deck-13.webp', caption: '01–04 벡스코 바깥에서 시작', w: 1536, h: 864 },
          { src: 'assets/projects/bexco/deck-14.webp', caption: '05–08 게이트를 지나 박람회 안으로', w: 1536, h: 864 },
          { src: 'assets/projects/bexco/deck-15.webp', caption: '09–12 술과 부스 둘러보기', w: 1536, h: 864 },
          { src: 'assets/projects/bexco/deck-16.webp', caption: '13–16 첫 시음', w: 1536, h: 864 },
          { src: 'assets/projects/bexco/deck-17.webp', caption: '17–20 다른 가게에서 한 번 더', w: 1536, h: 864 },
          { src: 'assets/projects/bexco/deck-18.webp', caption: '21–24 마지막 잔과 엔딩 크레딧', w: 1536, h: 864 }]
      },
      {
        name: '촬영과 연출',
        lead: 'Galaxy S21 한 대로 걸으며 찍었습니다. 매크로와 타이틀로 천천히 열고, 부스 몽타주로 속도를 올린 뒤 바깥 햇살과 엔딩 타이틀로 닫습니다.',
        wide: true,
        points: [
          { h: '매크로 오프닝', items: ['검은 배경 앞, 얼음 잔에 위스키를 따르는 장면을 따로 촬영', '초점이 풀리는 순간 타이틀을 얹고, 엔딩도 같은 호박빛으로'] },
          { h: '1인칭 워킹', items: ['휴대폰을 가슴 높이로 들고 부스 사이를 걸으며 촬영', '통로 컷을 구간 사이 연결로 사용'] },
          { h: '진열 클로즈업', items: ['병, 라벨, 선물 세트, 시즌 장식을 가까이에서 짧게', '0.6~1초로 비트마다 교체'] },
          { h: '간판으로 소개', items: ['자막 대신 현수막과 간판, 메뉴판으로 부스를 알림', '그래픽은 처음과 끝의 타이틀 두 번뿐 (Barlow Condensed, 흰 글자)'] },
          { h: '먹거리로 마무리', items: ['철판, 어묵, 디저트 진열대를 가까이에서', '지글거리는 소리를 살리고 밖으로 나와 햇살로 끝냄'] }
        ],
        images: [{ src: 'assets/projects/bexco/deck-07.webp', caption: '기획서, 촬영과 편집', w: 1536, h: 864 },
          { src: 'assets/projects/bexco/deck-08.webp', caption: '기획서, 타이틀과 화면 속 글자', w: 1536, h: 864 }]
      },
      {
        name: '편집 구성',
        lead: '완성본을 실제로 걸은 동선에 따라 일곱 구간, 92컷으로 나눴습니다.',
        flow: ['오프닝과 도착', '부스 탐색', '시음과 사람들', '브랜드 부스', '와인 · 위스키 · 우리술', '하이볼과 먹거리', '엔딩'],
        text: '오프닝은 2~4초로 천천히, 부스 탐색은 0.6초 컷까지 당기고 이후 1~2초를 유지합니다. 위스키 매크로의 호박빛으로 시작해 박람회 일정 현수막 위 같은 타이틀로 끝나도록 처음과 끝을 맞췄습니다.',
        images: [{ src: 'assets/projects/bexco/deck-09.webp', caption: '2분 15초, 92컷의 흐름', w: 1536, h: 864 },
          { src: 'assets/projects/bexco/deck-10.webp', caption: '92컷을 한눈에', w: 1536, h: 864 }]
      },
      {
        name: '현장에서 바뀐 것',
        lead: '레퍼런스대로 짠 처음 기획을 실제 현장에 맞춰 다시 정리했습니다.',
        wide: true,
        points: [
          { h: '길이와 컷 수', items: ['2분 64컷에서 2분 15초 92컷으로', '부스가 많아 컷을 더 짧게 나눔'] },
          { h: '구간 키워드 자막', items: ['처음과 끝의 타이틀만 남김', '간판과 현수막이 자막을 대신함'] },
          { h: '렌즈를 향한 건배', items: ['시음잔을 건네는 직원 장면으로', '혼잡한 현장이라 따로 연출하지 않음'] },
          { h: '세미나와 바텐더 쇼', items: ['촬영하지 못해 시즌 장식과 먹거리 부스로 채움'] },
          { h: '엔딩', items: ['저녁 외관 대신 겨울 햇살, 일정 현수막, 타이틀 순으로', '낮 촬영에 맞춰 변경'] }
        ],
        images: [{ src: 'assets/projects/bexco/deck-11.webp', caption: '기획서, 현장에서 바뀐 것', w: 1536, h: 864 }]
      }
    ],
    finalLead: '위스키 매크로로 열고, 부스를 걷는 92컷의 몽타주를 지나, 박람회 일정 현수막 위 같은 타이틀로 끝냅니다.'
  },
  {
    id: 'sony-focus',
    feature: true,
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
  },

  {
    id: 'yeongdo-festival',
    feature: true,
    name: '영도다리축제 포스터',
    field: '2D 그래픽',
    line: 'YEONGDO BRIDGE FESTIVAL 2027',
    summary: '영도대교와 부산의 야경을 중심으로, 건물의 불빛과 바다에 비친 빛으로 영도다리축제의 화려한 밤 분위기를 표현한 포스터입니다.',
    cover: 'assets/projects/yeongdo/cover.webp',
    ratio: '4 / 5',
    final: { src: 'assets/projects/yeongdo/final.webp', w: 1080, h: 1350 },
    video: '',
    facts: [['분야', '2D 그래픽, 축제 포스터'], ['도구', 'Illustrator'], ['크기', '1080 × 1350 (4:5)']],
    note: '실제 축제의 공식 홍보물이 아닌, 영도다리축제를 주제로 직접 기획하고 만든 포스터입니다.',
    steps: [
      {
        name: '자료조사 및 분석',
        lead: '도시 야경을 단순한 도형으로 그린 포스터 세 장을 골라, 가져올 점을 다섯 가지로 나눠 정리했습니다.',
        images: [
          { src: 'assets/projects/yeongdo/ref-city.webp', caption: '참고 1. 건물 아래 바다에 불빛이 길게 비치는 도시 야경', w: 411, h: 581 },
          { src: 'assets/projects/yeongdo/ref-lyon.webp', caption: '참고 2. 여러 겹의 원형 배경 위 도시 실루엣', w: 406, h: 577 },
          { src: 'assets/projects/yeongdo/ref-tokyo.webp', caption: '참고 3. 색 막대로 건물 조명을 표현한 포스터', w: 417, h: 623 }
        ],
        points: [
          { h: '레이아웃 구조', items: ['2번과 3번 포스터의 건물 배치를 참고해 영도대교를 중심으로 부산의 도시 풍경 구성', '2번 포스터의 여러 겹 원형 배경으로 폭죽이 퍼지는 모습', '3번 포스터처럼 건물 아래에 바다를 두어 부산의 야경 표현'] },
          { h: '타이포그래피', items: ['1번 포스터의 크고 굵은 글씨와 글자 안에 여러 색을 나눠 넣는 방식', '밝고 어두운 색을 함께 써서 글자에 빛이 비치는 느낌', '‘영도다리축제’ 제목을 크게, 작은 영문 문구와 축제 정보를 함께 구성'] },
          { h: '이미지와 텍스트의 결합', items: ['영도대교와 주변 건물이 하나의 도시 풍경으로 이어지도록', '폭죽의 빛이 건물과 바다에 비치는 모습으로 축제 분위기 연출', '제목과 축제 정보는 그림을 가리지 않도록 빈 공간에 배치'] },
          { h: '색감과 질감', items: ['2번 포스터의 주황, 빨강, 노랑으로 폭죽의 화려한 색감', '3번 포스터의 짙은 남색과 파랑으로 밤하늘과 어두운 건물', '창문과 조명에 밝은 색을 넣어 어두운 배경과 대비', '단순한 도형과 선명한 색으로 깔끔한 일러스트 스타일'] },
          { h: '디테일 장식', items: ['3번 포스터의 길고 둥근 사각형과 색 막대로 건물 조명 표현', '영도대교의 난간과 구조물은 직선과 반복 도형으로 단순하게', '바다에 비친 빛은 길쭉한 색 도형으로', '작은 별과 빛 입자로 밤하늘 장식'] }
        ]
      },
      {
        name: '콘셉트 설정',
        lead: '어두운 배경과 밝은 빛의 차이로 영도다리축제의 밤 풍경을 보여 주기로 했습니다.',
        text: '건물은 어두운 그림자 형태로, 창문과 조명은 밝은 색으로 그려 밤의 도시를 나타냅니다. 폭죽은 여러 겹의 원형으로 빛이 퍼지는 느낌을 주고, 바다에는 폭죽과 건물의 불빛이 비치는 모습을 넣습니다. 짙은 남색과 파랑을 바탕으로 주황, 노랑, 빨강을 포인트로 쓰고, 제목에는 글자 안에 여러 색을 나눠 넣어 빛이 비치는 느낌을 줍니다.',
        swatches: [
          { name: '파랑', hex: '#16569B' },
          { name: '남색', hex: '#00173F' },
          { name: '주황', hex: '#E95120' },
          { name: '노랑', hex: '#E6B40C' },
          { name: '분홍', hex: '#EB7793' }
        ]
      },
      {
        name: '아이디어 스케치',
        lead: '손으로 화면을 먼저 나누고, 요소마다 어떻게 표현할지 메모했습니다.',
        images: [{ src: 'assets/projects/yeongdo/sketch.webp', caption: '', w: 643, h: 664 }],
        notes: [
          '제목 ‘영도다리 축제’는 굵은 글자, GMarket 글꼴',
          '영문 문구는 자간을 넓게, 얇은 글씨로',
          '건물 위 막대로 빛과 조명 표현',
          '다리 난간에 전구 불빛 표현',
          '다리는 그림자 진 모양으로',
          '빛이 바다에 퍼지는 것 표현',
          '아래에 날짜와 장소, 참가·주최 로고'
        ]
      },
      {
        name: '디자인 구현',
        lead: 'Illustrator에서 참고 포스터를 옆에 두고, 스케치의 배치대로 도형을 쌓아 만들었습니다.',
        images: [{ src: 'assets/projects/yeongdo/illustrator.webp', caption: 'Illustrator 작업 화면', w: 1179, h: 632 }]
      }
    ],
    compare: 'assets/projects/yeongdo/sketch-frame.webp',
    mockups: [
      { src: 'assets/projects/yeongdo/mockup-busstop.webp', caption: '버스 정류장 광고판', w: 1536, h: 1024 },
      { src: 'assets/projects/yeongdo/mockup-print.webp', caption: '포스터, 리플렛과 손목 밴드', w: 1536, h: 1024 },
      { src: 'assets/projects/yeongdo/mockup-night.webp', caption: '바닷가 산책로의 야간 광고판', w: 1536, h: 1024 }
    ],
    finalLead: '스케치대로 제목과 영문 문구를 위에, 그림자 진 영도대교와 바다에 비친 불빛을 가운데, 날짜와 장소, 로고를 아래에 두어 완성했습니다.'
  },

  /* ---- 아래는 작업 전체 페이지(works.html)에 적어 둔 작업 설명을 과정 순서로 나눈 것 ---- */
  {
    id: 'brand-film',
    aiFootage: true,
    name: '모던위생복 브랜드 홍보영상',
    field: '영상',
    line: '“위생의 기준을 만드는 기업”',
    summary: '모던위생복이 취급하는 위생복과 위생용품을 짧은 시간 안에 이해할 수 있도록 약 70초 분량의 브랜드 홍보영상으로 만들었습니다.',
    cover: 'assets/posters/brand-film-frame.webp',
    ratio: '1 / 1',
    final: { src: 'assets/posters/brand-film-frame.webp', w: 800, h: 800 },
    video: 'https://youtu.be/34f73_kPLus',
    facts: [['분야', '브랜드 홍보영상'], ['길이', '약 70초'], ['도구', 'Premiere Pro, After Effects'], ['역할', '기획, 제작, 편집, 모션그래픽']],
    note: 'AI는 자료 영상을 생성하는 데에만 썼고, 기획·편집·제작은 모두 직접 했습니다.',
    steps: [
      {
        name: '기획',
        lead: '“위생의 기준을 만드는 기업”이라는 한 줄 메시지를 중심에 두었습니다.',
        text: '위생복, 위생모자, 위생화, 앞치마, 근무복, 조리복, 위생 소모품 등 주요 제품군을 차례로 소개하고, 장면마다 제품이 실제로 쓰이는 작업 환경과 제품별 핵심 문구를 함께 배치했습니다. 후반부에는 기업·단체용 마크·자수 맞춤 제작 서비스와 공식 쇼핑몰 정보를 넣어 구매로 이어지게 했습니다.'
      },
      {
        name: '컬러 전략',
        lead: '브랜드 컬러인 화이트와 밝은 블루를 중심으로 썼습니다.',
        points: [
          { h: '화이트', items: ['청결함과 위생적인 이미지'] },
          { h: '블루', items: ['신뢰감과 전문성'] },
          { h: '배경과 그래픽', items: ['밝고 정돈된 색으로 식품 제조, 위생 관리 현장에 맞는 이미지'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '제품을 나열하지 않고, 제품별 사용 환경과 핵심 기능을 함께 보여 주는 정보 중심 영상으로 만들었습니다.',
        text: '통일된 타이포그래피와 레이아웃, 부드러운 장면 전환으로 여러 제품군이 하나의 브랜드로 보이게 했고, 짧은 문구와 현장 이미지로 읽기 쉽게 했습니다.',
        flow: ['브랜드 메시지와 기업 소개', '위생복, 위생모자, 위생화', '앞치마, 근무복, 조리복', '위생 소모품', '마크·자수 제작 서비스', '로고, QR 코드, 공식 쇼핑몰']
      }
    ],
    finalLead: '기업 소개, 쇼핑몰 메인 콘텐츠, 전시회와 영업 자료, SNS 광고, 유튜브 콘텐츠에 쓰도록 만들었습니다.'
  },
  {
    id: 'md1001s',
    name: 'MD-1001S 제품소개 숏폼',
    field: '영상',
    line: '',
    summary: '공용 위생복 상의 MD-1001S의 특징과 착용 모습을 약 30초 세로 영상으로 압축했습니다.',
    cover: 'assets/posters/md1001s-frame.webp',
    ratio: '1 / 1',
    final: { src: 'assets/posters/md1001s-frame.webp', w: 800, h: 800 },
    video: 'https://youtu.be/UoqZJAncHMI',
    vertical: true,
    facts: [['분야', '제품소개 세로 영상'], ['길이', '약 30초'], ['도구', 'Premiere Pro, After Effects'], ['역할', '기획, 제작, 편집, 모션그래픽']],
    note: '직접 촬영한 사진으로 만든 영상입니다. 기획·편집·제작도 모두 직접 했습니다.',
    steps: [
      {
        name: '기획',
        lead: '모바일에서 제품 정보를 빠르게 확인할 수 있는 세로 영상으로 정했습니다.',
        text: '모델 착용 이미지를 중심으로 깔끔한 디자인, 속건조 20수 원단, 사계절 착용 같은 핵심 특징을 아이콘과 함께 구성했습니다. 차이나 칼라와 전면 지퍼 여밈은 확대 화면으로 보여 주고, 마지막에 브랜드 메시지와 QR 코드를 넣어 공식 쇼핑몰로 이어지게 했습니다.'
      },
      {
        name: '컬러 전략',
        lead: '화이트와 블루를 중심으로, 제목과 주요 정보에는 네이비를 썼습니다.',
        points: [
          { h: '화이트, 블루', items: ['청결함과 신뢰감'] },
          { h: '네이비', items: ['제목과 주요 정보의 가독성, 전문성'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '짧은 세로 영상에서도 제품 특징과 브랜드가 분명히 보이도록 순서를 정했습니다.',
        flow: ['전체 착용 이미지', '핵심 기능', '디테일 포인트', '브랜드 메시지']
      }
    ],
    finalLead: '유튜브 쇼츠, 인스타그램 릴스, 네이버 클립, 쇼핑몰 제품소개, SNS 광고에 쓰도록 만들었습니다.'
  },
  {
    id: 'company-film',
    aiFootage: true,
    name: '모던위생복 기업 소개 영상',
    field: '영상',
    line: '“위생을 입고, 신뢰를 더하다”',
    summary: '모던위생복이 제공하는 제품과 서비스를 한눈에 이해할 수 있도록 기업 소개 영상을 기획하고 만들었습니다.',
    cover: 'assets/posters/company-film-frame.webp',
    ratio: '1 / 1',
    final: { src: 'assets/posters/company-film-frame.webp', w: 800, h: 800 },
    video: 'https://youtu.be/5UvYBxLVJy8',
    facts: [['분야', '기업 소개 영상'], ['도구', 'Premiere Pro, After Effects'], ['역할', '기획, 제작, 편집']],
    note: 'AI는 자료 영상을 생성하는 데에만 썼고, 기획·편집·제작은 모두 직접 했습니다.',
    steps: [
      {
        name: '기획',
        lead: '“위생을 입고, 신뢰를 더하다”라는 브랜드 메시지로 영상 전체를 이끌었습니다.',
        text: '식품 제조, 조리 현장, 청정 관리 공간을 중심으로 위생복이 왜 필요한지 보여 주고, 위생복부터 위생모자, 위생화, 조리복, 앞치마, 방수복, 근무복, 안전화, 장갑과 일회용품까지 소개했습니다. 계절과 작업 조건에 따른 제품 선택, 빅사이즈, 로고·마크·자수·명찰, 단체 주문 견적까지 함께 담았습니다.'
      },
      {
        name: '컬러 전략',
        lead: '화이트와 블루를 중심으로 영상 전체의 톤을 맞췄습니다.',
        points: [
          { h: '화이트, 블루', items: ['청결함, 신뢰성, 전문성'] },
          { h: '전체 톤', items: ['실제 작업 현장과 제품 이미지가 돋보이도록 통일'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '짧은 시간 안에 회사의 제품 범위와 서비스 강점이 전달되도록 순서를 정했습니다.',
        flow: ['작업 환경 소개', '제품군 확장', '기업·단체 맞춤 서비스', '브랜드 메시지', '공식 온라인 스토어']
      }
    ],
    finalLead: '유튜브 기업 소개, 홈페이지 브랜드 소개, 영업 자료, 전시회 영상, SNS 광고에 쓰도록 만들었습니다.'
  },
  {
    id: 'catalog',
    name: '모던위생복 제품 카탈로그',
    field: '편집디자인',
    line: '',
    summary: '모던위생복의 주요 제품군을 한 권에서 확인할 수 있도록 34쪽 분량의 제품 카탈로그를 기획하고 디자인했습니다.',
    cover: 'assets/work/catalog.webp',
    ratio: '1 / 1',
    final: { src: 'assets/work/catalog.webp', w: 1254, h: 1254 },
    video: '',
    facts: [['분야', '편집디자인, 제품 카탈로그'], ['분량', '34쪽']],
    galleryTitle: '카탈로그 지면',
    gallery: shots('39', [[1200, 1200], [1200, 1697], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 848], [1200, 1697]]),
    steps: [
      {
        name: '기획',
        lead: '상품을 나열하지 않고 브랜드 이미지와 제품 정보를 함께 전달하는 영업용 카탈로그로 정했습니다.',
        text: '위생복, 위생모, 위생화, 앞치마·방수복, 근무복, 조리복·장가운, 일회용품 등 주요 카테고리를 구성했습니다. 후반부에는 공식 홈페이지와 QR 코드, 메모 페이지를 넣어 영업, 상담, 제품 제안 자료로 쓸 수 있게 했습니다.',
        flow: ['표지', '브랜드 소개', '제품 카테고리', '대표 상품', '제품 라인업', '홈페이지 연결']
      },
      {
        name: '컬러 전략',
        lead: '화이트와 라이트 그레이를 바탕에, 브랜드 블루를 포인트에 썼습니다.',
        points: [
          { h: '화이트, 라이트 그레이', items: ['위생과 청결 이미지'] },
          { h: '브랜드 블루', items: ['섹션명, 아이콘, 포인트 요소에 적용해 전체 페이지를 하나로 묶음'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '같은 순서가 반복되는 편집 시스템으로 많은 상품 정보를 쉽게 찾게 했습니다.',
        text: '넓은 여백과 큰 제품 이미지로 정돈된 인상을 주었습니다. 카테고리마다 착용 이미지 인트로 페이지와 상품 페이지를 나누고, 대표 제품에는 제품명, 소재, 색상, 사이즈, 특징을, 오른쪽에는 같은 카테고리 제품을 카드형으로 배치해 비교하기 쉽게 했습니다.',
        flow: ['카테고리 인트로', '대표 제품', '제품 라인업']
      }
    ],
    finalLead: '제품 카탈로그, 거래처 제안 자료, 전시회 홍보물, PDF·e-book, 홈페이지 다운로드 자료로 쓰도록 만들었습니다.'
  },
  {
    id: 'modernhc-web',
    ai: true,
    name: '모던에이치씨 기업 홈페이지',
    field: '웹디자인',
    line: '',
    summary: '모던위생복 브랜드를 운영하는 모던에이치씨의 기업 홈페이지를 기획하고 디자인해 직접 구축했습니다.',
    cover: 'assets/work/modernhc-web.webp',
    ratio: '1 / 1',
    final: { src: 'assets/work/modernhc-web.webp', w: 1254, h: 1254 },
    video: '',
    facts: [['분야', '웹디자인, 구축'], ['페이지', '회사소개, 상품안내, 온라인문의, 고객센터'], ['구현', 'HTML, CSS']],
    note: 'AI를 활용해 제작했고, 기획과 구성은 모두 직접 했습니다.',
    galleryTitle: '페이지 화면',
    gallery: shots('33', [[1200, 1200], [1200, 1739], [1200, 1333], [1200, 959], [1200, 1164]]),
    steps: [
      {
        name: '기획',
        lead: '기업 정보와 제품, 고객 접점을 한 사이트 안에서 연결하도록 4개 페이지로 구성했습니다.',
        text: '메인은 기업 소개를 중심으로 로고와 핵심 메시지를 보여 주고, 위치와 연락처를 바로 확인하도록 지도와 기본 정보를 함께 두었습니다. 상품안내는 제품군을 카테고리별로 정리했고, 온라인문의와 고객센터는 따로 만들었습니다.',
        flow: ['회사소개', '상품 확인', '문의', '고객지원']
      },
      {
        name: '컬러 전략',
        lead: '블루 브랜드 컬러와 화이트를 모든 페이지에 같은 체계로 썼습니다.',
        points: [
          { h: '블루, 화이트', items: ['청결함, 신뢰성, 전문성', '모든 페이지에서 같은 색 체계를 유지해 기업 아이덴티티를 강화'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '장식보다 기업 정보와 제품이 잘 보이도록 여백 중심 레이아웃과 단순한 메뉴 구조를 썼습니다.'
      },
      {
        name: '웹 구현',
        lead: '직접 짠 구성대로, AI를 활용해 HTML과 CSS로 실제 웹페이지를 만들었습니다.',
        text: '페이지 간 디자인 톤과 레이아웃은 통일하고, 페이지마다 목적에 맞게 콘텐츠 구조를 나눠 쓰기 쉽고 관리하기 쉽게 했습니다.'
      }
    ],
    finalLead: '기업 공식 홈페이지, 제품 안내, 온라인 문의와 고객지원 채널로 쓰도록 만들었습니다.'
  },
  {
    id: 'realswim-web',
    name: '리얼스윔 아카데미 홈페이지',
    field: '웹디자인',
    line: '',
    summary: '서울 광화문, 서초와 부산 양정에 있는 리얼스윔 아카데미의 전 지점을 소개하는 통합 홈페이지를 디자인했습니다.',
    cover: 'assets/work/realswim-web.webp',
    ratio: '1 / 1',
    final: { src: 'assets/work/realswim-web.webp', w: 1254, h: 1254 },
    video: '',
    site: 'https://www.realswimacademy.com',
    facts: [['분야', '웹디자인, 반응형'], ['지점', '광화문, 서초, 부산 양정']],
    galleryTitle: '페이지 화면',
    gallery: shots('32', [[1200, 1942], [1200, 2109]]),
    steps: [
      {
        name: '기획',
        lead: '브랜드 정체성과 프로그램 정보를 전하고 문의로 이어지는 흐름으로 구성했습니다.',
        text: '모바일에서도 안정적인 반응형 화면을 고려했습니다. 실내 수영장과 활동 사진으로 신뢰감과 전문성을 보여 주고, 전 연령이 배우는 수영 교육이라는 점을 드러냈습니다.',
        flow: ['지점 소개', '위치 안내', '프로그램 소개', '문의']
      },
      {
        name: '컬러 전략',
        lead: '로고에서 가져온 색으로 정했습니다.',
        points: [
          { h: '블루', items: ['수영과 물의 상징, 신뢰감, 안정감, 브랜드 대표 색'] },
          { h: '화이트', items: ['정보를 분명하게, 깔끔한 인상'] },
          { h: '레드', items: ['로고에서 가져온 포인트, 주목성'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '지점별 소개와 위치 지도, 실제 교육 사진으로 현장감과 체험 기대감을 주었습니다.',
        text: '문의 버튼과 연락처를 눈에 띄게 두어 문의로 이어지게 했습니다.'
      }
    ],
    finalLead: '공식 홈페이지, 지점별 소개와 지도 안내, 프로그램 홍보, SNS와 온라인 광고 연결 페이지로 쓰입니다.'
  },
  {
    id: 'noden-web',
    ai: true,
    name: 'NODEN 웹사이트',
    field: '웹디자인, AI 활용',
    line: '',
    summary: '스마트 워크스페이스 디바이스 브랜드 NODEN을 주제로 브랜드 선정부터 사이트 구성까지 직접 기획하고, AI를 활용해 실제 웹사이트로 만든 프로젝트입니다.',
    note: 'AI를 활용해 제작했고, 기획과 구성은 모두 직접 했습니다.',
    cover: 'assets/work/noden-web.webp',
    ratio: '1 / 1',
    final: { src: 'assets/work/noden-web.webp', w: 1254, h: 1254 },
    video: '',
    site: 'https://noden-smart-workspace.choyatv.chatgpt.site/',
    facts: [['분야', '브랜드 기획, UI/UX, 웹 제작'], ['구현', 'HTML, CSS, JavaScript']],
    galleryTitle: '페이지 화면',
    gallery: shots('44', [[1200, 1200], [356, 2400]]),
    steps: [
      {
        name: '기획',
        lead: '브랜드가 제공할 제품과 서비스, 타깃 사용자, 핵심 메시지, 사이트 구성을 단계별로 설계했습니다.',
        flow: ['브랜드 선정', '콘셉트 설정', '페이지 구조와 콘텐츠', '디자인 방향', '웹사이트 제작']
      },
      {
        name: '디자인 방향',
        lead: '스마트 디바이스 브랜드에 맞는 미니멀하고 기술적인 비주얼로 정했습니다.',
        text: '제품 중심의 큰 이미지와 타이포그래피, 인터랙션을 결합했습니다. 제품 소개, 사용 환경, 브랜드 메시지가 이어지도록 화면을 구성했습니다.'
      },
      {
        name: '웹 구현',
        lead: '스크롤 애니메이션과 인터랙션을 넣어, 시안이 아니라 실제로 둘러볼 수 있는 반응형 홈페이지로 만들었습니다.',
        points: [
          { h: 'AI 활용', items: ['직접 정한 기획과 구성을 바탕으로 기획서 정리, 콘텐츠 구조 작성', '카피라이팅, UI 구성, 이미지와 그래픽 제작', 'HTML·CSS·JavaScript 웹 구현'] }
        ]
      }
    ],
    finalLead: '브랜드 홈페이지, 제품 소개 사이트, 인터랙티브 웹사이트로 쓸 수 있습니다.'
  },
  {
    id: 'proprow-leaflet',
    name: 'PRO PROW 안전화 4단 리플렛',
    field: '편집디자인',
    line: '',
    summary: '산업안전 브랜드 PRO PROW의 안전화 라인업을 담은 4단 리플렛을 디자인했습니다.',
    cover: 'assets/work/proprow-leaflet.webp',
    ratio: '1 / 1',
    final: { src: 'assets/work/proprow-leaflet.webp', w: 1400, h: 1400 },
    video: '',
    site: 'https://online.fliphtml5.com/ttkpd/hgvo/',
    siteLabel: 'e-book으로 보기',
    facts: [['분야', '편집디자인, 인쇄물'], ['형식', '4단 리플렛']],
    galleryTitle: '리플렛 지면',
    gallery: shots('10', [[1200, 848], [1200, 848], [1200, 848], [1200, 1697], [1200, 1697], [1200, 1697], [1200, 1697], [1200, 1697], [1200, 1703], [1200, 1697], [1051, 1486]]),
    steps: [
      {
        name: '기획',
        lead: '저가이지만 기능성이 뛰어난 제품군이라는 점을 강조하기로 했습니다.',
        text: '소비자가 제품 상세 정보를 쉽게 확인하도록 정보 구조를 분명히 설계하고, 제품 사진과 설명을 바로 읽히게 배치했습니다.'
      },
      {
        name: '컬러 전략',
        lead: '주황과 옐로우로 안전과 주목성을 살렸습니다.',
        points: [
          { h: '주황', items: ['활동성, 에너지, 주목성'] },
          { h: '옐로우', items: ['안전, 경고, 시각적 집중'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '가독성과 정보 전달을 먼저 둔 구조적인 디자인으로, 가격 대비 우수한 기능성을 강조했습니다.'
      }
    ],
    finalLead: '제품 홍보 리플렛, 오프라인 배포물, 전시회 홍보물, 대리점 자료, PDF로 쓰도록 만들었습니다.'
  },
  {
    id: 'kolon-magazine',
    name: '코오롱글로벌 안전화 잡지 광고',
    field: '편집디자인',
    line: '',
    summary: '코오롱글로벌의 중·고가 안전화 라인 잡지 광고입니다. 무재해, 안전리뷰 등 산업안전 전문 잡지에 실제로 실렸습니다.',
    cover: 'assets/work/kolon-magazine.webp',
    ratio: '1 / 1',
    final: { src: 'assets/work/kolon-magazine.webp', w: 1067, h: 1067 },
    video: '',
    facts: [['분야', '편집디자인, 잡지 광고'], ['게재', '무재해, 안전리뷰 등 산업안전 전문 잡지']],
    galleryTitle: '잡지 지면',
    gallery: shots('17', [[1200, 848], [1200, 827], [1200, 827], [1200, 848], [1200, 848], [1200, 848]]),
    steps: [
      {
        name: '기획',
        lead: '전기, 목공 등 여러 현장에서 쓰는 특수 기능성 안전화로, 세련되고 모던한 디자인이 특징인 제품입니다.',
        text: '제품마다 주요 기능과 사용 분야를 바로 설명할 수 있도록 페이지를 체계적으로 배치해, 독자가 제품 정보를 쉽게 이해하게 했습니다.'
      },
      {
        name: '컬러 전략',
        lead: '정보 전달력과 고급스러움을 함께 살리려고 블루와 네이비를 중심으로 썼습니다.',
        points: [
          { h: '블루', items: ['신뢰, 안정감, 전문성'] },
          { h: '네이비', items: ['고급스러움, 모던함'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '모던하고 세련된 분위기에 안전화의 기능성과 전문성을 더해 브랜드의 고급 이미지를 전했습니다.'
      }
    ],
    finalLead: '산업안전 전문 잡지 게재, 제품 카탈로그, 브로셔, 디지털 매거진에 쓰였습니다.'
  },
  {
    id: 'bando-web',
    name: '반도아이비플래닛 홈페이지',
    field: '웹디자인',
    line: '',
    summary: '반도아이비플래닛 에코델타시티 지식산업센터의 특징, 입지, 분양 혜택을 한눈에 볼 수 있는 홈페이지를 디자인했습니다.',
    cover: 'assets/work/bando-web.webp',
    ratio: '1 / 1',
    final: { src: 'assets/work/bando-web.webp', w: 1400, h: 1400 },
    video: '',
    site: 'https://bandoivyeco.co.kr/',
    facts: [['분야', '웹디자인, UI/UX'], ['대상', '지식산업센터 분양']],
    galleryTitle: '페이지 화면',
    gallery: shots('29', [[1200, 4155]]),
    steps: [
      {
        name: '기획',
        lead: '방문자가 주요 정보를 빠르게 이해하도록 섹션별로 콘텐츠 구조를 설계했습니다.',
        text: '가독성과 정보 전달력을 고려해 화면을 구성했습니다.'
      },
      {
        name: '컬러 전략',
        lead: '브랜드 로고에서 뽑은 남색과 그레이를 중심으로 썼습니다.',
        points: [
          { h: '남색', items: ['전문성, 신뢰, 고급스러움'] },
          { h: '그레이', items: ['깔끔함, 안정감, 정보 구분'] }
        ]
      },
      {
        name: '디자인 방향',
        lead: '정돈된 정보 구조와 통일된 브랜드 색으로, 분양 대상자에게 신뢰 있는 첫인상을 주도록 했습니다.'
      }
    ],
    finalLead: 'PC와 모바일 웹사이트, 분양 안내 랜딩페이지, 온라인 광고, 고객 문의 창구로 쓰입니다.'
  }
];

/* 작업 이미지 목록: assets/works/w<번호>-1.webp 부터 순서대로, [가로, 세로] 크기와 함께 */
function shots(n, sizes) {
  return sizes.map(function (s, i) {
    return { src: 'assets/works/w' + n + '-' + (i + 1) + '.webp', caption: '', w: s[0], h: s[1] };
  });
}
