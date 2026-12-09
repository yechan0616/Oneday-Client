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
