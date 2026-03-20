import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { DeliveryItem } from '../../../types/app';
import { styles } from './DeliveryCard.styles';

type Props = {
  item: DeliveryItem;
  onMarkDelivered?: (id: string) => void;
};

export default function DeliveryCardUI({ item, onMarkDelivered }: Props) {
  const isPending = item.status === 'pending';

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.orderId}>{item.orderId}</Text>
        <Text style={[styles.status, isPending ? styles.pending : styles.delivered]}>
          {item.status}
        </Text>
      </View>

      <Text style={styles.customer}>{item.customerName}</Text>
      <Text style={styles.address}>{item.address}</Text>

      {isPending && !!onMarkDelivered && (
        <Pressable
          onPress={() => onMarkDelivered(item.id)}
          style={styles.actionButton}>
          <Text style={styles.actionLabel}>Mark Delivered</Text>
        </Pressable>
      )}
    </View>
  );
}

