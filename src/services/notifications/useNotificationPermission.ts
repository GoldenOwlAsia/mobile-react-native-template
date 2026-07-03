import { useEffect } from 'react';

import { requestNotificationPermission } from './requestPermission';

export function useNotificationPermission() {
  useEffect(() => {
    requestNotificationPermission().catch(() => {
      // Ignore permission errors — user can enable notifications in settings later.
    });
  }, []);
}
