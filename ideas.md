# XSBD 웹사이트 디자인 아이디어

## 세 가지 스타일 방향

### 1. Obsidian Forge
**테마:** 용광로에서 단련된 강철처럼, 어둠 속에서 빛나는 기술의 정수
**확률:** 0.07

### 2. Cobalt Command
**테마:** 군사적 정밀함과 코발트 블루의 냉정한 권위가 교차하는 기업 기술 미학
**확률:** 0.08

### 3. Monolith Signal
**테마:** 거대한 모노리스 구조물처럼 묵직하고 압도적인 존재감, 실버 라인이 신호처럼 흐르는 디지털 아키텍처
**확률:** 0.04

---

## 선택된 방향: **Cobalt Command**

### Design Movement
Corporate Tech Brutalism — 기업의 신뢰성과 게임 개발의 혁신성을 결합한 냉정하고 권위 있는 미학. 미니멀리즘의 정밀함 위에 코발트의 강렬함을 얹는다.

### Core Principles
1. **Asymmetric Authority** — 중앙 정렬을 피하고, 좌측 앵커 레이아웃과 대각선 분할로 역동성 창출
2. **Chromatic Discipline** — 코발트 블루(#1A56DB), 차콜(#1C2333), 실버(#94A3B8) 세 색상만으로 모든 계층 구조 표현
3. **Precision Typography** — 헤드라인은 굵고 압도적으로, 본문은 정밀하고 읽기 쉽게
4. **Signal Motion** — 애니메이션은 데이터 신호처럼 빠르고 목적 있게

### Color Philosophy
- **Cobalt Blue (#1A56DB / oklch(0.45 0.22 264))** — 주 액션, 강조, 신뢰의 색
- **Deep Charcoal (#0D1117 / oklch(0.10 0.01 264))** — 주 배경, 깊이와 권위
- **Mid Charcoal (#1C2333 / oklch(0.18 0.015 264))** — 카드, 섹션 배경
- **Silver (#94A3B8 / oklch(0.65 0.02 264))** — 보조 텍스트, 구분선, 미묘한 강조
- **Bright Silver (#E2E8F0 / oklch(0.92 0.01 264))** — 주 텍스트 (다크 배경 위)
- **Cobalt Glow (#3B82F6 / oklch(0.60 0.20 264))** — 호버 상태, 빛나는 효과

### Layout Paradigm
- 전체 다크 테마 (딥 차콜 배경)
- 좌측 앵커 비대칭 레이아웃 — 콘텐츠가 왼쪽에서 시작해 오른쪽으로 흐름
- 수평 구분선 대신 코발트 블루 수직 액센트 라인 사용
- 섹션 간 대각선 클립 패스로 역동적 전환
- 그리드 기반 카드 레이아웃에 오프셋 배치

### Signature Elements
1. **Cobalt Vertical Accent** — 섹션 헤더 왼쪽에 4px 코발트 블루 수직 라인
2. **Hex Grid Texture** — 배경에 미묘한 육각형 패턴 (5% 불투명도)
3. **Data Scan Lines** — 카드 호버 시 스캔라인 효과

### Interaction Philosophy
- 호버: 코발트 블루 언더라인이 왼쪽에서 오른쪽으로 슬라이드
- 버튼: 클릭 시 scale(0.97) + 코발트 글로우 효과
- 카드: 호버 시 상단 코발트 보더 라인 등장 + 미묘한 translateY(-2px)
- 모달: 중앙에서 scale(0.95) → 1 + opacity 0 → 1, 200ms ease-out

### Animation
- 기본 easing: cubic-bezier(0.23, 1, 0.32, 1)
- 버튼 응답: 100-160ms
- 카드 호버: 150-200ms
- 모달 진입: 220ms
- 페이지 섹션 스크롤 진입: stagger 60ms, translateY(20px) → 0
- 캐러셀 슬라이드: 300ms ease-in-out

### Typography System
- **Display/Hero:** Space Grotesk (Bold 700) — 압도적인 헤드라인
- **Body/UI:** Inter (400/500) — 정밀하고 읽기 쉬운 본문
- **Code/Data:** JetBrains Mono — 기술적 데이터, 버전 번호
- 헤드라인 크기: 72px / 56px / 40px / 32px
- 본문: 16px / 14px

### Brand Essence
**"게임을 만드는 사람들이 세상을 바꾼다"** — 진지한 게임 개발자를 위한, 기업 수준의 신뢰성을 갖춘 동아리.
- 형용사: **Authoritative, Precise, Visionary**

### Brand Voice
- 헤드라인: "우리는 게임을 만들지 않는다. 경험을 설계한다."
- CTA: "포트폴리오 탐색" / "팀에 합류하기"
- 금지: "환영합니다", "시작하기", "더 알아보기"

### Wordmark & Logo
- **XSBD** 텍스트를 기반으로 한 기하학적 마크 — X자를 분해해 4개의 삼각형으로 구성된 다이아몬드 형태, 코발트 블루 그라디언트

### Signature Brand Color
**Cobalt Command Blue: #1A56DB**

---

## Style Decisions
- 모든 카드는 border: 1px solid oklch(1 0 0 / 8%) 사용
- 섹션 헤더는 항상 코발트 수직 액센트 라인과 함께
- 버튼 primary는 코발트 블루 배경, 호버 시 밝아짐
- 텍스트는 항상 다크 배경 위 밝은 색상 (대비 보장)
