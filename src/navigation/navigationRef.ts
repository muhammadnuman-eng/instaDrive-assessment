import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './types';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export const navigateToDeliveries = () => {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.navigate('Deliveries');
};
