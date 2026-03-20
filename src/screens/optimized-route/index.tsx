import React from 'react';
import OptimizedRouteUI from './OptimizedRoute.ui';
import { useOptimizedRouteLogic } from './OptimizedRoute.logic';

export default function OptimizedRouteScreen() {
  const vm = useOptimizedRouteLogic();
  return <OptimizedRouteUI {...vm} />;
}

