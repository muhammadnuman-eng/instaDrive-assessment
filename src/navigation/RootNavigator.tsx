import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppState } from '../state/AppStateContext';
import LoginScreen from '../screens/login';
import PhoneVerificationScreen from '../screens/phone-verification';
import DeliveriesScreen from '../screens/deliveries';
import OptimizedRouteScreen from '../screens/optimized-route';
import { RootStackParamList } from './types';
import { navigationRef } from './navigationRef';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { user } = useAppState();

  const showLogin = !user;
  const showPhoneVerification = !!user && !user.phoneVerified;

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {showLogin && <Stack.Screen name="Login" component={LoginScreen} />}

        {showPhoneVerification && (
          <Stack.Screen
            name="PhoneVerification"
            component={PhoneVerificationScreen}
          />
        )}

        {!!user && user.phoneVerified && (
          <>
            <Stack.Screen name="Deliveries" component={DeliveriesScreen} />
            <Stack.Screen
              name="OptimizedRoute"
              component={OptimizedRouteScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

