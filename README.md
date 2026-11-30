# 타클로반 단기 선교 웹사이트

타클로반 단기 선교팀을 위한 반응형 정보·준비·미디어 플랫폼입니다.

## 기술 스택

- Next.js App Router
- React + TypeScript (strict)
- Tailwind CSS
- Supabase (Database, Auth, Storage)
- MapLibre GL JS (지도 기능 구현 단계에서 연결)
- Vitest / Playwright (테스트 단계에서 연결)

## 시작하기

1. Node.js LTS와 npm을 설치합니다.
2. 의존성을 설치합니다.

```bash
npm install
```

3. 환경 변수 파일을 만듭니다.

```bash
cp .env.example .env.local
```

4. Supabase 프로젝트를 만든 뒤 환경 변수를 입력합니다.
5. 개발 서버를 실행합니다.

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 환경 변수

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase 프로젝트 URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase publishable/anon key

Service Role Key 등 비밀 키는 절대 `NEXT_PUBLIC_` 접두사를 붙이지 말고 브라우저 코드에 노출하지 않습니다.

## 개발 원칙

- 페이지별 기능은 `src/features`에 분리합니다.
- 공통 UI는 `src/components`에 둡니다.
- 데이터베이스 접근은 기능별 `api` 모듈을 통해 수행합니다.
- 입력 데이터는 서버에서도 검증합니다.
- 관리자 권한은 Supabase Auth와 RLS 정책으로 보호합니다.
- 기능 개발 후 lint, typecheck, test, build를 확인합니다.

## 현재 상태

초기 프로젝트 골격과 반응형 홈 화면 시안이 구성되어 있습니다. 데이터베이스 연결, 관리자 인증, 실제 콘텐츠 CRUD는 후속 단계에서 구현합니다.
