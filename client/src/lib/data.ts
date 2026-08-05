// ============================================================
// XSBD Website - Site Data
// Design: Cobalt Command — dark corporate tech aesthetic
// ============================================================

export const PRODUCTS = [
  {
    id: "nexus-engine",
    name: "Nexus Engine",
    tagline: "차세대 게임 엔진 프레임워크",
    description: "XSBD가 자체 개발한 고성능 게임 엔진. 실시간 레이트레이싱과 물리 기반 렌더링을 지원하며, 팀 협업에 최적화된 워크플로우를 제공합니다.",
    version: "v3.2.1",
    category: "Engine",
    features: ["실시간 레이트레이싱", "물리 기반 렌더링", "멀티플레이어 네트워크", "AI 내비게이션", "크로스 플랫폼"],
    stats: { performance: 98, stability: 95, scalability: 92 },
    badge: "FLAGSHIP",
    color: "cobalt",
  },
  {
    id: "forge-toolkit",
    name: "Forge Toolkit",
    tagline: "게임 에셋 파이프라인 자동화",
    description: "3D 모델링부터 텍스처 최적화까지, 게임 에셋 제작 파이프라인을 자동화하는 통합 툴킷. CI/CD 통합으로 팀 생산성을 극대화합니다.",
    version: "v2.1.0",
    category: "Tools",
    features: ["에셋 자동 최적화", "CI/CD 파이프라인", "버전 관리 통합", "배치 처리", "클라우드 동기화"],
    stats: { performance: 94, stability: 97, scalability: 89 },
    badge: "POPULAR",
    color: "silver",
  },
  {
    id: "arena-sdk",
    name: "Arena SDK",
    tagline: "멀티플레이어 게임 개발 키트",
    description: "경쟁형 멀티플레이어 게임 개발을 위한 완전한 SDK. 매치메이킹, 리더보드, 실시간 동기화를 즉시 구현할 수 있습니다.",
    version: "v1.8.3",
    category: "SDK",
    features: ["매치메이킹 시스템", "실시간 동기화", "리더보드 API", "안티치트 모듈", "분석 대시보드"],
    stats: { performance: 91, stability: 93, scalability: 96 },
    badge: "NEW",
    color: "cobalt",
  },
];

export const COMPARISON_FEATURES = [
  { feature: "실시간 레이트레이싱", nexus: true, forge: false, arena: false },
  { feature: "물리 기반 렌더링", nexus: true, forge: true, arena: false },
  { feature: "멀티플레이어 지원", nexus: true, forge: false, arena: true },
  { feature: "에셋 파이프라인", nexus: false, forge: true, arena: false },
  { feature: "CI/CD 통합", nexus: false, forge: true, arena: false },
  { feature: "매치메이킹", nexus: false, forge: false, arena: true },
  { feature: "크로스 플랫폼", nexus: true, forge: true, arena: true },
  { feature: "클라우드 동기화", nexus: false, forge: true, arena: true },
  { feature: "분석 대시보드", nexus: true, forge: false, arena: true },
  { feature: "AI 내비게이션", nexus: true, forge: false, arena: false },
];

export const CASE_STUDIES = [
  {
    id: "project-echo",
    title: "Project Echo",
    subtitle: "오픈 월드 RPG 개발 사례",
    description: "Nexus Engine을 활용해 100시간 이상의 오픈 월드 RPG를 18개월 만에 완성한 사례. 팀 규모 12명, 최종 성과물 Steam 출시.",
    challenge: "방대한 오픈 월드 환경에서 60fps 유지와 동적 날씨 시스템 구현이 핵심 과제였습니다.",
    solution: "Nexus Engine의 LOD 시스템과 청크 기반 스트리밍을 활용해 메모리 사용량을 40% 절감했습니다.",
    result: "출시 첫 주 5,000+ 다운로드, 평균 평점 4.7/5.0 달성.",
    team: "12명",
    duration: "18개월",
    platform: "PC / Steam",
    tags: ["RPG", "오픈 월드", "Nexus Engine"],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
    author: "김민준",
    authorRole: "Lead Developer",
  },
  {
    id: "project-vortex",
    title: "Project Vortex",
    subtitle: "실시간 전략 게임 멀티플레이어",
    description: "Arena SDK를 기반으로 구축된 100인 동시 접속 실시간 전략 게임. 서버 지연 시간 20ms 이하 달성.",
    challenge: "100명 동시 접속 시 게임 상태 동기화와 공정한 매치메이킹 알고리즘 구현이 필요했습니다.",
    solution: "Arena SDK의 예측 기반 동기화와 ELO 변형 매치메이킹 알고리즘을 커스터마이징했습니다.",
    result: "베타 테스트 2주 만에 1,200명 등록, 평균 세션 시간 45분.",
    team: "8명",
    duration: "12개월",
    platform: "PC / 웹",
    tags: ["RTS", "멀티플레이어", "Arena SDK"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    author: "이서연",
    authorRole: "Network Engineer",
  },
  {
    id: "project-phantom",
    title: "Project Phantom",
    subtitle: "인디 공포 게임 에셋 파이프라인",
    description: "Forge Toolkit으로 에셋 제작 시간을 60% 단축한 인디 공포 게임 개발 사례. 소규모 팀의 생산성 혁신.",
    challenge: "4명의 소규모 팀이 AAA급 비주얼 품질을 유지하면서 6개월 내 출시해야 했습니다.",
    solution: "Forge Toolkit의 자동 LOD 생성과 텍스처 압축 파이프라인으로 에셋 작업 시간을 대폭 단축했습니다.",
    result: "예정보다 2주 일찍 출시, 인디 게임 페스티벌 우수상 수상.",
    team: "4명",
    duration: "6개월",
    platform: "PC / 콘솔",
    tags: ["공포", "인디", "Forge Toolkit"],
    image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&q=80",
    author: "박지호",
    authorRole: "Art Director",
  },
  {
    id: "project-nova",
    title: "Project Nova",
    subtitle: "VR 교육 시뮬레이션",
    description: "교육 기관과 협력해 개발한 VR 기반 역사 체험 시뮬레이션. Nexus Engine의 VR 모듈 활용.",
    challenge: "VR 환경에서 90fps 유지와 멀미 최소화를 위한 렌더링 최적화가 핵심이었습니다.",
    solution: "Nexus Engine의 Foveated Rendering과 비동기 타임워프 기술을 적용해 VR 성능을 최적화했습니다.",
    result: "3개 교육 기관 도입, 학생 만족도 92% 달성.",
    team: "6명",
    duration: "9개월",
    platform: "VR (Meta Quest / PC VR)",
    tags: ["VR", "교육", "시뮬레이션"],
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80",
    author: "최수아",
    authorRole: "VR Specialist",
  },
];

export const INSIGHTS = [
  {
    id: "1",
    title: "게임 엔진 아키텍처의 미래: ECS 패턴과 데이터 지향 설계",
    excerpt: "Entity-Component-System 패턴이 현대 게임 엔진 설계에 미치는 영향과 XSBD Nexus Engine에서의 구현 사례를 분석합니다.",
    content: `게임 엔진 개발의 패러다임이 변화하고 있습니다. 전통적인 객체 지향 설계에서 데이터 지향 설계(Data-Oriented Design)로의 전환은 단순한 유행이 아닌, 현대 하드웨어 아키텍처에 대한 깊은 이해에서 비롯된 필연적 변화입니다.

## ECS 패턴의 핵심 원리

Entity-Component-System(ECS) 패턴은 게임 오브젝트를 세 가지 요소로 분리합니다. Entity는 단순한 식별자이며, Component는 순수 데이터를, System은 로직을 담당합니다. 이 분리는 캐시 효율성을 극적으로 향상시킵니다.

## XSBD Nexus Engine에서의 구현

Nexus Engine v3.0에서 우리는 전통적인 GameObject 계층 구조를 ECS 기반으로 완전히 재설계했습니다. 결과는 놀라웠습니다: 동일한 씬에서 엔티티 처리 속도가 기존 대비 340% 향상되었습니다.

## 실제 성능 데이터

10,000개의 동적 엔티티를 처리하는 벤치마크에서 기존 아키텍처는 프레임당 8.3ms를 소비했지만, ECS 기반 구현은 2.1ms로 줄었습니다. 이는 멀티코어 CPU 활용도를 12%에서 87%로 끌어올린 결과입니다.`,
    author: "김민준",
    authorRole: "Lead Developer",
    authorAvatar: "KM",
    date: "2026-06-15",
    readTime: "8분",
    category: "기술",
    tags: ["ECS", "게임 엔진", "아키텍처", "성능 최적화"],
    featured: true,
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
  },
  {
    id: "2",
    title: "멀티플레이어 게임의 네트워크 동기화: 예측과 보정의 기술",
    excerpt: "클라이언트 예측, 서버 권위, 그리고 지연 보정 알고리즘을 통해 부드러운 멀티플레이어 경험을 구현하는 방법을 탐구합니다.",
    content: `멀티플레이어 게임 개발에서 가장 어려운 과제 중 하나는 네트워크 지연(latency)을 플레이어가 인식하지 못하도록 숨기는 것입니다.

## 클라이언트 예측의 원리

클라이언트 예측(Client-Side Prediction)은 플레이어의 입력을 서버 응답을 기다리지 않고 즉시 로컬에서 처리합니다. 이를 통해 입력 지연을 0에 가깝게 만들 수 있습니다.

## 서버 권위 모델

서버는 항상 최종 진실(Source of Truth)입니다. 클라이언트의 예측이 서버 상태와 다를 경우, 부드러운 보정(Reconciliation)을 통해 불일치를 해소합니다.`,
    author: "이서연",
    authorRole: "Network Engineer",
    authorAvatar: "LS",
    date: "2026-05-28",
    readTime: "12분",
    category: "기술",
    tags: ["네트워킹", "멀티플레이어", "지연 보정"],
    featured: false,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  },
  {
    id: "3",
    title: "인디 게임 스튜디오의 에셋 파이프라인 최적화 전략",
    excerpt: "소규모 팀이 대형 스튜디오 수준의 에셋 품질을 유지하면서 생산성을 극대화하는 실전 전략을 공유합니다.",
    content: `인디 게임 개발에서 에셋 파이프라인은 종종 간과되는 영역입니다. 하지만 효율적인 파이프라인은 팀의 생산성을 2-3배 향상시킬 수 있습니다.

## 자동화의 핵심

반복적인 작업을 자동화하는 것이 첫 번째 단계입니다. 텍스처 압축, LOD 생성, 에셋 유효성 검사 등은 모두 자동화 가능합니다.

## Forge Toolkit 활용 사례

Forge Toolkit을 활용한 팀들은 평균적으로 에셋 처리 시간을 60% 단축했습니다. 특히 배치 처리 기능은 수백 개의 에셋을 한 번에 처리할 수 있게 해줍니다.`,
    author: "박지호",
    authorRole: "Art Director",
    authorAvatar: "PJ",
    date: "2026-05-10",
    readTime: "6분",
    category: "워크플로우",
    tags: ["에셋 파이프라인", "자동화", "인디 개발"],
    featured: false,
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80",
  },
  {
    id: "4",
    title: "VR 게임 개발의 성능 최적화: 90fps의 벽을 넘어서",
    excerpt: "VR 환경에서 안정적인 90fps를 달성하기 위한 렌더링 최적화 기법과 멀미 방지 설계 원칙을 다룹니다.",
    content: `VR 게임 개발에서 90fps는 선택이 아닌 필수입니다. 프레임 드롭은 즉각적인 멀미로 이어지며, 이는 사용자 경험을 완전히 망칩니다.

## Foveated Rendering

시선 추적 기반 Foveated Rendering은 사용자가 실제로 보는 영역만 고해상도로 렌더링하고 주변부는 저해상도로 처리합니다. 이를 통해 렌더링 부하를 40-60% 줄일 수 있습니다.

## 비동기 타임워프

ATW(Asynchronous TimeWarp)는 마지막 렌더링된 프레임을 현재 헤드 위치에 맞게 변형하여 지연을 숨깁니다. Nexus Engine은 이를 하드웨어 수준에서 지원합니다.`,
    author: "최수아",
    authorRole: "VR Specialist",
    authorAvatar: "CS",
    date: "2026-04-22",
    readTime: "10분",
    category: "VR/AR",
    tags: ["VR", "성능 최적화", "렌더링"],
    featured: true,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80",
  },
  {
    id: "5",
    title: "게임 AI의 진화: 행동 트리에서 강화학습까지",
    excerpt: "전통적인 행동 트리 AI에서 머신러닝 기반 NPC 행동까지, 게임 AI 기술의 발전 방향을 조망합니다.",
    content: `게임 AI는 단순한 유한 상태 기계(FSM)에서 시작해 행동 트리, 그리고 이제는 강화학습까지 진화했습니다.

## 행동 트리의 한계

행동 트리는 복잡한 NPC 행동을 구조화하는 데 효과적이지만, 예측 불가능한 상황에 대한 적응력이 부족합니다.

## 강화학습의 가능성

강화학습을 통해 NPC가 플레이어의 전략에 적응하고 학습하는 것이 가능해졌습니다. Nexus Engine의 AI 모듈은 이를 지원합니다.`,
    author: "정우진",
    authorRole: "AI Researcher",
    authorAvatar: "JW",
    date: "2026-04-05",
    readTime: "9분",
    category: "AI",
    tags: ["게임 AI", "강화학습", "NPC"],
    featured: false,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
  },
  {
    id: "6",
    title: "XSBD 2026 연간 보고서: 성장과 혁신의 한 해",
    excerpt: "2026년 XSBD의 주요 성과, 출시 프로젝트, 기술 발전, 그리고 2027년 로드맵을 공개합니다.",
    content: `2026년은 XSBD에게 중요한 전환점이었습니다. 총 7개의 프로젝트를 완성하고, 3개의 주요 기술 도구를 오픈소스로 공개했습니다.

## 주요 성과

- 완성 프로젝트: 7개
- 오픈소스 공개: 3개 도구
- 신규 멤버: 15명
- 수상: 2개 게임 페스티벌

## 2027년 로드맵

Nexus Engine v4.0 출시, Arena SDK 모바일 지원, 그리고 글로벌 게임 잼 개최를 계획하고 있습니다.`,
    author: "XSBD 편집팀",
    authorRole: "Editorial",
    authorAvatar: "XB",
    date: "2026-03-15",
    readTime: "5분",
    category: "동아리 소식",
    tags: ["연간 보고서", "성과", "로드맵"],
    featured: false,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  },
];

export const PRESS_RELEASES = [
  {
    id: "pr-1",
    title: "XSBD, Nexus Engine v3.2 출시 — 실시간 레이트레이싱 지원 강화",
    date: "2026-06-01",
    source: "XSBD 공식 발표",
    excerpt: "XSBD가 Nexus Engine의 최신 버전을 출시했습니다. 이번 업데이트에서는 실시간 레이트레이싱 성능이 40% 향상되었습니다.",
    downloadUrl: "#",
    type: "press",
  },
  {
    id: "pr-2",
    title: "XSBD, 전국 대학 게임 개발 경진대회 최우수상 수상",
    date: "2026-05-15",
    source: "한국게임개발협회",
    excerpt: "XSBD의 Project Echo가 전국 대학 게임 개발 경진대회에서 최우수상을 수상했습니다.",
    downloadUrl: "#",
    type: "award",
  },
  {
    id: "pr-3",
    title: "XSBD Arena SDK, 오픈소스 공개 발표",
    date: "2026-04-10",
    source: "XSBD 공식 발표",
    excerpt: "XSBD가 Arena SDK의 핵심 모듈을 MIT 라이선스로 오픈소스 공개한다고 발표했습니다.",
    downloadUrl: "#",
    type: "press",
  },
  {
    id: "pr-4",
    title: "XSBD, 국내 게임 스타트업 3곳과 기술 협력 MOU 체결",
    date: "2026-03-20",
    source: "XSBD 공식 발표",
    excerpt: "XSBD가 국내 유망 게임 스타트업 3곳과 기술 협력 양해각서를 체결했습니다.",
    downloadUrl: "#",
    type: "partnership",
  },
];

export const REPORTS = [
  {
    id: "r-1",
    title: "XSBD 2026 연간 기술 보고서",
    description: "2026년 XSBD의 기술 발전, 프로젝트 성과, 그리고 2027년 기술 로드맵을 담은 종합 보고서입니다.",
    date: "2026-03-01",
    pages: 48,
    size: "4.2 MB",
    type: "annual",
    downloadUrl: "#",
  },
  {
    id: "r-2",
    title: "게임 엔진 기술 백서: Nexus Engine 아키텍처",
    description: "Nexus Engine의 내부 아키텍처, ECS 시스템, 렌더링 파이프라인에 대한 심층 기술 문서입니다.",
    date: "2026-05-15",
    pages: 32,
    size: "2.8 MB",
    type: "whitepaper",
    downloadUrl: "#",
  },
  {
    id: "r-3",
    title: "인디 게임 개발 생태계 현황 분석 2026",
    description: "국내 인디 게임 개발 생태계의 현황과 트렌드를 분석한 시장 조사 보고서입니다.",
    date: "2026-04-20",
    pages: 24,
    size: "1.9 MB",
    type: "market",
    downloadUrl: "#",
  },
];

export const TEAM_MEMBERS = [
  { name: "김민준", role: "Lead Developer", avatar: "KM", expertise: ["Nexus Engine", "C++", "렌더링"] },
  { name: "이서연", role: "Network Engineer", avatar: "LS", expertise: ["Arena SDK", "네트워킹", "서버"] },
  { name: "박지호", role: "Art Director", avatar: "PJ", expertise: ["Forge Toolkit", "3D 아트", "UI/UX"] },
  { name: "최수아", role: "VR Specialist", avatar: "CS", expertise: ["VR/AR", "최적화", "Unity"] },
  { name: "정우진", role: "AI Researcher", avatar: "JW", expertise: ["게임 AI", "ML", "Python"] },
  { name: "한도현", role: "Game Designer", avatar: "HD", expertise: ["레벨 디자인", "시스템 설계", "밸런싱"] },
];

export const NAV_ITEMS = [
  { label: "제품", href: "/products" },
  { label: "사례 연구", href: "/case-studies" },
  { label: "인사이트", href: "/insights" },
  { label: "투자자/언론", href: "/investor" },
  { label: "Test", href: "/test" },
  { label: "Portfolio", href: "/portfolio" },

];

export const STATS = [
  { value: "7+", label: "완성 프로젝트" },
  { value: "3", label: "자체 개발 도구" },
  { value: "50+", label: "동아리 멤버" },
  { value: "2", label: "수상 경력" },
];

export const INVESTOR_INFO = {
  about: "XSBD는 차세대 게임 경험을 설계하는 게임 개발 동아리입니다. 혁신적인 기술과 창의적 비전으로 디지털 세계를 재정의합니다.",
  contact: "contact@xsbd.dev",
};
