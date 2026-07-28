# 관리자 계정 정보

## 기본 관리자 계정

기본 관리자 계정이 생성되었습니다.

| 항목 | 값 |
|---|---|
| **Username** | `admin` |
| **Password** | `admin123` |

---

## 로그인 방법

1. 웹사이트에서 `/admin-login` 페이지로 이동합니다
2. Username: `admin`
3. Password: `admin123`
4. 로그인 버튼 클릭

로그인 성공 후 `/admin` 페이지에서 다음을 관리할 수 있습니다:
- **제품** — 제품 정보 추가/수정/삭제
- **사례 연구** — 프로젝트 사례 추가/수정/삭제
- **블로그** — 인사이트/블로그 포스트 추가/수정/삭제
- **투자자 정보** — 보고서, 뉴스 추가/수정/삭제

---

## ⚠️ 보안 안내

**프로덕션 환경에서는 반드시 다음을 수행하세요:**

1. **비밀번호 변경** — 기본 비밀번호를 강력한 비밀번호로 변경합니다
2. **추가 관리자 계정 생성** — 팀 멤버별 계정을 생성합니다
3. **불필요한 계정 삭제** — 사용하지 않는 계정을 삭제합니다

### 비밀번호 변경 방법

데이터베이스에서 직접 비밀번호를 변경할 수 있습니다:

```bash
# MySQL 접속
mysql -u root -p xsbd_db

# 비밀번호 변경 (Node.js로 새 해시 생성 후)
UPDATE adminCredentials 
SET passwordHash = '<새로운_해시_값>' 
WHERE username = 'admin';
```

### 새 관리자 계정 추가

```bash
# MySQL 접속
mysql -u root -p xsbd_db

# 새 계정 추가
INSERT INTO adminCredentials (username, passwordHash, isActive, createdAt, updatedAt) 
VALUES ('username', '<해시된_비밀번호>', 1, NOW(), NOW());
```

---

## 로컬 개발 환경

로컬에서 개발할 때는 이 기본 계정을 사용하면 됩니다.

```bash
# 1. 프로젝트 클론
git clone <GitHub URL>
cd xsbd-website

# 2. 의존성 설치
pnpm install

# 3. 환경 변수 설정
cp .env.local.example .env.local
# DATABASE_URL 등 필요한 값 입력

# 4. 데이터베이스 마이그레이션
pnpm db:push

# 5. 개발 서버 실행
pnpm dev

# 6. 브라우저에서 접속
# http://localhost:3000/admin-login
# Username: admin
# Password: admin123
```

---

## 관리자 대시보드 기능

### 제품 관리
- 제품 이름, 태그라인, 설명 편집
- 버전, 카테고리, 기능 관리
- 성능, 안정성, 확장성 통계 설정
- 배지 색상 커스터마이징

### 사례 연구 관리
- 프로젝트 제목, 설명 편집
- 이미지 업로드
- 결과 및 임팩트 설정
- 기술 스택 관리

### 블로그 관리
- 포스트 제목, 내용, 저자 편집
- 카테고리 설정
- 발행 날짜 관리
- 썸네일 이미지 업로드

### 투자자 정보 관리
- 보고서 제목, 설명, 다운로드 링크 관리
- 뉴스/보도자료 추가/수정/삭제
- 연락처 정보 관리

---

## 문제 해결

### "로그인 실패" 메시지
- Username과 Password가 정확한지 확인하세요
- 데이터베이스가 정상적으로 작동하는지 확인하세요

### "관리자 계정을 찾을 수 없음"
- 데이터베이스에 adminCredentials 테이블이 존재하는지 확인하세요
- `pnpm db:push`를 실행하여 마이그레이션을 완료하세요

### 비밀번호를 잊었을 경우
- 데이터베이스에서 직접 비밀번호를 변경하거나
- 새 관리자 계정을 생성하세요

---

## 추가 정보

- [LOCAL_SETUP_GUIDE.md](./LOCAL_SETUP_GUIDE.md) — 로컬 실행 가이드
- [.env.local.example](./.env.local.example) — 환경 변수 설정
