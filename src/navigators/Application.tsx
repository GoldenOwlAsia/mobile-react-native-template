import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import type { ApplicationStackParamList } from '@/types/navigation';
import { Home, SignIn } from '@/screens';
import {
  onNavigationReadyForNotifications,
  useNotificationHandlers,
  useNotificationPermission,
} from '@/services/notifications';
import { useUserStore } from '@/stores';

import { navigationRef } from './navigationRef';

const Stack = createStackNavigator<ApplicationStackParamList>();

const ApplicationNavigator = () => {
  const isLoggedIn = useUserStore(state => state.isLoggedIn);

  useNotificationPermission();
  // Register handlers in `src/services/notifications/handlers/customHandlers.ts`.
  // Pass `onForegroundMessage` below for in-app UI while the app is open.
  useNotificationHandlers({
    // onForegroundMessage: payload => {
    //   // e.g. show a toast with payload.title / payload.body
    // },
  });

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={onNavigationReadyForNotifications}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <Stack.Group>
            <Stack.Screen name="Home" component={Home} />
          </Stack.Group>
        ) : (
          <Stack.Group>
            <Stack.Screen name="SignIn" component={SignIn} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default ApplicationNavigator;
