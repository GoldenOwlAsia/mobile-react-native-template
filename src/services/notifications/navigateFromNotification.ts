import { CommonActions } from '@react-navigation/native';

import { navigationRef } from '@/navigators/navigationRef';
import type { ApplicationStackParamList } from '@/types/navigation';

/**
 * Navigate from a notification handler after the user opens or receives one.
 * Call this from `handlers/customHandlers.ts`, not from `useNotificationHandlers.ts`.
 *
 * Returns `false` if navigation is not ready yet (e.g. during cold start
 * before the queued notification is flushed).
 */
export function navigateFromNotification(
  screen: keyof ApplicationStackParamList,
  params?: ApplicationStackParamList[keyof ApplicationStackParamList],
): boolean {
  if (!navigationRef.isReady()) {
    return false;
  }

  navigationRef.dispatch(CommonActions.navigate(screen, params));

  return true;
}
