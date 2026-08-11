import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Branch } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface RealLeafletMapProps {
  branches: Branch[];
  selectedBranch?: Branch | null;
  onSelectBranch?: (branch: Branch) => void;
  height?: string;
  zoom?: number;
  center?: [number, number];
  interactive?: boolean;
}

// Custom DivIcon creator for Leaflet with colored status pulse
const createCustomMarkerIcon = (status: 'ACTIVE' | 'LOW_STOCK' | 'OFFLINE', isSelected: boolean) => {
  const colorClass = status === 'ACTIVE' ? '#10b981' : status === 'LOW_STOCK' ? '#f59e0b' : '#ef4444';
  const pulseClass = status === 'ACTIVE' ? 'animate-ping' : '';
  const scale = isSelected ? 'scale-125' : 'scale-100';

  const html = `
    <div style="position: relative; width: 36px; height: 36px; display: flex; items-center: center; justify-content: center; transform: ${scale}; transition: transform 0.2s ease;">
      <div style="position: absolute; width: 12px; height: 12px; background-color: ${colorClass}; opacity: 0.6; border-radius: 50%;" class="${pulseClass}"></div>
      <div style="position: relative; width: 28px; height: 28px; background-color: #1e143b; border: 2px solid ${colorClass}; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      </div>
    </div>
  `;

  return L.divIcon({
    html: html,
    className: 'custom-leaflet-pin',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
};

// Component to dynamically recenter map when selectedBranch changes
const MapRecenter: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [center, zoom, map]);
  return null;
};

export const RealLeafletMap: React.FC<RealLeafletMapProps> = ({
  branches,
  selectedBranch,
  onSelectBranch,
  height = '450px',
  zoom = 5,
  center = [-2.5489, 118.0149], // Indonesia Center GPS
  interactive = true,
}) => {
  const activeCenter: [number, number] = selectedBranch
    ? [selectedBranch.lat, selectedBranch.lng]
    : center;

  const activeZoom = selectedBranch ? 11 : zoom;

  return (
    <div style={{ height }} className="w-full rounded-2xl overflow-hidden shadow-inner border border-slate-200/80 relative z-0">
      <MapContainer
        center={activeCenter}
        zoom={activeZoom}
        scrollWheelZoom={interactive}
        dragging={interactive}
        zoomControl={interactive}
        style={{ height: '100%', width: '100%', backgroundColor: '#0f172a' }}
      >
        {/* OpenStreetMap TileLayer with Voyager/Dark style tiles */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        <MapRecenter center={activeCenter} zoom={activeZoom} />

        {branches.map((branch) => {
          const isSelected = selectedBranch?.id === branch.id;
          const icon = createCustomMarkerIcon(branch.status, isSelected);

          return (
            <Marker
              key={branch.id}
              position={[branch.lat, branch.lng]}
              icon={icon}
              eventHandlers={{
                click: () => {
                  if (onSelectBranch) onSelectBranch(branch);
                },
              }}
            >
              <Popup className="real-leaflet-popup">
                <div className="p-1 min-w-[200px] font-sans">
                  <div className="flex items-center gap-2 mb-1.5">
                    <img
                      src={branch.imageUrl}
                      alt={branch.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-900 leading-tight">{branch.name}</h4>
                      <p className="text-[10px] text-slate-500 font-semibold">{branch.city}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-200/80 text-[11px] space-y-1 mb-2">
                    <div className="flex justify-between font-medium text-slate-600">
                      <span>Status:</span>
                      <span className={`font-bold ${
                        branch.status === 'ACTIVE' ? 'text-emerald-600' : branch.status === 'LOW_STOCK' ? 'text-amber-600' : 'text-rose-600'
                      }`}>
                        {branch.status}
                      </span>
                    </div>
                    <div className="flex justify-between font-medium text-slate-600">
                      <span>Omset:</span>
                      <span className="font-extrabold text-slate-900">
                        Rp {(branch.monthlyRevenue / 1000000).toFixed(1)}M
                      </span>
                    </div>
                  </div>

                  {onSelectBranch && (
                    <button
                      onClick={() => onSelectBranch(branch)}
                      className="w-full bg-[#635bff] hover:bg-[#5046e5] text-white py-1.5 rounded-xl text-xs font-bold shadow-2xs flex items-center justify-center gap-1 transition-all"
                    >
                      <span>Lihat Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};
