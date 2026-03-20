import React from 'react';
import { FlatList, Text, View } from 'react-native';
import AppButton from '../../components/common/AppButton';
import ScreenShell from '../../components/common/ScreenShell';
import DeliveryCard from '../../components/delivery/DeliveryCard';
import { DeliveryItem } from '../../types/app';
import { styles } from './Deliveries.styles';

type Props = {
  deliveries: DeliveryItem[];
  pendingCount: number;
  markDelivered: (id: string) => void;
  logout: () => void;
  goToOptimizedRoute: () => void;
};

export default function DeliveriesUI({
  deliveries,
  pendingCount,
  markDelivered,
  logout,
  goToOptimizedRoute,
}: Props) {
  return (
    <ScreenShell>
      <View style={styles.contentTopGap}>
        <Text style={styles.title}>Assigned Deliveries</Text>
        <Text style={styles.subtitle}>
          Pending: {pendingCount} / Total: {deliveries.length}
        </Text>

        <FlatList
          data={deliveries}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <DeliveryCard item={item} onMarkDelivered={markDelivered} />
          )}
        />

        <View style={styles.footer}>
          <AppButton title="Open Optimised Route" onPress={goToOptimizedRoute} />
          <AppButton title="Logout" onPress={logout} />
        </View>
      </View>
    </ScreenShell>
  );
}

