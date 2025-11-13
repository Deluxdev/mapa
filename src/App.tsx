import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const LAT = -17.7864237410572;
const LNG = -50.96210471644185;
const ZOOM = 17;

import marker2x from 'leaflet/dist/images/marker-icon-2x.png';
import marker1x from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: marker1x,
  iconRetinaUrl: marker2x,
  shadowUrl: markerShadow,
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function App() {
  const center: [number, number] = [LAT, LNG];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f8fafc', padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 900 }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
          Marcação – Universidade de Rio Verde (Bloco 1)
        </h1>

        <div style={{ height: 520, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
          <MapContainer center={center} zoom={ZOOM} scrollWheelZoom style={{ height: '100%', width: '100%' }}>
            {/* Tiles do OpenStreetMap */}
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />

            {/* Marcador fixo */}
            <Marker position={center}>
              <Popup>
                <div style={{ fontSize: 12 }}>
                  <div style={{ fontWeight: 600 }}>Universidade de Rio Verde</div>
                  <div>Bloco 1</div>
                  <div style={{ marginTop: 4, color: '#64748b' }}>
                    Lat: {LAT.toFixed(6)} | Lng: {LNG.toFixed(6)}
                  </div>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        <p style={{ fontSize: 12, color: '#64748b', marginTop: 8 }}>.
        </p>
      </div>
    </div>
  );
}
