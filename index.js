/**
 * @format
 */

import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import App from './App';
import { name as appName } from './app.json';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  // Keep handler registered so background/killed notifications are captured.
  console.log('Background message received:', remoteMessage?.messageId);
});

AppRegistry.registerComponent(appName, () => App);
