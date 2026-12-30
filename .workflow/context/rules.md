# Project rules — mobile-react-native-template

These rules win over every playbook. Every worker brief pastes this file verbatim, so keep it short (≤ 60 lines),
concrete and checkable. Keep it current.

## Existing rules (source of truth — every brief pastes these sections verbatim; do not copy them here)
- `AGENTS.md` › Project structure
- `AGENTS.md` › Components
- `AGENTS.md` › Screens
- `AGENTS.md` › Theme and styling
- `AGENTS.md` › Navigation
- `AGENTS.md` › Services and state
- `AGENTS.md` › i18n

## Stack (locked — changes need a human: `wf approve --stack`)
- Exact versions: `package.json` + `yarn.lock` (Yarn v1 lockfile). `README.md` still says RN 0.84.x: outdated.
- React Native 0.88.2, React 19.3.0, TypeScript 6; Node 24.22.1 (`.tool-versions`; allowed range in `engines`).
- React Navigation 7 (stack), React Query 5, axios, Zustand 5 + MMKV 4, i18next 27, Firebase 25 (messaging, remote-config).
- Jest 30 + React Native Testing Library 14, ESLint 9 (flat config, airbnb) + Prettier.
- Android: minSdk 24, compileSdk 37, Kotlin 2.2.0 (`android/build.gradle`). iOS: CocoaPods. Release builds: fastlane.

## Never
- Run `yarn rename-app` / `scripts/rename-app.mjs`: it rewrites and renames native project files across the repo.
- Run fastlane lanes or Gradle release builds: they use signing material and belong to a human.
- Use npm or pnpm to install: `yarn.lock` is the only lockfile. `yarn install` / `pod install` only when a human asks.
- Edit by hand: `node_modules/`, `ios/Pods/`, `vendor/bundle/`, lockfiles, the Firebase config files
  (`android/app/google-services.json`, `ios/GoogleService-Info.plist`; a human replaces them from the console).
- Open or print `.env`, `android/.env.signing` or any keystore. Variable names are in `.env.sample` and `README.md`.

## Always
- HTTP goes through `get/post/put/patch/del` from `@/services/api` (`src/services/posts/api.ts:1`), not raw `fetch`.
- Named exports for hooks, stores and helpers; default export only for components, screens and navigators.
- Components are arrow functions; no `console.log` (`eslint.config.js`: only `console.error` is allowed).
- Notification logic goes in `src/services/notifications/handlers/customHandlers.ts`, never in components.
- Keep `registerBackgroundMessageHandler()` before `AppRegistry` (`index.js:11`).
- Force update fails open: a Remote Config error must never block the app (`useForceUpdateAlert.ts:33`).
- New native modules used by tests need a mock in `jest.setup.js`. In RNTL 14 `render` and `fireEvent` are awaited.
- This is a template: keep samples small and generic; no product-specific or customer code.
- Existing deviations are not patterns to copy: hardcoded strings in `SignIn` and `Home`, RN `Text` in `Home`.

## Shared resources no agent touches
- The Firebase project behind the committed config files (FCM messages, Remote Config flags).
- Store accounts, signing keys, certificates, and simulators/devices or Metro (port 8081) you did not start.

## Definition of done (on top of the card's Done when)
- No new failure against the baseline in the `config.json` gates: test, lint, typecheck.
- Run Jest with `--no-watchman`: a broken Watchman makes Jest exit 0 without running a test. A test result counts
  only when the output shows a `Tests: N passed` line.
- Behaviour changes have a co-located `*.test.ts(x)`; locale keys are identical in `en` and `vi`.
- Native or Firebase changes that were not run on a device/simulator are reported as UNVERIFIED.
- `README.md` / `AGENTS.md` updated when a convention, script or setup step changes.
