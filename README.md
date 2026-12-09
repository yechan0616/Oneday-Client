# Oneday-client

개인 가계부 앱 Oneday(하루)의 iOS 클라이언트입니다. 오늘 쓴 돈을 바로 보고, 거래를 기록하고, 정기 구독과 월 예산을 관리하고, 월·연 통계를 봅니다.
팀 프로젝트(The-Toast/oneday_backend, 비공개)는 서버만 있고 앱이 없었습니다. 서버를 다시 만들고 앱은 처음부터 만든 개인 프로젝트입니다.

- 서버: [Oneday-server](https://github.com/yechan0616/Oneday-server)
- 디자인: Figma Oneday (Apple iOS 26 UI 키트 기반 — Today, Timeline 화면)

## 화면

| 화면                | 내용                                                                                                                                          |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 로그인              | Sign in with Apple. 개발용 demo 로그인(환경변수로 켬)                                                                                         |
| Today               | 오늘 지출 합계와 건수, 오늘 거래(5건, 더 있으면 View all), 이번 달 지출·예산 진행 막대, 예산 추천 배너(수락·숨기기)                           |
| Timeline            | 달 이동, 이번 달 요약 행, 서울 날짜별 거래 묶음과 그날 합계, 무한 스크롤                                                                      |
| 새 거래 · 거래 상세 | 탭바의 `+`로 여는 시트. 지출/수입, 금액, 카테고리, 제목·메모, 날짜·시각, 삭제. 구독 결제로 생긴 거래는 표시                                   |
| 통계                | 월: 수입·지출·잔액, 카테고리별 비율 막대, 일별 지출 막대 / 연: 월별 지출 막대 12개                                                            |
| 설정                | 계정(이름, 로그아웃, 탈퇴), 예산(이번 달 설정·삭제·추천), 카테고리(추가·이름 바꾸기·삭제), 구독(요약, 이번 달 결제 체크, 구독 추가·수정·삭제) |

## 구현하면서 신경 쓴 것

- **iOS 시스템 UI를 그대로** — Figma가 iOS 26 UI 키트라 탭바(`NativeTabs`, 따로 떨어진 `+` 버튼), 큰 제목 헤더, Liquid Glass 헤더 버튼, 시트, 확인 창, 날짜 선택은 시스템 컴포넌트를 씁니다. 직접 그리는 것은 목록 행·요약 글자·막대뿐이고, 색·글자 크기는 iOS 시스템 값을 `@oneday/theme` 토큰으로 옮겨 라이트·다크 모드를 같은 구조로 지원합니다.
- **계산은 서버가** — 합계, 예산 진행률, 예산 추천, 다음 결제일, 통계 비율은 모두 서버 값을 그대로 보여 줍니다. 앱은 막대 길이만 비율로 그립니다. Today는 `GET /home` 한 번으로 그립니다.
- **Apple 로그인** — 원문 nonce를 만들어 SHA-256을 Apple에 보내고, 원문은 서버에 보내 서버가 identity token의 `nonce`와 맞춰 봅니다(토큰 재사용 방지). Apple이 첫 로그인에만 주는 이름은 그때 서버에 넘깁니다. 서버가 준 세션 토큰은 `expo-secure-store`에만 두고, 401이면 한 곳에서 로그아웃합니다.
- **멱등 키** — 새 거래 폼을 열 때 `Idempotency-Key`를 하나 만들어, 네트워크가 끊겨 다시 저장해도 거래가 두 번 생기지 않습니다.
- **날짜는 Asia/Seoul 기준** — 오늘, 이번 달, Timeline 날짜 묶음은 기기 시간대가 아니라 서울 날짜로 만듭니다(`Intl` `formatToParts`). 자정이 지나 앱으로 돌아오면 Today를 다시 부릅니다.
- **변경 후 한 번에 무효화** — 거래·구독 결제·카테고리를 바꾸면 그 값이 들어가는 홈·거래·통계·예산 쿼리를 함께 다시 부릅니다. 구독 결제 체크만 낙관적 업데이트로 바로 바뀌고 실패하면 되돌립니다.
- **API 타입 공유** — 서버 OpenAPI 명세에서 `@oneday/api-types`를 생성해 응답 타입을 손으로 만들지 않습니다. 오류는 Problem Details의 `code`로 문구를 고릅니다.
- **기능 단위 구조** — `app`(라우트) / `features`(도메인) / `shared`(공용)로 나누고, feature끼리는 import하지 않고 라우트에서 조합합니다(예: Today = `home` + `budgets` 추천 배너). import 방향은 ESLint로 막습니다.

## 기술 스택

|             |                                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------------- |
| 모노레포    | pnpm 10, Turborepo, TypeScript 6, ESLint, Prettier                                                 |
| 앱          | Expo SDK 58 (React Native 0.88, React 19.3), Expo Router (`NativeTabs`), TanStack Query 5, Emotion |
| 로그인      | `expo-apple-authentication`, `expo-crypto`(nonce), `expo-secure-store`                             |
| 공용 패키지 | `@oneday/theme`(iOS 시스템 색·글자 토큰), `@oneday/api-types`(OpenAPI 생성 타입)                   |

iOS만 지원합니다. Expo Go로 실행하고 네이티브 빌드는 하지 않습니다.

## 실행

pnpm만 있으면 됩니다. Node는 pnpm이 맞는 버전(`devEngines`)을 받아 씁니다.
서버가 `http://localhost:8080`에 떠 있어야 합니다([Oneday-server](https://github.com/yechan0616/Oneday-server)의 `./gradlew bootRun`).

```bash
pnpm install
cp apps/mobile/.env.example apps/mobile/.env.local
pnpm --filter @oneday/mobile start        # Expo Go로 QR 스캔, i = iOS 시뮬레이터
pnpm lint && pnpm typecheck && pnpm format:check
pnpm --filter @oneday/api-types generate  # 서버 API가 바뀌었을 때 (서버 실행 중)
```

- `EXPO_PUBLIC_DEV_SIGN_IN=true`로 바꾸면 로그인 화면에 "Continue as demo" 버튼이 생깁니다. 서버 local 프로필의 예시 사용자(3개월치 거래, 구독 3개)로 들어갑니다.
- Apple 로그인은 시뮬레이터 설정에서 Apple ID로 로그인해 두어야 합니다. Expo Go의 번들 ID(`host.exp.Exponent`)로 토큰이 발급되며 서버 기본 설정이 이 값을 받습니다.
- 실기기에서는 `EXPO_PUBLIC_API_URL`을 맥의 LAN IP로 바꿉니다.
