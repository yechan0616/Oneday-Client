[English](#english) | [한국어](#korean)

<a id="english"></a>

# Oneday

A personal budgeting app for iOS that starts from what you spent today.

## About

Oneday is an iOS app for tracking everyday spending. It shows today's spending first, and also covers transactions, recurring subscriptions, monthly budgets, and monthly/yearly stats. It is for people who want a simple record of where their money goes. This repository is the client; the API server is [Oneday-server](https://github.com/yechan0616/Oneday-server).

## Key Features

### Today

Today's total and count, today's transactions, and this month's spending against the budget on one screen.

_Screenshot: TODO_

### Timeline

Transactions grouped by day with a daily total, browsable month by month with infinite scroll.

_Screenshot: TODO_

### Transactions

Add or edit an expense or income with amount, category, title, memo, and date/time from a sheet opened with the `+` button.

_Screenshot: TODO_

### Subscriptions & budget

Register recurring subscriptions, check off this month's payments, and set a monthly budget or accept a suggested one.

_Screenshot: TODO_

### Stats

Monthly income, spending, and balance with a category breakdown and daily bars, plus a yearly view of 12 monthly bars.

_Screenshot: TODO_

## Screens

| Screen                    | Contents                                                                                                                                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sign in                   | Sign in with Apple. Demo sign-in for development (enabled by an environment variable)                                                                                                                |
| Today                     | Today's total and count, today's transactions (5, with View all if there are more), this month's spending and budget progress bar, budget suggestion banner (accept / dismiss)                       |
| Timeline                  | Month navigation, this month's summary row, transactions grouped by Seoul date with the day's total, infinite scroll                                                                                 |
| New transaction · Details | Sheet opened from the `+` in the tab bar. Expense/income, amount, category, title and memo, date and time, delete. Transactions created by a subscription payment are marked                         |
| Stats                     | Month: income, spending, balance, category ratio bars, daily spending bars / Year: 12 monthly spending bars                                                                                          |
| Settings                  | Account (name, sign out, delete account), budget (set, delete, or suggest for this month), categories (add, rename, delete), subscriptions (summary, this month's payment checks, add, edit, delete) |

## Implementation Notes

- **Native iOS UI** — The Figma design is based on the iOS 26 UI kit, so the tab bar (`NativeTabs` with a separate `+` button), large title headers, Liquid Glass header buttons, sheets, confirmation dialogs, and date pickers are system components. Only list rows, summary text, and bars are drawn by hand. Colors and font sizes are iOS system values moved into `@oneday/theme` tokens, so light and dark mode share the same structure.
- **The server does the math** — Totals, budget progress, budget suggestions, next payment dates, and stat ratios all come from the server as-is. The app only sizes the bars from the ratios. Today is drawn from a single `GET /home` call.
- **Sign in with Apple** — The app creates a raw nonce, sends its SHA-256 to Apple, and sends the raw value to the server, which checks it against the identity token's `nonce` (prevents token reuse). The name Apple gives only on first sign-in is passed to the server at that time. The session token from the server is kept only in `expo-secure-store`, and any 401 signs the user out in one place.
- **Idempotency key** — Opening the new transaction form creates one `Idempotency-Key`, so retrying a save after a network failure never creates a duplicate.
- **Dates in Asia/Seoul** — Today, this month, and Timeline groups use the Seoul date, not the device time zone (`Intl` `formatToParts`). Returning to the app after midnight reloads Today.
- **Invalidate together after changes** — Changing a transaction, subscription payment, or category refetches every query that uses it (home, transactions, stats, budget). Only the subscription payment check uses an optimistic update and rolls back on failure.
- **Shared API types** — `@oneday/api-types` is generated from the server's OpenAPI spec, so response types are not written by hand. Error messages are chosen by the Problem Details `code`.
- **Feature-based structure** — Code is split into `app` (routes) / `features` (domains) / `shared` (common). Features don't import each other and are combined in routes (e.g. Today = `home` + the `budgets` suggestion banner). ESLint enforces the import direction.

## Tech Stack

|                 |                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| Monorepo        | pnpm 10, Turborepo, TypeScript 6, ESLint, Prettier                                                     |
| App             | Expo SDK 58 (React Native 0.88, React 19.3), Expo Router (`NativeTabs`), TanStack Query 5, Emotion     |
| Sign in         | `expo-apple-authentication`, `expo-crypto` (nonce), `expo-secure-store`                                |
| Shared packages | `@oneday/theme` (iOS system color and type tokens), `@oneday/api-types` (types generated from OpenAPI) |

iOS only. The app runs in Expo Go; there is no native build.

## Getting Started

Only pnpm is required. pnpm downloads the matching Node version (`devEngines`).
The server must be running at `http://localhost:8080` (`./gradlew bootRun` in [Oneday-server](https://github.com/yechan0616/Oneday-server)).

```bash
pnpm install
cp apps/mobile/.env.example apps/mobile/.env.local
pnpm --filter @oneday/mobile start        # scan the QR code with Expo Go, i = iOS simulator
pnpm lint && pnpm typecheck && pnpm format:check
pnpm --filter @oneday/api-types generate  # when the server API changes (server must be running)
```

- Set `EXPO_PUBLIC_DEV_SIGN_IN=true` to show a "Continue as demo" button on the sign-in screen. It signs in as the sample user from the server's local profile (3 months of transactions, 3 subscriptions).
- For Sign in with Apple, sign in with an Apple ID in the simulator's settings first. The token is issued for Expo Go's bundle ID (`host.exp.Exponent`), which the server accepts by default.
- On a real device, change `EXPO_PUBLIC_API_URL` to your Mac's LAN IP.

---

<a id="korean"></a>

# Oneday (하루)

오늘 쓴 돈부터 보여 주는 iOS 개인 가계부 앱입니다.

## 소개

Oneday는 매일의 지출을 기록하는 iOS 앱입니다. 앱을 열면 오늘 쓴 돈이 먼저 보이고, 거래 기록, 정기 구독, 월 예산, 월·연 통계까지 관리할 수 있습니다. 돈이 어디에 쓰이는지 간단하게 기록하고 싶은 사람을 위한 앱입니다. 이 저장소는 클라이언트이고, API 서버는 [Oneday-server](https://github.com/yechan0616/Oneday-server)에 있습니다.

## 주요 기능

### Today

오늘 지출 합계와 건수, 오늘 거래, 예산 대비 이번 달 지출을 한 화면에서 봅니다.

_스크린샷: TODO_

### Timeline

거래를 날짜별로 묶고 그날 합계를 함께 보여 줍니다. 달을 넘기며 무한 스크롤로 볼 수 있습니다.

_스크린샷: TODO_

### 거래 기록

`+` 버튼으로 여는 시트에서 지출·수입을 금액, 카테고리, 제목, 메모, 날짜·시각과 함께 기록하고 수정합니다.

_스크린샷: TODO_

### 구독과 예산

정기 구독을 등록하고 이번 달 결제를 체크합니다. 월 예산을 직접 정하거나 추천받은 금액을 쓸 수 있습니다.

_스크린샷: TODO_

### 통계

월별 수입·지출·잔액과 카테고리별 비율, 일별 지출을 보여 주고, 연간 화면에서는 월별 지출을 비교합니다.

_스크린샷: TODO_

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
