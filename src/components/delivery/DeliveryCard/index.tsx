import React from 'react';
import { DeliveryItem } from '../../../types/app';
import DeliveryCardUI from './DeliveryCard.ui';

type Props = {
  item: DeliveryItem;
  onMarkDelivered?: (id: string) => void;
};

export default function DeliveryCard(props: Props) {
  return <DeliveryCardUI {...props} />;
}

