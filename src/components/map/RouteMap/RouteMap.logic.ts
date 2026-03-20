import { useMemo } from 'react';
import { DeliveryItem } from '../../../types/app';
import { buildLeafletMapHtml } from '../../../services/leafletMapHtml';

type DriverLocation = {
  latitude: number;
  longitude: number;
};

export const useRouteMapLogic = (
  driverLocation: DriverLocation,
  stops: DeliveryItem[],
) => {
  const mapHtml = useMemo(
    () => buildLeafletMapHtml(driverLocation, stops),
    [driverLocation, stops],
  );

  return { mapHtml };
};

