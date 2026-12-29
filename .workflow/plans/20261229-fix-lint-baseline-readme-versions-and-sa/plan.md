# Chore: Fix lint baseline, README versions and sample screen i18n

- ID: 20261229-fix-lint-baseline-readme-versions-and-sa
- Type: chore
- Scope: shared
- Repo: .
- Branch: chore/onboarding-cleanup
- Base: config/agent-workflow
- Owner: Maven
- Created: 2026-12-29
- Ticket: none

## Goal
Clear the issues found during wf onboarding: make the lint gate green, correct the versions in the README, and make the
sample screens follow the i18n and typography rules that `AGENTS.md` asks every new screen to follow.

## Scope
- In: README version lines; the 2 lint errors in the baseline; user-facing strings in `SignIn` and `Home`; `Home` using
  the shared `Text`; tests for the code touched.
- Out: dependencies and lockfile, ESLint/Jest config, Firebase project and config files, debug keystore and release
  signing, the no-op force-update button, screen layout redesign, other README sections, the local Watchman install.

## Acceptance criteria
- [ ] `yarn lint` exits 0 (baseline: 2 errors).
- [ ] README states React Native 0.88.x and the same Node range as `package.json` `engines`.
- [ ] `SignIn` and `Home` show Vietnamese copy when the language is `vi`; the English copy is unchanged.
- [ ] Notification payload parsing behaves as before.

## Context
| File / doc | Why it was read |
| --- | --- |
| `.workflow/context/baseline.md` | test 3/3, typecheck ok, lint red with 2 errors |
| `src/services/notifications/handlers/defaultHandlers.ts:12` | `console.log` inside `__DEV__`, breaks `no-console` |
| `src/services/notifications/parsePayload.ts:12` | `for...of`, breaks `no-restricted-syntax`; has no test |
| `src/screens/Authentication/SignIn/index.tsx` | 4 hardcoded strings |
| `src/screens/Home/index.tsx` | 5 hardcoded strings; imports `Text` from `react-native` |
| `src/components/Text/Text.tsx` | shared `Text` defaults to `fontSize.md` (18) and `colors.text` |
| `src/translations/index.ts` | `defaultNS` is the first namespace, so `example` must stay first |
| `__tests__/App.test.tsx:18` | finds the text "Sign In" in English |
| `package.json` | `engines.node` and the React Native version |

## Contract changes (i18n keys, identical in `en` and `vi`)
| Namespace | Key | en | vi |
| --- | --- | --- | --- |
| `signIn` (new) | `title` | Sign In | Đăng nhập |
| `signIn` | `email` | Email | Email |
| `signIn` | `password` | Password | Mật khẩu |
| `signIn` | `submit` | Submit | Gửi |
| `example` | `changeLanguage` | Change language: {{language}} | Đổi ngôn ngữ: {{language}} |
| `example` | `querySampleTitle` | React Query sample | Ví dụ React Query |
| `example` | `requestFailed` | Request failed | Yêu cầu thất bại |
| `example` | `noTitle` | No title | Không có tiêu đề |
| `example` | `logout` | Logout | Đăng xuất |

## Risks
- `parsePayload` serves every notification entry point. A test pins the current output before the loop changes.
- The shared `Text` would enlarge the language label in `Home` from the 14 default to 18. The card sets `fontSize.xs`
  (14) on it; line height and text colour may still shift slightly. Appearance on a device stays UNVERIFIED by agents.
- A new namespace placed before `example` would change `defaultNS`. T3 appends it last.
- `postsQuery.error.message` stays untranslated: it is a technical message from axios.
- Jest exits 0 without running tests when Watchman is broken, so every Jest command uses `--no-watchman`.

## Task cards

### T1 — Correct the React Native and Node versions in the README
- Files: README.md
- Depends: none
- Difficulty: S
- Agent: any
- Tests: none — docs only
- Do: 1) line 3: `0.84.x` becomes `0.88.x` 2) line 8: the Node range becomes `^22.13.0 || ^24.3.0 || >= 26.0.0`, keeping the pointer to `engines`
- Done when: both lines match `package.json` and no other README line changed
- Verify: `grep -n "0.88.x" README.md && grep -nF "^22.13.0 || ^24.3.0 || >= 26.0.0" README.md && ! grep -nE "0\.84|22\.11" README.md`

### T2 — Fix the two baseline lint errors without changing behaviour
- Files: src/services/notifications/parsePayload.ts, src/services/notifications/parsePayload.test.ts, src/services/notifications/handlers/defaultHandlers.ts
- Depends: none
- Difficulty: S
- Agent: any
- Tests first: src/services/notifications/parsePayload.test.ts › "keeps strings, stringifies other values and drops nullish ones"; › "falls back to the default type"; › "prefers notification title and body over data" — characterization tests, green before and after the change
- Do: 1) write the tests and run them against the current code 2) replace the `for...of` with `Object.entries(data).forEach(...)`, same branches 3) in `defaultHandlers.ts` add `// eslint-disable-next-line no-console -- dev-only hint for unhandled types` directly above the `console.log`; keep the log
- Done when: payload output is unchanged (proved by the three tests) and `yarn lint` exits 0
- Verify: `yarn jest --no-watchman src/services/notifications/parsePayload.test.ts && yarn lint && yarn tsc --noEmit`

### T3 — Translate the SignIn screen
- Files: src/screens/Authentication/SignIn/index.tsx, src/screens/Authentication/SignIn/index.test.tsx, src/translations/resources/en/signIn.json, src/translations/resources/vi/signIn.json, src/translations/resources/en/index.ts, src/translations/resources/vi/index.ts
- Depends: none
- Difficulty: S
- Agent: any
- Tests first: src/screens/Authentication/SignIn/index.test.tsx › "shows English copy by default"; › "shows Vietnamese copy when the language is vi" — the second fails before the change
- Do: 1) add `signIn.json` in both locales with the keys of the contract table 2) export `signIn` last in both `index.ts` files 3) use `useTranslation(['signIn'])` for the title, both labels and the button 4) the tests import `@/translations` and set the language with `i18next.changeLanguage` before rendering
- Done when: SignIn has no hardcoded copy (proved by both tests) and `__tests__/App.test.tsx` still passes
- Verify: `yarn jest --no-watchman src/screens/Authentication/SignIn/index.test.tsx __tests__/App.test.tsx && yarn eslint src/screens/Authentication src/translations && yarn tsc --noEmit`

### T4 — Translate the Home screen and use the shared Text
- Files: src/screens/Home/index.tsx, src/screens/Home/index.test.tsx, src/translations/resources/en/example.json, src/translations/resources/vi/example.json
- Depends: none
- Difficulty: S
- Agent: any
- Tests first: src/screens/Home/index.test.tsx › "shows English copy by default"; › "shows Vietnamese copy when the language is vi"; › "shows the fallback error copy when the error is not an Error" — the Vietnamese one fails before the change
- Do: 1) add the `example` keys of the contract table to both locales, keeping `helloUser` 2) replace the hardcoded strings with `t(...)`, passing `language: i18next.language` to `changeLanguage` 3) import `Text` from `@/components` instead of `react-native` and give the language label a style with `...fontSize.xs` 4) the tests mock `usePostsQuery` from `@/services/posts` so no network is used
- Done when: Home has no hardcoded copy and no React Native `Text` (proved by the three tests and the diff)
- Verify: `yarn jest --no-watchman src/screens/Home/index.test.tsx && yarn eslint src/screens/Home && yarn tsc --noEmit`

## Verification
- Gates: test, lint, typecheck (names from `.workflow/config.json`).
- Compare with `.workflow/context/baseline.md`: lint goes from red to green, test count rises from 3 to 11, no new failure.
- `wf drift config/agent-workflow` shows no dependency change.
- Human check on a simulator: `SignIn` and `Home` in both languages.
