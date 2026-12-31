"use client";

import L from "leaflet";
import { MapContainer, Marker, TileLayer } from "react-leaflet";

const pinIcon = L.divIcon({
  className: "",
  html: '<div style="width:22px;height:22px;border-radius:9999px;background:#123c32;border:4px solid #c7f36b;box-shadow:0 6px 16px rgba(12,42,35,0.45)"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

type LocationPreviewMapProps = {
  lat: number;
  lng: number;
};

/** Small, non-interactive map preview for browser-captured coordinates. */
export default function LocationPreviewMap({
  lat,
  lng,
}: LocationPreviewMapProps) {
  return (
    <div
      role="img"
      aria-label={`Map preview of the captured location at latitude ${lat.toFixed(
        5
      )}, longitude ${lng.toFixed(5)}`}
      className="h-48 w-full overflow-hidden rounded-xl border border-line sm:h-56"
    >
      <MapContainer
        center={[lat, lng]}
        zoom={16}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        dragging={false}
        zoomControl={false}
        touchZoom={false}
        keyboard={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]} icon={pinIcon} />
      </MapContainer>
    </div>
  );
}
