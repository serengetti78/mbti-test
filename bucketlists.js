// MINDLEVEL 16유형별 맞춤 버킷리스트 & Self-Leveling 퀘스트 데이터
// 각 유형별:
// - baseStats: 초기 4대 자아 스탯 { insight(통찰력), action(실행력), connection(관계력), resilience(회복력) }
// - flow: 강점 몰입 트랙 (타고난 강점을 극대화하는 4개 버킷리스트)
// - stretch: 밸런스 확장 트랙 (열등/미개발 기능을 부드럽게 채워주는 4개 성장 버킷리스트)

window.MINDLEVEL_STATS_META = [
  { key: 'insight', label: '통찰력', eng: 'Insight', color: '#7e61ff' },
  { key: 'action', label: '실행력', eng: 'Action', color: '#f97316' },
  { key: 'connection', label: '관계력', eng: 'Connection', color: '#2f67bd' },
  { key: 'resilience', label: '회복력', eng: 'Resilience', color: '#10a66a' }
];

window.MINDLEVEL_LEVELS = [
  { level: 1, minExp: 0, title: '자아 탐험가', badge: '🧭' },
  { level: 2, minExp: 60, title: '강점 개척자', badge: '⚡' },
  { level: 3, minExp: 140, title: '밸런스 마스터', badge: '✨' },
  { level: 4, minExp: 230, title: '자아 설계자', badge: '🔮' },
  { level: 5, minExp: 320, title: 'MINDLEVEL 각성자', badge: '👑' }
];

window.MINDLEVEL_ROADMAP = [
  {
    phase: 'Phase 2 · Q2 예정',
    tag: 'AI 코칭',
    title: 'AI 15분 마이크로 퀘스트 분해',
    desc: '거창한 버킷리스트를 내 성향에 맞는 하루 15분 단위 일일 행동 퀘스트로 자동 쪼개어 알림을 제공합니다.'
  },
  {
    phase: 'Phase 2 · Q3 예정',
    tag: '소셜 길드',
    title: '유형별 동류 길드 & 궁합 챌린지',
    desc: '같은 유형끼리 공감하는 동류 길드와 약점을 보완해 주는 시너지 궁합(예: ENFP×INTJ) 함께 깨기 챌린지.'
  },
  {
    phase: 'Phase 3 · Q4 예정',
    tag: '실행 커머스',
    title: '체험·원데이 클래스 원클릭 연동',
    desc: '추천받은 버킷리스트를 바로 실행할 수 있도록 큐레이션된 원데이 클래스·독서·여행 프로그램을 연결합니다.'
  },
  {
    phase: 'Phase 3 · 확장',
    tag: '성장 리포트',
    title: '분기별 자아 변화 트래킹 & B2B 팀 맵핑',
    desc: '3개월마다 재측정해 성향 비율과 4대 스탯의 성장 곡선을 비교하고, 기업·대학 팀 협업 리포트를 제공합니다.'
  }
];

window.MINDLEVEL_BUCKETS = {
  INTJ: {
    baseStats: { insight: 78, action: 68, connection: 44, resilience: 62 },
    flow: [
      { id: 'intj_f1', title: '나만의 1인 사이드 프로젝트 기획·출시하기', stat: 'action', exp: 45, boost: 10 },
      { id: 'intj_f2', title: '철학·전략·과학 분야 고전 5권 완독 및 서평 정리', stat: 'insight', exp: 40, boost: 9 },
      { id: 'intj_f3', title: '3년 장기 인생 로드맵 & 자산 포트폴리오 설계하기', stat: 'insight', exp: 40, boost: 8 },
      { id: 'intj_f4', title: '전문 분야 뉴스레터 또는 블로그 10편 연재하기', stat: 'action', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'intj_s1', title: '계획표 없이 즉흥 당일치기 근교 여행 떠나기', stat: 'resilience', exp: 45, boost: 11 },
      { id: 'intj_s2', title: '소중한 사람에게 감정과 고마움을 담은 손편지 쓰기', stat: 'connection', exp: 40, boost: 12 },
      { id: 'intj_s3', title: '완벽하지 않은 초안 상태로 먼저 공유하고 피드백 받기', stat: 'connection', exp: 35, boost: 10 },
      { id: 'intj_s4', title: '오감을 깨우는 도예·요리 등 손으로 만드는 원데이 클래스', stat: 'resilience', exp: 40, boost: 10 }
    ]
  },
  INTP: {
    baseStats: { insight: 82, action: 46, connection: 46, resilience: 58 },
    flow: [
      { id: 'intp_f1', title: '평소 궁금했던 주제를 깊이 파고드는 나만의 위키/노트 구축', stat: 'insight', exp: 40, boost: 9 },
      { id: 'intp_f2', title: '새로운 프로그래밍 언어 또는 AI 툴로 미니 자동화 만들기', stat: 'action', exp: 45, boost: 12 },
      { id: 'intp_f3', title: '우주·심리·역사 등 서로 다른 분야 책 3권 융합 에세이 쓰기', stat: 'insight', exp: 40, boost: 9 },
      { id: 'intp_f4', title: '관심 주제 온라인 스터디에서 나만의 관점 발표하기', stat: 'connection', exp: 35, boost: 9 }
    ],
    stretch: [
      { id: 'intp_s1', title: '미뤄둔 작은 아이디어 1개를 이번 주 안에 무조건 완성·공개', stat: 'action', exp: 50, boost: 14 },
      { id: 'intp_s2', title: '14일 연속 같은 시간 기상 & 15분 산책 루틴 완주하기', stat: 'resilience', exp: 45, boost: 12 },
      { id: 'intp_s3', title: '친구의 고민을 해결책 없이 오직 공감으로만 20분 들어주기', stat: 'connection', exp: 40, boost: 12 },
      { id: 'intp_s4', title: '디지털 디톡스 주말 보내며 아날로그 취미 즐기기', stat: 'resilience', exp: 35, boost: 10 }
    ]
  },
  ENTJ: {
    baseStats: { insight: 70, action: 84, connection: 60, resilience: 62 },
    flow: [
      { id: 'entj_f1', title: '관심 분야 커뮤니티·스터디 직접 개설해 3개월 운영하기', stat: 'connection', exp: 45, boost: 10 },
      { id: 'entj_f2', title: '올해 핵심 목표 1가지를 수치화해 90일 스프린트 달성', stat: 'action', exp: 45, boost: 9 },
      { id: 'entj_f3', title: '업계 리더·멘토 3명에게 커피챗 요청하고 인사이트 정리', stat: 'insight', exp: 40, boost: 9 },
      { id: 'entj_f4', title: '대중 앞에서 내 전문 주제로 15분 강연·세션 진행하기', stat: 'action', exp: 40, boost: 8 }
    ],
    stretch: [
      { id: 'entj_s1', title: '생산성 목표 없이 하루 종일 온전히 쉬는 "무목적 휴가" 보내기', stat: 'resilience', exp: 45, boost: 13 },
      { id: 'entj_s2', title: '일주일간 매일 팀원·가족에게 결과 아닌 "과정 칭찬" 건네기', stat: 'connection', exp: 40, boost: 12 },
      { id: 'entj_s3', title: '명상·요가 등 속도를 늦추고 내면 감정을 기록하는 7일 챌린지', stat: 'resilience', exp: 40, boost: 11 },
      { id: 'entj_s4', title: '다른 사람의 계획에 전적으로 맡기고 따라가는 여행 경험하기', stat: 'connection', exp: 35, boost: 10 }
    ]
  },
  ENTP: {
    baseStats: { insight: 76, action: 62, connection: 72, resilience: 56 },
    flow: [
      { id: 'entp_f1', title: '아이디어 해커톤·공모전에 팀을 꾸려 출전해 보기', stat: 'action', exp: 45, boost: 11 },
      { id: 'entp_f2', title: '새로운 분야(마술·스탠드업 코미디·디제잉 등) 원데이 도전', stat: 'insight', exp: 40, boost: 9 },
      { id: 'entp_f3', title: '서로 다른 직군 사람 5명을 모아 아이디어 살롱 호스팅하기', stat: 'connection', exp: 40, boost: 9 },
      { id: 'entp_f4', title: '유튜브 쇼츠 또는 팟캐스트로 내 생각 5편 실험 업로드', stat: 'action', exp: 35, boost: 9 }
    ],
    stretch: [
      { id: 'entp_s1', title: '벌려둔 프로젝트 중 단 하나만 골라 끝까지 완주하기', stat: 'action', exp: 50, boost: 14 },
      { id: 'entp_s2', title: '한 달 동안 매일 3줄 감사·감정 일기 빠짐없이 기록하기', stat: 'resilience', exp: 45, boost: 13 },
      { id: 'entp_s3', title: '토론에서 반박하지 않고 상대 입장을 100% 요약해 공감하기', stat: 'connection', exp: 40, boost: 11 },
      { id: 'entp_s4', title: '한 달 고정 지출·일정 캘린더를 꼼꼼히 정산해 보기', stat: 'resilience', exp: 35, boost: 10 }
    ]
  },
  INFJ: {
    baseStats: { insight: 82, action: 56, connection: 68, resilience: 52 },
    flow: [
      { id: 'infj_f1', title: '나의 가치관과 통찰을 담은 독립 에세이·브런치 북 집필하기', stat: 'insight', exp: 45, boost: 10 },
      { id: 'infj_f2', title: '진로·마음 멘토링 또는 의미 있는 정기 봉사활동 참여하기', stat: 'connection', exp: 40, boost: 10 },
      { id: 'infj_f3', title: '조용한 숲·바다로 2박 3일 혼자만의 사색 리트릿 떠나기', stat: 'resilience', exp: 40, boost: 11 },
      { id: 'infj_f4', title: '심리학·인문학 깊이 있는 독서 모임 참여해 시선 나누기', stat: 'insight', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'infj_s1', title: '무리한 부탁을 죄책감 없이 정중하게 거절해 보기 (3회)', stat: 'resilience', exp: 45, boost: 13 },
      { id: 'infj_s2', title: '머릿속 구상을 현실의 작은 실행(1주 프로젝트)으로 옮기기', stat: 'action', exp: 45, boost: 13 },
      { id: 'infj_s3', title: '몸을 쓰는 야외 액티비티(클라이밍·러닝·수영) 시작하기', stat: 'action', exp: 40, boost: 11 },
      { id: 'infj_s4', title: '서운했던 감정을 쌓아두지 않고 부드럽게 솔직히 말해보기', stat: 'connection', exp: 40, boost: 10 }
    ]
  },
  INFP: {
    baseStats: { insight: 76, action: 44, connection: 64, resilience: 50 },
    flow: [
      { id: 'infp_f1', title: '나만의 감성을 담은 독립출판물·일러스트·음악 작품 1편 완성', stat: 'insight', exp: 45, boost: 10 },
      { id: 'infp_f2', title: '필름 카메라 들고 계절의 풍경을 기록하는 나만의 사진전 만들기', stat: 'resilience', exp: 40, boost: 10 },
      { id: 'infp_f3', title: '내가 사랑하는 영화·책 10편의 아카이브 노트 제작하기', stat: 'insight', exp: 35, boost: 9 },
      { id: 'infp_f4', title: '마음이 통하는 소규모 창작·글쓰기 모임에 참여하기', stat: 'connection', exp: 35, boost: 9 }
    ],
    stretch: [
      { id: 'infp_s1', title: '21일 동안 매일 15분 타임박싱으로 목표 하나 끝내기', stat: 'action', exp: 50, boost: 15 },
      { id: 'infp_s2', title: '한 달 예산표 작성하고 실제 지출 정산 완료하기', stat: 'action', exp: 40, boost: 12 },
      { id: 'infp_s3', title: '내 작업물을 온라인에 공개하고 피드백을 성장 자료로 받기', stat: 'resilience', exp: 45, boost: 13 },
      { id: 'infp_s4', title: '갈등 상황에서 피하지 않고 내가 원하는 바를 차분히 말하기', stat: 'connection', exp: 40, boost: 11 }
    ]
  },
  ENFJ: {
    baseStats: { insight: 68, action: 70, connection: 86, resilience: 54 },
    flow: [
      { id: 'enfj_f1', title: '사람들의 성장을 돕는 워크숍·독서모임 리더로 활약하기', stat: 'connection', exp: 45, boost: 9 },
      { id: 'enfj_f2', title: '사회적 가치를 만드는 펀딩·캠페인 또는 재능기부 참여하기', stat: 'action', exp: 40, boost: 10 },
      { id: 'enfj_f3', title: '나에게 영감을 준 사람 5명을 인터뷰해 콘텐츠로 기록하기', stat: 'insight', exp: 40, boost: 10 },
      { id: 'enfj_f4', title: '후배·주니어를 위한 커리어 멘토링 세션 열어보기', stat: 'connection', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'enfj_s1', title: '아무 연락도 받지 않고 오직 나만을 위한 "혼자 호캉스/휴식일"', stat: 'resilience', exp: 45, boost: 14 },
      { id: 'enfj_s2', title: '타인의 시선 신경 쓰지 않고 온전히 내가 하고 싶은 취미 시작', stat: 'resilience', exp: 40, boost: 12 },
      { id: 'enfj_s3', title: '감정을 배제하고 데이터·수치로만 의사결정해 보는 연습', stat: 'insight', exp: 40, boost: 11 },
      { id: 'enfj_s4', title: '이번 달 일정 중 남을 위한 약속 2개를 비워 나에게 선물하기', stat: 'resilience', exp: 35, boost: 11 }
    ]
  },
  ENFP: {
    baseStats: { insight: 74, action: 56, connection: 82, resilience: 56 },
    flow: [
      { id: 'enfp_f1', title: '낯선 도시에서 한 달 살기 또는 해외 로컬 문화 체험 여행', stat: 'connection', exp: 45, boost: 10 },
      { id: 'enfp_f2', title: '내 취향과 스토리가 담긴 브랜드·콘텐츠 채널 개설하기', stat: 'insight', exp: 45, boost: 10 },
      { id: 'enfp_f3', title: '즉흥 연극·댄스·버스킹 등 에너지가 터지는 무대 경험하기', stat: 'action', exp: 40, boost: 10 },
      { id: 'enfp_f4', title: '다양한 분야의 친구들을 연결하는 홈파티·네트워킹 열기', stat: 'connection', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'enfp_s1', title: '매일 아침 10분 투두리스트 작성하고 30일 연속 달성하기', stat: 'action', exp: 50, boost: 15 },
      { id: 'enfp_s2', title: '중단했던 취미나 프로젝트 1개를 다시 꺼내 끝까지 완성하기', stat: 'action', exp: 45, boost: 13 },
      { id: 'enfp_s3', title: '주말 하루는 약속 없이 조용히 명상·독서로 에너지 충전하기', stat: 'resilience', exp: 40, boost: 12 },
      { id: 'enfp_s4', title: '한 달 소비 패턴을 가계부 앱으로 꼼꼼히 정리해 보기', stat: 'resilience', exp: 35, boost: 10 }
    ]
  },
  ISTJ: {
    baseStats: { insight: 60, action: 84, connection: 52, resilience: 72 },
    flow: [
      { id: 'istj_f1', title: '하프 마라톤 또는 바디프로필 등 체계적 12주 체력 챌린지', stat: 'action', exp: 45, boost: 9 },
      { id: 'istj_f2', title: '전문 자격증 1개 취득하고 실무 노하우 매뉴얼 정리하기', stat: 'insight', exp: 45, boost: 10 },
      { id: 'istj_f3', title: '5년 재무 목표 및 자동 저축·투자 시스템 완벽 구축하기', stat: 'action', exp: 40, boost: 8 },
      { id: 'istj_f4', title: '역사 유적지·박물관 테마 여행 코스 완주하기', stat: 'insight', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'istj_s1', title: '세부 일정표 없이 기차표만 끊고 떠나는 자유 여행 도전', stat: 'resilience', exp: 45, boost: 11 },
      { id: 'istj_s2', title: '드로잉·즉흥 글쓰기 등 정답 없는 예술 원데이 클래스 체험', stat: 'insight', exp: 40, boost: 12 },
      { id: 'istj_s3', title: '가족·연인에게 평소 못했던 따뜻한 속마음 직접 전하기', stat: 'connection', exp: 40, boost: 13 },
      { id: 'istj_s4', title: '익숙한 방식 대신 전혀 새로운 툴·작업 방식 1주일 실험하기', stat: 'insight', exp: 35, boost: 10 }
    ]
  },
  ISFJ: {
    baseStats: { insight: 58, action: 72, connection: 76, resilience: 62 },
    flow: [
      { id: 'isfj_f1', title: '사랑하는 사람들과 함께하는 가족·친구 추억 포토북 제작', stat: 'connection', exp: 40, boost: 9 },
      { id: 'isfj_f2', title: '베이킹·플라워·가죽공예 등 정성스러운 핸드메이드 선물 만들기', stat: 'action', exp: 40, boost: 9 },
      { id: 'isfj_f3', title: '내 공간을 가장 편안하게 가꾸는 홈 인테리어 프로젝트 완성', stat: 'resilience', exp: 40, boost: 10 },
      { id: 'isfj_f4', title: '지역 사회나 유기동물 보호소 정기 봉사 참여하기', stat: 'connection', exp: 35, boost: 9 }
    ],
    stretch: [
      { id: 'isfj_s1', title: '오직 나 자신만을 위한 버킷리스트 1개를 혼자 실행해 보기', stat: 'resilience', exp: 45, boost: 13 },
      { id: 'isfj_s2', title: '내가 해낸 성과와 강점을 포트폴리오로 정리해 당당히 공유', stat: 'action', exp: 45, boost: 11 },
      { id: 'isfj_s3', title: '새로운 모임이나 클래스에 지인 없이 혼자 신청해 참석하기', stat: 'insight', exp: 40, boost: 12 },
      { id: 'isfj_s4', title: '부담스러운 부탁을 부드럽게 거절하고 나만의 시간 지키기', stat: 'resilience', exp: 40, boost: 12 }
    ]
  },
  ESTJ: {
    baseStats: { insight: 58, action: 86, connection: 68, resilience: 68 },
    flow: [
      { id: 'estj_f1', title: '사내·동호회 대형 프로젝트나 모임을 성공적으로 총괄하기', stat: 'action', exp: 45, boost: 9 },
      { id: 'estj_f2', title: '비즈니스·경제·리더십 실전 도서 10권 읽고 실무 적용하기', stat: 'insight', exp: 40, boost: 10 },
      { id: 'estj_f3', title: '골프·테니스 등 목표 기록을 갱신하는 스포츠 마스터하기', stat: 'action', exp: 40, boost: 8 },
      { id: 'estj_f4', title: '1년 단위 자산·커리어·건강 통합 대시보드 운영하기', stat: 'resilience', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'estj_s1', title: '누군가의 이야기를 조언 없이 끝까지 공감하며 들어주기', stat: 'connection', exp: 45, boost: 12 },
      { id: 'estj_s2', title: '효율과 성과를 잊고 자연 속에서 멍때리는 힐링 캠핑 떠나기', stat: 'resilience', exp: 40, boost: 12 },
      { id: 'estj_s3', title: '미술관·오페라·시집 등 감성적 예술 작품 깊이 감상하기', stat: 'insight', exp: 40, boost: 12 },
      { id: 'estj_s4', title: '주변 사람의 방식을 존중하며 모든 결정을 위임해 보기', stat: 'connection', exp: 35, boost: 10 }
    ]
  },
  ESFJ: {
    baseStats: { insight: 54, action: 72, connection: 88, resilience: 60 },
    flow: [
      { id: 'esfj_f1', title: '소중한 지인들을 초대해 테마가 있는 홈파티·피크닉 열기', stat: 'connection', exp: 40, boost: 8 },
      { id: 'esfj_f2', title: '요리·와인·호스피탈리티 클래스 수료하고 사람들과 나누기', stat: 'action', exp: 40, boost: 9 },
      { id: 'esfj_f3', title: '가족·친구와 함께 떠나는 완벽한 단체 효도/우정 여행 기획', stat: 'connection', exp: 45, boost: 9 },
      { id: 'esfj_f4', title: '취미 동호회 운영진으로 활동하며 따뜻한 커뮤니티 만들기', stat: 'action', exp: 35, boost: 9 }
    ],
    stretch: [
      { id: 'esfj_s1', title: '혼자 카페·영화·여행을 즐기는 "나만의 솔로 데이트" 도전', stat: 'resilience', exp: 45, boost: 13 },
      { id: 'esfj_s2', title: '다른 사람 눈치 보지 않고 나의 솔직한 의견 분명히 말하기', stat: 'insight', exp: 45, boost: 13 },
      { id: 'esfj_s3', title: '감정이 흔들릴 때 객관적 사실 3가지를 노트에 정리해 보기', stat: 'insight', exp: 40, boost: 12 },
      { id: 'esfj_s4', title: '한 주간 남 챙기기 대신 내 건강·수면 루틴을 1순위로 두기', stat: 'resilience', exp: 40, boost: 12 }
    ]
  },
  ISTP: {
    baseStats: { insight: 68, action: 76, connection: 46, resilience: 72 },
    flow: [
      { id: 'istp_f1', title: '바이크·서핑·클라이밍·스쿠버다이빙 등 익스트림 스포츠 도전', stat: 'action', exp: 45, boost: 10 },
      { id: 'istp_f2', title: '목공·가죽·커스텀 키보드·DIY 가구 내 손으로 직접 제작', stat: 'action', exp: 45, boost: 10 },
      { id: 'istp_f3', title: '드론·카메라·코딩 등 새로운 장비·기술 하나 마스터하기', stat: 'insight', exp: 40, boost: 9 },
      { id: 'istp_f4', title: '전국 숨은 드라이브 코스·차박 명소 나만의 지도 완성하기', stat: 'resilience', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'istp_s1', title: '1년 뒤의 나에게 보내는 구체적인 미래 계획 편지 쓰기', stat: 'insight', exp: 45, boost: 12 },
      { id: 'istp_s2', title: '가까운 가족·친구에게 먼저 안부 전화하고 따뜻한 말 건네기', stat: 'connection', exp: 45, boost: 14 },
      { id: 'istp_s3', title: '팀 스포츠나 협동 프로젝트에 참여해 함께 호흡 맞춰보기', stat: 'connection', exp: 40, boost: 12 },
      { id: 'istp_s4', title: '오늘 느낀 감정을 단어 3개로 표현하는 7일 감정 로그 쓰기', stat: 'resilience', exp: 35, boost: 10 }
    ]
  },
  ISFP: {
    baseStats: { insight: 64, action: 54, connection: 66, resilience: 60 },
    flow: [
      { id: 'isfp_f1', title: '나만의 취향을 담은 사진집·브이로그·감성 SNS 아카이브', stat: 'insight', exp: 40, boost: 10 },
      { id: 'isfp_f2', title: '유화·도예·조향·플라워 등 감각을 깨우는 예술 클래스 완주', stat: 'resilience', exp: 40, boost: 10 },
      { id: 'isfp_f3', title: '자연 풍경이 아름다운 소도시로 감성 슬로우 트립 떠나기', stat: 'resilience', exp: 40, boost: 10 },
      { id: 'isfp_f4', title: '나만의 시그니처 패션·공간 스타일링 룩북 완성하기', stat: 'action', exp: 35, boost: 9 }
    ],
    stretch: [
      { id: 'isfp_s1', title: '30일 동안 작은 목표 하나를 정해 마감일 지켜 완수하기', stat: 'action', exp: 50, boost: 15 },
      { id: 'isfp_s2', title: '내 작품이나 재능을 마켓·온라인에 직접 선보여 판매해 보기', stat: 'action', exp: 45, boost: 13 },
      { id: 'isfp_s3', title: '불편한 상황에서 참지 않고 나의 기준을 부드럽게 표현하기', stat: 'connection', exp: 40, boost: 11 },
      { id: 'isfp_s4', title: '올해 이루고 싶은 장기 목표 3가지를 구체적 숫자로 적어두기', stat: 'insight', exp: 35, boost: 10 }
    ]
  },
  ESTP: {
    baseStats: { insight: 56, action: 86, connection: 76, resilience: 70 },
    flow: [
      { id: 'estp_f1', title: '스카이다이빙·패러글라이딩·서핑 등 짜릿한 액티비티 정복', stat: 'action', exp: 45, boost: 9 },
      { id: 'estp_f2', title: '플리마켓·팝업스토어·소규모 비즈니스를 직접 기획해 매출 내기', stat: 'action', exp: 45, boost: 9 },
      { id: 'estp_f3', title: '새로운 스포츠 대회나 러닝 크루에 참여해 기록 세우기', stat: 'connection', exp: 40, boost: 9 },
      { id: 'estp_f4', title: '전 세계 핫플레이스·로컬 페스티벌 직접 발로 뛰며 탐험하기', stat: 'resilience', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'estp_s1', title: '조용한 서점에서 철학·인문 책 1권을 끝까지 완독해 보기', stat: 'insight', exp: 45, boost: 14 },
      { id: 'estp_s2', title: '충동 소비를 멈추고 3개월 장기 저축·투자 계획 실천하기', stat: 'resilience', exp: 45, boost: 12 },
      { id: 'estp_s3', title: '하루 10분 스마트폰 끄고 명상·사색하는 14일 챌린지', stat: 'insight', exp: 40, boost: 12 },
      { id: 'estp_s4', title: '가까운 사람의 속마음을 진지하게 듣고 진심 어린 편지 쓰기', stat: 'connection', exp: 40, boost: 10 }
    ]
  },
  ESFP: {
    baseStats: { insight: 52, action: 68, connection: 88, resilience: 64 },
    flow: [
      { id: 'esfp_f1', title: '뮤직 페스티벌·공연·전시회 10곳 투어하며 생생한 리뷰 기록', stat: 'connection', exp: 40, boost: 8 },
      { id: 'esfp_f2', title: '유튜브·인스타 릴스 등 내 매력을 발산하는 크리에이터 도전', stat: 'action', exp: 45, boost: 10 },
      { id: 'esfp_f3', title: '퍼스널 컬러·스타일링·메이크업·댄스 클래스로 매력 업그레이드', stat: 'resilience', exp: 40, boost: 9 },
      { id: 'esfp_f4', title: '친구들과 잊지 못할 인생샷·테마 여행 프로젝트 기획하기', stat: 'connection', exp: 35, boost: 8 }
    ],
    stretch: [
      { id: 'esfp_s1', title: '재미없지만 중요한 장기 목표(자격증·저축) 30일 루틴 완주', stat: 'action', exp: 50, boost: 14 },
      { id: 'esfp_s2', title: '혼자만의 조용한 사색 여행을 떠나 내면의 목소리 기록하기', stat: 'insight', exp: 45, boost: 14 },
      { id: 'esfp_s3', title: '한 달 지출·예산표를 작성해 미래를 위한 비상금 모으기', stat: 'resilience', exp: 40, boost: 12 },
      { id: 'esfp_s4', title: '깊이 있는 비문학·심리 도서 2권 읽고 핵심 내용 요약하기', stat: 'insight', exp: 40, boost: 12 }
    ]
  }
};
