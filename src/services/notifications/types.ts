import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

/**
 * How the app was running when the notification arrived or was opened.
 *
 * - `foreground` — app is open; delivered via `onMessage`
 * - `background` — app was suspended; user tapped the tray notification
 *   (`onNotificationOpenedApp`) or a data-only message arrived headlessly
 *   (`setBackgroundMessageHandler`)
 * - `quit` — app was killed; user tapped the notification to launch
 *   (`getInitialNotification`)
 */
export type NotificationSource = 'foreground' | 'background' | 'quit';

export type NotificationPayload = {
  type: string;
  title?: string;
  body?: string;
  [key: string]: string | undefined;
};

export type NotificationHandlerContext = {
  /** See {@link NotificationSource} for what each value means. */
  source: NotificationSource;
};

/**
 * Called when a notification is routed to a registered handler.
 * Use `payload.type` to decide which screen or action to run.
 */
export type NotificationHandler = (
  payload: NotificationPayload,
  message: FirebaseMessagingTypes.RemoteMessage,
  context: NotificationHandlerContext,
) => void | Promise<void>;
