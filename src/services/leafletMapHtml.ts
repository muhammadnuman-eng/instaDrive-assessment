import { DeliveryItem } from '../types/app';

type DriverLocation = {
  latitude: number;
  longitude: number;
};

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

export function buildLeafletMapHtml(
  driver: DriverLocation,
  stops: DeliveryItem[],
): string {
  const markerRows = stops
    .map(
      stop =>
        `L.marker([${stop.latitude}, ${stop.longitude}]).addTo(map)` +
        `.bindPopup("${escapeHtml(stop.customerName)}<br/>${escapeHtml(stop.address)}")` +
        `.bindTooltip("${escapeHtml(stop.customerName)}", { permanent: true, direction: 'top', offset: [0, -10], opacity: 0.9 });`,
    )
    .join('\n');

  return `<!doctype html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <link
      rel="stylesheet"
      href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
      crossorigin=""
    />
    <style>
      html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: #140d23; }
      .leaflet-control-attribution { font-size: 10px; }
      .driver-dot {
        width: 14px;
        height: 14px;
        background: #A855F7;
        border: 2px solid #fff;
        border-radius: 999px;
      }
    </style>
  </head>
  <body>
    <div id="map"></div>
    <script
      src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
      integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
      crossorigin="">
    </script>
    <script>
      const map = L.map('map', { zoomControl: false }).setView([${driver.latitude}, ${driver.longitude}], 12);
      // Use a neutral basemap to avoid yellow tint while keeping clear labels.
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }).addTo(map);
      const driverIcon = L.divIcon({
        className: 'driver-pin',
        html: '<div class="driver-dot"></div>',
        iconSize: [14, 14],
      });
      L.marker([${driver.latitude}, ${driver.longitude}], { icon: driverIcon }).addTo(map).bindPopup('Driver location');
      ${markerRows}
    </script>
  </body>
</html>`;
}

