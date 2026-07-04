import remoteConfig from '@react-native-firebase/remote-config';

import { REMOTE_CONFIG_DEFAULTS, REMOTE_CONFIG_KEY } from './constants';

export async function fetchShouldShowForceUpdateAlert(): Promise<boolean> {
  await remoteConfig().setDefaults(REMOTE_CONFIG_DEFAULTS);
  await remoteConfig().setConfigSettings({
    minimumFetchIntervalMillis: __DEV__ ? 0 : 3_600_000,
  });
  await remoteConfig().fetchAndActivate();

  return remoteConfig().getValue(REMOTE_CONFIG_KEY).asBoolean();
}
