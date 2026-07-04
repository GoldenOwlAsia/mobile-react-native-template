/**
 * Notification handler registration entry point.
 *
 * Where to add your logic:
 *
 * 1. Type-specific handlers (navigation, API calls, etc.)
 *    → `customHandlers.ts` — call `registerNotificationHandler('your_type', ...)`
 *
 * 2. Catch-all fallback for unknown `data.type` values
 *    → `defaultHandlers.ts` — uses `registerDefaultNotificationHandler`
 *
 * 3. In-app UI while the app is open (toast, banner, modal)
 *    → `Application.tsx` — pass `onForegroundMessage` to `useNotificationHandlers`
 *
 * 4. Background data-only work (sync, silent refresh — no user tap)
 *    → `backgroundHandler.ts` — only if you need logic outside the shared registry
 *
 * Do not edit `useNotificationHandlers.ts` unless you need new FCM listeners.
 */
import './customHandlers';
import './defaultHandlers';

export {
  registerDefaultNotificationHandler,
  registerNotificationHandler,
} from '../handleNotification';
