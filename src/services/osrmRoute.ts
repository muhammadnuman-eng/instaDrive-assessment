type Location = {
  latitude: number;
  longitude: number;
};

type OsrmRouteResult = {
  distanceMeters: number;
  durationSeconds: number;
};

const OSRM_BASE_URL = 'https://router.project-osrm.org/route/v1/driving';

export async function getOsrmRoute(
  from: Location,
  to: Location,
): Promise<OsrmRouteResult> {
  const url =
    `${OSRM_BASE_URL}/` +
    `${from.longitude},${from.latitude};${to.longitude},${to.latitude}` +
    '?overview=false';

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Unable to fetch route from OSRM.');
  }

  const data = (await response.json()) as {
    routes?: Array<{ distance: number; duration: number }>;
  };

  const route = data.routes?.[0];
  if (!route) {
    throw new Error('No route found.');
  }

  return {
    distanceMeters: route.distance,
    durationSeconds: route.duration,
  };
}

