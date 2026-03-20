import React from 'react';
import { DeliveryItem } from '../../../types/app';
import RouteMapUI from './RouteMap.ui';
import { useRouteMapLogic } from './RouteMap.logic';

type Props = {
  driverLocation: { latitude: number; longitude: number };
  stops: DeliveryItem[];
};

export default function RouteMap({ driverLocation, stops }: Props) {
  const vm = useRouteMapLogic(driverLocation, stops);
  return <RouteMapUI {...vm} />;
}

