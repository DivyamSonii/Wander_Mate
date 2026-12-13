import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow
});

function MapSection({ showDashboard, cityCoords, destCity }) {
  const mapContainerRef = useRef(null);
  const leafletMapRef = useRef(null);
  const mapMarkerRef = useRef(null);

  useEffect(() => {
    if (!showDashboard || !mapContainerRef.current) return;

    const { lat, lon } = cityCoords;

    if (!leafletMapRef.current) {
      leafletMapRef.current = L.map(mapContainerRef.current).setView([lat, lon], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
      }).addTo(leafletMapRef.current);

      mapMarkerRef.current = L.marker([lat, lon])
        .addTo(leafletMapRef.current)
        .bindPopup(`<b>${destCity}</b><br>Destination City`)
        .openPopup();
    } else {
      leafletMapRef.current.setView([lat, lon], 12);
      mapMarkerRef.current
        .setLatLng([lat, lon])
        .bindPopup(`<b>${destCity}</b><br>Destination City`)
        .openPopup();

      const timer = setTimeout(() => {
        if (leafletMapRef.current) {
          leafletMapRef.current.invalidateSize();
        }
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [showDashboard, cityCoords, destCity]);

  useEffect(() => {
    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
        mapMarkerRef.current = null;
      }
    };
  }, []);

  return (
    <section id="map-section" className="section-card card">
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-map-location"></i> Interactive Destination Map
        </h2>
        <p className="section-sub">
          Visual geographic view centered on{' '}
          <span id="map-city-name">{destCity || 'your destination'}</span>.
        </p>
      </div>
      <div className="map-wrapper">
        <div id="map" ref={mapContainerRef}></div>
      </div>
    </section>
  );
}

export default MapSection;
