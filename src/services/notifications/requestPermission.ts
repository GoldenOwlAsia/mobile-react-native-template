import {
  checkNotifications,
  requestNotifications,
  RESULTS,
} from 'react-native-permissions';
import type { PermissionStatus } from 'react-native-permissions';

const isGranted = (status: PermissionStatus) =>
  status === RESULTS.GRANTED || status === RESULTS.LIMITED;

export async function requestNotificationPermission(): Promise<boolean> {
  const { status: currentStatus } = await checkNotifications();

  if (isGranted(currentStatus)) {
    return true;
  }

  if (currentStatus === RESULTS.BLOCKED) {
    return false;
  }

  const { status } = await requestNotifications(['alert', 'badge', 'sound']);
  return isGranted(status);
}
