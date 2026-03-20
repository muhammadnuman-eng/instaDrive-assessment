import { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../state/AppStateContext';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export const useDeliveriesLogic = () => {
  const navigation = useNavigation<NavProp>();
  const { deliveries, markDelivered, logout } = useAppState();

  const pendingCount = useMemo(
    () => deliveries.filter(item => item.status === 'pending').length,
    [deliveries],
  );

  const goToOptimizedRoute = () => {
    navigation.navigate('OptimizedRoute');
  };

  return {
    deliveries,
    pendingCount,
    markDelivered,
    logout,
    goToOptimizedRoute,
  };
};

