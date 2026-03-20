import React from 'react';
import DeliveriesUI from './Deliveries.ui';
import { useDeliveriesLogic } from './Deliveries.logic';

export default function DeliveriesScreen() {
  const vm = useDeliveriesLogic();
  return <DeliveriesUI {...vm} />;
}

