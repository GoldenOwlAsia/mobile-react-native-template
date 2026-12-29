import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

import type { NotificationPayload } from './types';

/** Normalize FCM `data` and `notification` fields into a flat payload for handlers. */
export function parseNotificationPayload(
  message: FirebaseMessagingTypes.RemoteMessage,
): NotificationPayload {
  const data = message.data ?? {};
  const normalized: Record<string, string> = {};

  Object.entries(data).forEach(([key, value]) => {
    if (typeof value === 'string') {
      normalized[key] = value;
    } else if (value != null) {
      normalized[key] = JSON.stringify(value);
    }
  });

  return {
    ...normalized,
    type: normalized.type ?? 'default',
    title: message.notification?.title ?? normalized.title,
    body: message.notification?.body ?? normalized.body,
  };
}
