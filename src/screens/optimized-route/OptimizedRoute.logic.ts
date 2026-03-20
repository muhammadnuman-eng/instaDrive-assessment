import { useCallback, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { optimizeDeliveriesWithOsrm } from '../../services/routeOptimizer';
import { useAppState } from '../../state/AppStateContext';
import { DeliveryItem } from '../../types/app';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type OptimizedStop = DeliveryItem & {
  durationSeconds: number;
  distanceMeters: number;
  optimizationScore: number;
};

export const useOptimizedRouteLogic = () => {
  const navigation = useNavigation<NavProp>();
  const { deliveries, currentLocation, markDelivered } = useAppState();
  const [optimizedStops, setOptimizedStops] = useState<OptimizedStop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const calculateRoute = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await optimizeDeliveriesWithOsrm(deliveries, currentLocation);
      setOptimizedStops(result);
    } catch {
      setError('Unable to optimize route right now.');
    } finally {
      setLoading(false);
    }
  }, [deliveries, currentLocation]);

  useEffect(() => {
    calculateRoute();
  }, [calculateRoute]);

  const onMarkDelivered = (id: string) => {
    markDelivered(id);
  };

  const onRetry = () => {
    calculateRoute();
  };

  const pendingStops: DeliveryItem[] = optimizedStops.map(stop => ({
    id: stop.id,
    orderId: stop.orderId,
    customerName: stop.customerName,
    address: stop.address,
    status: stop.status,
    latitude: stop.latitude,
    longitude: stop.longitude,
    trafficLevel: stop.trafficLevel,
  }));

  const displayStops = optimizedStops.map(stop => ({
    ...stop,
    distanceLabel: `${(stop.distanceMeters / 1000).toFixed(1)} km`,
    durationLabel: `${Math.round(stop.durationSeconds / 60)} min`,
  }));

  const onBackToDeliveries = () => {
    navigation.navigate('Deliveries');
  };

  return {
    currentLocation,
    pendingStops,
    optimizedStops: displayStops,
    loading,
    error,
    onRetry,
    onMarkDelivered,
    onBackToDeliveries,
  };
};

