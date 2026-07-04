# Golden Owl React Native app template

Template for a React Native app on **0.84.x** with TypeScript, navigation, persisted state, i18n, and a small UI layer. Use it as a base: rename the app, adjust env and API code, then build your product.

## Prerequisites

- [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) (Xcode, Android SDK, etc.)
- **Node.js** `>= 22.11.0` (see `package.json` `engines`)

## First-time setup

1. **Install dependencies**

   ```sh
   yarn install
   ```

2. **Environment variables**

   Copy the sample env file and edit values as needed:

   ```sh
   cp .env.sample .env
   ```

   The Babel config loads `.env` via [`react-native-dotenv`](https://github.com/goatandsheep/react-native-dotenv) using the `@env` module. A sample variable `API_URL` is listed in `.env.sample`. Use it in React Query fetchers, for example `fetch(\`${API_URL}/users\`)` (add a small `*.d.ts` for `@env` if TypeScript complains).

3. **iOS — CocoaPods**

   From the project root:

   ```sh
   yarn pod-install
   ```

   Or use `bundle install` and `bundle exec pod install` under `ios/` if you rely on the Gemfile there.

## Running the app

```sh
yarn android
# or
yarn ios
```

## Scripts

| Script             | Purpose                                |
| ------------------ | -------------------------------------- |
| `yarn start`       | Start Metro                            |
| `yarn android`     | Run on Android                         |
| `yarn ios`         | Run on iOS                             |
| `yarn pod-install` | Install iOS pods via `npx pod-install` |
| `yarn test`        | Run Jest                               |
| `yarn lint`        | Run ESLint                             |
| `yarn rename-app`  | Interactive app rename (see below)     |

## What’s included

- **TypeScript** with path alias `@/` → `src/` (see `babel.config.js` and `tsconfig.json`).
- **React Navigation** — stack navigator in `src/navigators/Application.tsx`; route param types in `src/types/navigation.d.ts`.
- **Zustand** + **MMKV** — example user session store with persistence (`src/stores/userStore.ts`, `src/stores/mmkvStorage.ts`). `App.tsx` waits for rehydration before rendering.
- **i18next** / **react-i18next** — initialized in `src/translations/index.ts` with English and Vietnamese resources under `src/translations/resources/`.
- **Theming** — tokens in `src/theme/` (colors, spacing, typography, borders).
- **UI primitives** — `Button`, `Input`, `Text`, `SafeAreaView` under `src/components/` (with example tests).
- **Data fetching** — TanStack React Query (`@tanstack/react-query`) with `src/services/queryClient.ts`. `src/services/posts/` + `Home` show a minimal `useQuery` flow (`keys`, `api`, `queries`). `App.tsx` wraps the tree in `QueryClientProvider` and ties query focus to `AppState` on native.
- **Push notifications** — Firebase Cloud Messaging via `@react-native-firebase/messaging`, with a typed handler registry in `src/services/notifications/`. Permission prompts, foreground/background/cold-start routing, and navigation helpers are wired in `Application.tsx` and `index.js`.
- **Force update** — Firebase Remote Config flag that shows a blocking alert when a new app version is required. Wired via `useForceUpdateAlert()` in `App.tsx` (see [Force update](#force-update) below).

Native gesture handling is set up via `gesture-handler.js` / `gesture-handler.native.js` and imported from `App.tsx`.

## Project layout (high level)

```text
src/
  components/     # Reusable UI
  navigators/     # Navigation containers / stacks
  screens/        # Screen components (e.g. Home, SignIn)
  services/       # API domains, React Query hooks, notifications
  stores/         # Zustand stores + MMKV storage adapter
  theme/          # Design tokens
  translations/   # i18n setup and locale files
  types/          # Shared TypeScript types (navigation, i18n)
  utils/          # Helpers
App.tsx           # Root: SafeAreaProvider, hydration, navigator
```

## Customizing this template

1. **Rename the app** — After cloning, run:

   ```sh
   yarn rename-app
   ```

   The script prompts for three values:

   - **App name** — Internal React Native module name (e.g. `MyCoolApp`). No spaces; used for native registration and iOS/Android project names.
   - **Display name** — Label shown on the home screen (e.g. `My Cool App`). Can contain spaces.
   - **Package name** — Reverse-domain identifier (e.g. `com.acme.mycoolapp`). Sets the Android `applicationId` and iOS bundle identifier.

   Commit or branch before running if your working tree is not clean. After the script finishes:

   ```sh
   yarn install
   yarn pod-install      # macOS only
   cd android && ./gradlew clean && cd ..
   ```

   Optionally delete `ios/build` and `android/app/build` if they exist.
2. **Navigation** — Add screens to `src/screens/`, export them from `src/screens/index.ts`, register routes in `Application.tsx`, and extend `ApplicationStackParamList` in `src/types/navigation.d.ts`.
3. **Locales** — Add namespaces or languages under `src/translations/resources/` and register them in `src/translations/index.ts`.
4. **Auth / gating** — The stack switches between `SignIn` and `Home` based on `useUserStore`’s `isLoggedIn`; replace or extend this flow as needed.
5. **APIs with React Query** — Follow `src/services/posts/`: query keys in `keys.ts`, fetchers in `api.ts`, hooks in `queries.ts` (and `mutations.ts` when you write data). Copy that folder per domain; import from `@/services/<domain>`.
6. **Push notifications** — Replace the bundled Firebase config with your own project files, then add handlers for each `data.type` your backend sends (see [Push notifications](#push-notifications) below).
7. **Force update** — Enable the Remote Config parameter in Firebase when you need to block outdated clients (see [Force update](#force-update) below).

## Push notifications

The template ships with Firebase Cloud Messaging (FCM) and a small handler registry. All notification entry points — foreground, background tap, cold start, and headless background data — flow through the same handlers in `src/services/notifications/handlers/`.

### Firebase setup

Before sending test messages, point the app at your Firebase project:

1. Create a project in the [Firebase console](https://console.firebase.google.com/) and add iOS and Android apps with the same bundle ID / package name as this repo (or run `yarn rename-app` first, then register the new IDs).
2. Download **`GoogleService-Info.plist`** → place it at `ios/GoogleService-Info.plist`.
3. Download **`google-services.json`** → place it at `android/app/google-services.json`.
4. Enable **Cloud Messaging** in Firebase and upload your APNs key (iOS) if you test on a physical device.
5. Reinstall native deps after replacing config files:

   ```sh
   yarn pod-install   # iOS
   cd android && ./gradlew clean && cd ..
   ```

Native wiring already included: iOS background mode `remote-notification`, push entitlements (`ios/myapp/myapp.entitlements`), and the background handler registered in `index.js`.

### How messages are routed

FCM payloads should include a `data.type` field. The app normalizes `data` and `notification` into a flat `NotificationPayload` (see `parseNotificationPayload` in `src/services/notifications/parsePayload.ts`).

Example payload:

```json
{
  "notification": { "title": "Order shipped", "body": "Your order is on the way." },
  "data": { "type": "order_update", "orderId": "123" }
}
```

| Entry point | When it runs | `context.source` |
| ----------- | ------------ | ---------------- |
| `onMessage` | App is open | `foreground` |
| `onNotificationOpenedApp` | User taps a tray notification while app is backgrounded | `background` |
| `getInitialNotification` | User taps a notification to launch a killed app | `quit` |
| `setBackgroundMessageHandler` | Data-only message while app is backgrounded or killed (no tap) | `background` |

Handlers receive `(payload, message, context)`. Use `context.source` when foreground behavior should differ (e.g. show a banner instead of navigating).

### Add your own handler (step by step)

**1. Choose a `data.type` value**

Agree on a string with your backend, e.g. `order_update`. Every handler is keyed on that value.

**2. Register the handler in `customHandlers.ts`**

Open `src/services/notifications/handlers/customHandlers.ts` and call `registerNotificationHandler`:

```typescript
import { registerNotificationHandler } from '../handleNotification';
import { navigateFromNotification } from '../navigateFromNotification';

registerNotificationHandler('order_update', (payload, _message, context) => {
  if (context.source === 'foreground') {
    // App is open — prefer in-app UI (toast/banner) over navigation.
    return;
  }

  navigateFromNotification('Home');
});
```

Import side effects only — do not call these from React components. The file is loaded automatically via `src/services/notifications/handlers/index.ts`.

**3. Navigate to a screen (optional)**

Use `navigateFromNotification` from `@/services/notifications`. The screen must exist on `ApplicationStackParamList` in `src/types/navigation.d.ts` and be registered in `Application.tsx`:

```typescript
navigateFromNotification('Profile', { userId: payload.userId! });
```

For cold-start notifications, navigation is queued until `NavigationContainer` is ready — no extra work needed.

**4. Add foreground UI (optional)**

When the app is open, the system tray is suppressed. To show a toast or banner, pass `onForegroundMessage` in `Application.tsx`:

```typescript
useNotificationHandlers({
  onForegroundMessage: payload => {
    // e.g. show payload.title / payload.body in your UI layer
  },
});
```

Keep navigation and business logic in `customHandlers.ts`; use `onForegroundMessage` only for presentation.

**5. Handle unknown types (optional)**

Replace the dev logger in `src/services/notifications/handlers/defaultHandlers.ts` with shared fallback behavior (e.g. open a generic inbox screen). It runs when no handler matches `payload.type`.

**6. Test**

Send a test message from the Firebase console or your backend. In development, unknown types are logged by the default handler. Confirm behavior for:

- App in foreground (handler + optional `onForegroundMessage`)
- App in background, then tap notification
- App killed, then tap notification

### File reference

```text
src/services/notifications/
  handlers/
    customHandlers.ts    # ← add type-specific handlers here
    defaultHandlers.ts   # catch-all for unknown types
    index.ts             # loads handler modules
  handleNotification.ts  # registry + dispatch
  navigateFromNotification.ts
  parsePayload.ts
  useNotificationHandlers.ts   # FCM listeners (used in Application.tsx)
  backgroundHandler.ts         # headless handler (registered in index.js)
  requestPermission.ts
  types.ts
src/navigators/navigationRef.ts
index.js                         # registerBackgroundMessageHandler()
```

## Force update

The template can prompt users to update when their installed build is no longer supported. The check runs once on app launch via `useForceUpdateAlert()` in `App.tsx`. It reads a boolean from **Firebase Remote Config** and shows a non-dismissible native alert when the flag is `true`.

If Remote Config is unavailable (network error, misconfiguration), the app **fails open** — users can continue without seeing the alert.

### Firebase setup

Force update uses the same Firebase project as push notifications (`@react-native-firebase/app`). Complete the steps in [Firebase setup](#firebase-setup) under Push notifications if you have not already.

Then enable Remote Config in the [Firebase console](https://console.firebase.google.com/):

1. Open your project → **Remote Config**.
2. Add a parameter:
   - **Parameter key:** `should_show_force_update_alert`
   - **Data type:** Boolean
   - **Default value:** `false` (matches the in-app default in `src/services/forceUpdate/constants.ts`)
3. **Publish** changes when you want them to take effect.

Set the parameter to `true` when you need to block old app versions (e.g. after a breaking release). Set it back to `false` once enough users have updated.

Fetch interval: in development the app fetches on every launch (`minimumFetchIntervalMillis: 0`); in production fetches are throttled to once per hour.

### Customize the update action

The alert button label comes from i18n (`forceUpdate.button`). The `onPress` handler in `src/services/forceUpdate/useForceUpdateAlert.ts` is a placeholder — wire it to open your store listing with `Linking.openURL`:

```typescript
import { Linking, Platform } from 'react-native';

// Inside the alert button onPress:
const storeUrl = Platform.select({
  ios: 'https://apps.apple.com/app/idYOUR_APP_ID',
  android: 'https://play.google.com/store/apps/details?id=YOUR_PACKAGE_NAME',
});
if (storeUrl) {
  Linking.openURL(storeUrl);
}
```

Replace the URLs with your App Store ID and Android package name.

### Customize copy

Strings live in the `forceUpdate` i18n namespace:

- `src/translations/resources/en/forceUpdate.json`
- `src/translations/resources/vi/forceUpdate.json`

Keys: `title`, `message`, `button`. Add or edit locales the same way as other namespaces (see **Locales** under [Customizing this template](#customizing-this-template)).

### File reference

```text
src/services/forceUpdate/
  constants.ts                        # Remote Config key + defaults
  fetchShouldShowForceUpdateAlert.ts  # fetch, activate, read boolean
  useForceUpdateAlert.ts              # hook — alert UI + button handler
  index.ts                            # public barrel
App.tsx                               # calls useForceUpdateAlert()
```

### Test locally

1. In Firebase Remote Config, set `should_show_force_update_alert` to `true` and publish.
2. Run the app on a device or simulator (Remote Config requires a configured Firebase project).
3. Relaunch the app — the alert should appear after fetch completes.
4. Set the flag back to `false` when done testing.

## Testing and quality

- **Jest** — Config in `jest.config.js`; setup in `jest.setup.js`. Test files use the `*.test.ts(x)` pattern.
- **ESLint** — Extends React Native and Airbnb-related rules; run `npm run lint`.

## Troubleshooting

If builds or Metro fail, use the official [React Native troubleshooting guide](https://reactnative.dev/docs/troubleshooting) and confirm your toolchain matches the version pinned in this repo.

## Learn more

- [React Native documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction)
