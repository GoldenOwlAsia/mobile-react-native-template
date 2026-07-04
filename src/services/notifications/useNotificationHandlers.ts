import messaging from '@react-native-firebase/messaging';
import { useEffect } from 'react';

import { navigationRef } from '@/navigators/navigationRef';

import {
  flushPendingNotification,
  handleIncomingNotification,
  queueNotificationUntilReady,
} from './handleNotification';
import { parseNotificationPayload } from './parsePayload';
import type { NotificationPayload } from './types';

import './handlers';

type UseNotificationHandlersOptions = {
  /**
   * Optional UI callback for foreground messages.
   * Add in-app UI in `Application.tsx` via `useNotificationHandlers({ onForegroundMessage })`.
   * Navigation and business logic belong in `handlers/customHandlers.ts`.
   */
  onForegroundMessage?: (payload: NotificationPayload) => void;
};

/**
 * Wires up the three FCM entry points that run while JS is active:
 *
 * - `onMessage` — app is open (foreground). System tray UI is suppressed;
 *   use `onForegroundMessage` if you want in-app UI.
 * - `onNotificationOpenedApp` — user tapped a notification while the app
 *   was in the background. Good for deep links and navigation.
 * - `getInitialNotification` — user tapped a notification to cold-start
 *   the app. Queued until navigation is ready if needed.
 *
 * Background data-only messages are handled separately in `index.js`
 * via `registerBackgroundMessageHandler`.
 */
export function useNotificationHandlers(
  options: UseNotificationHandlersOptions = {},
): void {
  const { onForegroundMessage } = options;

  useEffect(() => {
    // Foreground: app is active, message received without system tray UI.
    const unsubscribeOnMessage = messaging().onMessage(async message => {
      if (onForegroundMessage) {
        onForegroundMessage(parseNotificationPayload(message));
      }

      await handleIncomingNotification(message, { source: 'foreground' });
    });

    // Background → foreground: user tapped a notification from the tray.
    const unsubscribeOnOpened = messaging().onNotificationOpenedApp(
      async message => {
        await handleIncomingNotification(message, { source: 'background' });
      },
    );

    // Quit → launch: user tapped a notification to open a killed app.
    messaging()
      .getInitialNotification()
      .then(message => {
        if (!message) {
          return;
        }

        if (navigationRef.isReady()) {
          handleIncomingNotification(message, { source: 'quit' }).catch(
            () => {},
          );
          return;
        }

        queueNotificationUntilReady(message, { source: 'quit' });
      })
      .catch(() => {});

    return () => {
      unsubscribeOnMessage();
      unsubscribeOnOpened();
    };
  }, [onForegroundMessage]);
}

/** Pass to NavigationContainer `onReady` to flush a queued cold-start notification. */
export function onNavigationReadyForNotifications(): void {
  flushPendingNotification().catch(() => {});
}
