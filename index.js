/**
 * @format
 */

import { AppRegistry } from 'react-native';

import App from './App';
import { name as appName } from './app.json';
import { registerBackgroundMessageHandler } from './src/services/notifications';

// Must run before AppRegistry — handles data-only FCM messages in background/quit.
registerBackgroundMessageHandler();

AppRegistry.registerComponent(appName, () => App);
