import { useEffect } from 'react';
import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import { fetchShouldShowForceUpdateAlert } from './fetchShouldShowForceUpdateAlert';

export function useForceUpdateAlert() {
  const { t } = useTranslation(['forceUpdate']);

  useEffect(() => {
    let isMounted = true;

    fetchShouldShowForceUpdateAlert()
      .then(shouldShow => {
        if (!isMounted || !shouldShow) {
          return;
        }

        Alert.alert(
          t('title'),
          t('message'),
          [
            {
              text: t('button'),
              onPress: () => {
                // Add your own handler — e.g. open the App Store / Play Store.
              },
            },
          ],
          { cancelable: false },
        );
      })
      .catch(() => {
        // Fail open — allow app use when Remote Config is unavailable.
      });

    return () => {
      isMounted = false;
    };
  }, [t]);
}
