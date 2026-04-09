import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import { useAnalysisStore } from '../store/analysisStore';
import { MapPin, Globe, Loader, AlertTriangle, Database } from 'lucide-react';

// Fix for default marker icon in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const GeoMap = () => {
  const { results } = useAnalysisStore();
  
  if (!results) return null;

  const hasGps = results.exif?.gps?.latitude && results.exif?.gps?.longitude;
  const geo = results.geolocation;
  const isTrained = geo?.is_trained !== false;

  const position = hasGps 
    ? [results.exif.gps.latitude, results.exif.gps.longitude] 
    : (isTrained ? [geo.coordinates_estimate.latitude, geo.coordinates_estimate.longitude] : [20, 0]);
    
  const zoom = hasGps ? 13 : (isTrained ? 5 : 2);

  return (
    <div className="glass-card neon-border p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/20">
            <Globe className="w-5 h-5 text-secondary" />
          </div>
          <h3 className="text-lg font-cyber text-secondary uppercase tracking-widest">GEO-FORENSICS</h3>
        </div>
        
        <div className="flex gap-4">
          <div className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col items-end">
            <span className="text-[10px] font-mono text-foreground/40 uppercase">LAT</span>
            <span className="text-sm font-cyber text-secondary">{hasGps ? results.exif.gps.latitude.toFixed(4) : (isTrained ? geo.coordinates_estimate.latitude.toFixed(4) : '--')}</span>
          </div>
          <div className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col items-end">
            <span className="text-[10px] font-mono text-foreground/40 uppercase">LON</span>
            <span className="text-sm font-cyber text-secondary">{hasGps ? results.exif.gps.longitude.toFixed(4) : (isTrained ? geo.coordinates_estimate.longitude.toFixed(4) : '--')}</span>
          </div>
        </div>
      </div>

      <div className="relative flex-grow rounded-xl overflow-hidden bg-black/60 border border-white/5 h-[300px] z-0">
        <MapContainer 
          center={position} 
          zoom={zoom} 
          scrollWheelZoom={false}
          className="w-full h-full grayscale opacity-80"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {(hasGps || isTrained) && (
            <>
              <Marker position={position}>
                <Popup className="font-mono text-xs">
                  {hasGps ? "EXIF GPS COORDINATES FOUND" : "ML PREDICTED ORIGIN"}
                </Popup>
              </Marker>
              <Circle 
                center={position} 
                radius={hasGps ? 500 : 50000} 
                pathOptions={{ color: '#00ffff', fillColor: '#00ffff' }} 
              />
            </>
          )}
        </MapContainer>
        
        {/* Status Overlays */}
        {!isTrained && (
          <div className="absolute inset-0 z-[1001] bg-black/40 backdrop-blur-sm flex items-center justify-center p-6 text-center pointer-events-none">
            <div className="glass-card bg-black/60 border-yellow-500/20 p-6 max-w-[280px]">
              <AlertTriangle className="w-8 h-8 text-yellow-500 mx-auto mb-3 animate-pulse" />
              <div className="text-xs font-cyber text-yellow-500 uppercase tracking-tighter mb-2">Geolocation Engine Offline</div>
              <p className="text-[10px] font-mono text-foreground/60 leading-relaxed uppercase">
                Requires trained GSV-Cities checkpoint for active forensic mapping.
              </p>
            </div>
          </div>
        )}

        {/* ML Prediction Overlay (Only show if trained or if we have EXIF) */}
        {(isTrained || hasGps) && (
          <div className="absolute bottom-4 right-4 z-[1000] p-4 bg-black/80 backdrop-blur-xl rounded-xl border border-secondary/30 shadow-2xl max-w-[200px]">
            <div className="flex items-center gap-2 text-[10px] text-secondary font-mono tracking-widest uppercase mb-2">
              {hasGps ? <Database className="w-3 h-3" /> : <Loader className="w-3 h-3 animate-spin" />}
              {hasGps ? "METADATA SOURCE" : "ML PREDICTION"}
            </div>
            <div className="text-sm font-cyber text-foreground leading-tight mb-1 uppercase">
              {hasGps ? (results.exif.city || "Native GPS") : geo.predicted_country}
            </div>
            <p className="text-[10px] font-mono text-foreground/60 uppercase">
              {hasGps ? "Verified Metadata" : geo.predicted_region}
            </p>
          </div>
        )}
      </div>
      
      <div className="mt-4 flex flex-col gap-2">
        {!hasGps && isTrained && (
          <div className="flex items-center gap-3 p-3 bg-secondary/5 border border-secondary/20 rounded-xl">
            <MapPin className="w-5 h-5 text-secondary" />
            <p className="text-[10px] font-mono text-secondary uppercase tracking-widest leading-tight">
              NO NATIVE GPS - ESTIMATING ORIGIN VIA VISUAL FINGERPRINTING
            </p>
          </div>
        )}
        
        {!isTrained && (
          <div className="flex items-center gap-3 p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-xl">
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            <p className="text-[10px] font-mono text-yellow-500 uppercase tracking-widest leading-tight">
              AWAITING TRAINING DATASET - CURRENTLY IN BASELINE MODE
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeoMap;
