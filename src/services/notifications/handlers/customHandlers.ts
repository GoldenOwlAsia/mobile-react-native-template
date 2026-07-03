/**
 * Add your app-specific notification handlers here.
 *
 * Each handler runs when FCM delivers a message whose `data.type` matches
 * the registered type. All entry points (foreground, background tap,
 * cold start, background data) flow through the same handler registry.
 *
 * FCM payload example:
 * {
 *   "notification": { "title": "...", "body": "..." },
 *   "data": { "type": "order_update", "orderId": "123" }
 * }
 *
 * Use `context.source` to branch when needed:
 * - `foreground` — app is open; show in-app UI instead of navigating
 * - `background` / `quit` — user opened the app via the notification; safe to navigate
 */

// --- Add handlers below ---------------------------------------------------
//
// import { registerNotificationHandler } from '../handleNotification';
// import { navigateFromNotification } from '../navigateFromNotification';
//
// registerNotificationHandler('order_update', (payload, _message, context) => {
//   if (context.source === 'foreground') {
//     // TODO: show an in-app toast or banner (or use onForegroundMessage in Application.tsx)
//     return;
//   }
//
//   navigateFromNotification('Home');
// });
