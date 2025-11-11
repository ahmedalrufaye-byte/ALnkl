import React from 'react'
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function Map({ from=[33.3152,44.3661], to=[32,44] }:{from?:[number,number], to?:[number,number]}){
  const center = [(from[0]+to[0])/2, (from[1]+to[1])/2]
  const positions = [from, to]
  return (
    <MapContainer center={center as any} zoom={7} scrollWheelZoom={false} className="leaflet-container">
      <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={from as any} />
      <Marker position={to as any} />
      <Polyline positions={positions as any} />
    </MapContainer>
  )
}
