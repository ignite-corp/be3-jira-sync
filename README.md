# Jira 통합 관리 도구

> 레포: https://github.com/ignite-corp/be3-jira-sync

Jira 자동화 및 통합 관리 도구입니다.
DB(sync_profile)에 등록된 소스→타겟 매핑을 기반으로 소스 프로젝트(BE3)의 티켓을 HMG Jira 타겟 프로젝트로 동기화합니다.

## 🚀 설치 및 실행

### 1. 프로젝트 클론

```bash
git clone https://github.com/ignite-corp/be3-jira-sync.git
cd be3-jira-sync
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 아래 내용을 추가:

```bash
# Ignite Jira 인증 정보
IGNITE_JIRA_EMAIL=your-email@ignitecorp.com
IGNITE_JIRA_API_TOKEN=your_ignite_api_token

# HMG Jira 인증 정보 (VPN 필요)
HMG_JIRA_EMAIL=your-email@hyundai-partners.com
HMG_JIRA_API_TOKEN=your_hmg_api_token

# DB (Supabase) - 동기화 프로필/필드 매핑 저장소
NEXT_PUBLIC_DB_URL=
NEXT_PUBLIC_DB_ANON_KEY=
DB_SERVICE_ROLE_KEY=

# 동기화 결과 이메일 알림 (선택)
RESEND_API_KEY=
SYNC_NOTIFY_EMAIL=notify-target@example.com

# Blackduck
BLACKDUCK_BASE_URL=
BLACKDUCK_HB_GROUPWARE_TOKEN=
BLACKDUCK_CPO_TOKEN=

# Sonarqube
SONALQUBE_TOKEN=
SONARQUBE_URL=
```

> 💡 **API 토큰 발급**: Jira → 프로필 → 보안 → API 토큰 생성

### 4. 개발 서버 실행

```bash
npm run dev
```

### 5. 접속

```
http://localhost:7591
```

---

## 📝 개발 스크립트

- `npm run dev` - 개발 서버 실행 (포트 7591)
- `npm run build` - 프로덕션 빌드
- `npm run start` - 프로덕션 서버 실행
- `npm run lint` - ESLint 검사
- `npm run lint:fix` - ESLint 자동 수정
- `npm run format` - Prettier 포맷팅

---

## 🛠️ 기술 스택

- **Framework**: Next.js 16
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v3
- **UI Components**: shadcn/ui
- **HTTP Client**: Axios
- **Code Quality**: ESLint + Prettier

---

## 📁 프로젝트 구조

```
be3-jira-sync/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes (Jira 프록시)
│   ├── create-ticket/     # 티켓 생성 페이지
│   └── test*/             # 테스트 페이지
├── components/            # React 컴포넌트
│   └── ui/               # shadcn/ui 컴포넌트
├── lib/
│   ├── services/
│   │   ├── jira/         # Jira API 서비스
│   │   └── sync/         # 동기화 로직
│   ├── types/            # TypeScript 타입 정의
│   ├── constants/        # 상수 및 설정
│   └── utils/            # 유틸리티 함수
└── .env.local           # 환경 변수 (생성 필요)
```

---

## ⚠️ 주의사항

- **HMG Jira**: VPN 연결 필수
- **로컬 실행**: 이 도구는 로컬 개발 서버에서만 작동합니다
- **SSL 인증서**: 내부 네트워크 환경에 최적화됨

---

## 📚 주요 기능

- ✅ DB 프로필 기반 소스→타겟 동기화 (BE3 → HMG)
- ✅ 필드/상태 매핑, 허용 에픽을 DB(설정 페이지)에서 관리
- ✅ 에픽/티켓 지정 모드
- ✅ 라벨 `hmg-sync-skip` 이 붙은 BE3 티켓은 HMG 동기화 제외 (링크 유무와 무관, 기존 HMG 티켓·링크는 그대로 두고 라벨을 떼면 다음 실행부터 재개. 라벨 에픽은 HMG 에픽을 갱신하지 않고, 링크된 경우 자식의 Epic Link 해석에만 사용. 라벨명은 env `NEXT_PUBLIC_HMG_SYNC_SKIP_LABEL`(UI·배치 공통, 배치는 `HMG_SYNC_SKIP_LABEL` 도 가능)로 변경)
- ✅ 같은 라벨이 붙은 에픽도 HMG 에픽을 새로 만들지 않음(HMG 링크가 있으면 유지). 그런 에픽의 자식 티켓은 HMG 에픽 연결 없이 미러 생성
- ✅ 스프린트 자동 매핑
- ✅ 실시간 로그 및 결과 표시
- ✅ 신규 생성/업데이트 구분
- ✅ 소스(BE3) 티켓 생성
