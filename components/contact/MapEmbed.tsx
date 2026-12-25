'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { hasValidCoordinates, siteConfig } from '@/lib/site';

// Free, zero-watermark, no-API-key Esri Canvas tiles matching our Espresso Luxury palette
const TILE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}';

const elitePin = new L.Icon({
  iconUrl:
    'data:image/svg+xml;base64,' +
    btoa(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 40" width="28" height="40">
        <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 26 14 26s14-15.5 14-26C28 6.268 21.732 0 14 0z" fill="#c59b52"/>
        <circle cx="14" cy="14" r="8" fill="#18120e"/>
        <text x="14" y="18.5" text-anchor="middle" font-size="11" font-family="Georgia,serif" fill="#e0be7c" font-style="italic">S</text>
      </svg>`,
    ),
  iconSize: [32, 46],
  iconAnchor: [16, 46],
  popupAnchor: [0, -44],
});

function InvalidateSize() {
  const map = useMap();
  useEffect(() => {
    const id = window.setTimeout(() => map.invalidateSize(), 120);
    return () => window.clearTimeout(id);
  }, [map]);
  return null;
}

export default function MapEmbed() {
  if (!hasValidCoordinates()) {
    return (
      <div className="flex h-[320px] flex-col items-center justify-center gap-4 rounded-2xl border border-[rgba(27,21,17,0.12)] bg-[#1c1511] p-8 text-center text-[#f4efe6] sm:h-[400px]">
        <MapPin size={32} className="text-[#c59b52]" aria-hidden="true" />
        <p className="max-w-sm text-sm text-[#c2b7a8]">{siteConfig.address}</p>
        {siteConfig.googleMapsUrl && (
          <a
            href={siteConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#c59b52] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#18120e]"
          >
            {siteConfig.ui.directionsLabel}
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    );
  }

  const lat = siteConfig.mapCoordinates.lat!;
  const lng = siteConfig.mapCoordinates.lng!;

  return (
    /* isolation: isolate traps Leaflet's z-indexes (200–700) inside this card */
    <div
      className="h-[300px] overflow-hidden rounded-2xl border border-[rgba(197,155,82,0.28)] shadow-[0_24px_60px_-28px_rgba(24,18,14,0.45)] sm:h-[380px] lg:h-[430px]"
      style={{ isolation: 'isolate' }}
    >
      <MapContainer
        center={[lat, lng]}
        zoom={14}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
        aria-label={`Map showing ${siteConfig.name} location`}
      >
        <InvalidateSize />
        <TileLayer
          url={TILE_URL}
          attribution='&copy; <a href="https://www.esri.com/">Esri</a> &copy; OpenStreetMap contributors'
          maxZoom={16}
        />
        <Marker position={[lat, lng]} icon={elitePin}>
          <Popup>
            <div style={{ minWidth: '170px', maxWidth: '240px', lineHeight: 1.5 }}>
              <strong style={{ display: 'block', marginBottom: '4px', fontSize: '0.95rem' }}>
                {siteConfig.name}
              </strong>
              <span style={{ display: 'block', fontSize: '0.78rem', color: '#c2b7a8', marginBottom: '8px' }}>
                {siteConfig.address}
              </span>
              {siteConfig.googleMapsUrl && (
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.78rem', color: '#e0be7c', fontWeight: 600 }}
                >
                  {siteConfig.ui.directionsLabel} ↗
                </a>
              )}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
