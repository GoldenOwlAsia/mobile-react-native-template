import messaging from '@react-native-firebase/messaging';
import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

import { handleIncomingNotification } from './handleNotification';

/**
 * Handles data-only messages while the app is backgrounded or terminated.
 * Registered in `index.js` before `AppRegistry.registerComponent`.
 *
 * Most apps can leave this as-is — it reuses the same handler registry.
 * Only edit if you need headless work that should NOT go through
 * `handlers/customHandlers.ts` (e.g. a silent sync with no routing).
 *
 * Does not run when the user taps a notification — that path is handled by
 * `onNotificationOpenedApp` and `getInitialNotification` instead.
 */
export async function notificationBackgroundHandler(
  message: FirebaseMessagingTypes.RemoteMessage,
): Promise<void> {
  await handleIncomingNotification(message, { source: 'background' });
}

/** Register the headless JS handler required for background data messages. */
export function registerBackgroundMessageHandler(): void {
  messaging().setBackgroundMessageHandler(notificationBackgroundHandler);
}
