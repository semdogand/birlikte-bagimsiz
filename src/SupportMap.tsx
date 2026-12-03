import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { Center } from "./types";
export default function SupportMap({ centers }: { centers: Center[] }) {
  return (
    <MapContainer
      center={[39.1, 32.5]}
      zoom={6}
      scrollWheelZoom={false}
      className="map"
      aria-label="Destek merkezleri haritası"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıda bulunanlar'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {centers.map((c) => (
        <CircleMarker
          key={c.id}
          center={[c.lat, c.lng]}
          radius={11}
          pathOptions={{
            color: "#143f38",
            fillColor: "#d2e9ac",
            fillOpacity: 1,
          }}
        >
          <Popup>
            <strong>{c.name}</strong>
            <p>{c.address}</p>
            <a href={`tel:${c.phone}`}>ALO {c.phone}</a>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
