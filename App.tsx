import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { AppStateProvider } from './src/state/AppStateContext';
import NotificationBootstrap from './src/components/app/NotificationBootstrap';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AppStateProvider>
        <NotificationBootstrap />
        <RootNavigator />
      </AppStateProvider>
    </SafeAreaProvider>
  );
}
