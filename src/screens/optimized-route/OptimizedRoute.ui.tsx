import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import AppButton from '../../components/common/AppButton';
import ScreenShell from '../../components/common/ScreenShell';
import RouteMap from '../../components/map/RouteMap';
import { DeliveryItem } from '../../types/app';
import { styles } from './OptimizedRoute.styles';

type UiStop = DeliveryItem & {
  distanceLabel: string;
  durationLabel: string;
};

type Props = {
  currentLocation: { latitude: number; longitude: number };
  pendingStops: DeliveryItem[];
  optimizedStops: UiStop[];
  loading: boolean;
  error: string;
  onRetry: () => void;
  onMarkDelivered: (id: string) => void;
  onBackToDeliveries: () => void;
};

export default function OptimizedRouteUI({
  currentLocation,
  pendingStops,
  optimizedStops,
  loading,
  error,
  onRetry,
  onMarkDelivered,
  onBackToDeliveries,
}: Props) {
  return (
    <ScreenShell>
      <ScrollView
        style={styles.contentTopGap}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Pressable onPress={onBackToDeliveries} style={styles.backButton}>
            <Text style={styles.backIcon}>{'<'}</Text>
          </Pressable>
          <Text style={styles.title}>Optimized Route</Text>
        </View>
        <Text style={styles.subtitle}>
          Route order is dynamically prioritized by distance, travel time, and
          traffic weight.
        </Text>

        <View style={styles.mapCard}>
          <RouteMap driverLocation={currentLocation} stops={pendingStops} />
          <View style={styles.mapMeta}>
            <Text style={styles.mapLabel}>Driver current location</Text>
            <Text style={styles.mapValue}>
              {currentLocation.latitude.toFixed(4)},{' '}
              {currentLocation.longitude.toFixed(4)}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Stops in best order</Text>
        {!!loading && <Text style={styles.stateText}>Calculating best route...</Text>}
        {!!error && <Text style={styles.stateText}>{error}</Text>}

        <View style={styles.listContent}>
          {optimizedStops.map((item, index) => (
            <View key={item.id} style={styles.routeCard}>
              <Text style={styles.routeIndex}>STOP {index + 1}</Text>
              <Text style={styles.routeTitle}>{item.customerName}</Text>
              <Text style={styles.routeAddress}>{item.address}</Text>
              <Text style={styles.routeMeta}>
                {item.distanceLabel} · {item.durationLabel} · Traffic {item.trafficLevel}x
              </Text>

              <Pressable
                onPress={() => onMarkDelivered(item.id)}
                style={styles.routeAction}>
                <Text style={styles.routeActionLabel}>Mark as delivered</Text>
              </Pressable>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <AppButton title="Recalculate Route" onPress={onRetry} />
          <AppButton title="Back to Deliveries" onPress={onBackToDeliveries} />
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

