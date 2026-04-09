import React, { useState } from 'react';
import { useAnalysisStore } from '../store/analysisStore';
import { Layers, AlertTriangle, CheckCircle, Info, Sliders, Play, Move } from 'lucide-react';

const ELAViewer = () => {
  const { results, previewUrl, elaQuality, setElaQuality, analyzeImage, isAnalyzing } = useAnalysisStore();
  const [viewMode, setViewMode] = useState('heatmap'); // 'original', 'heatmap', 'overlay'
  const [opacity, setOpacity] = useState(0.6);

  if (!results?.ela) return null;

  const { ela } = results;
  const isHeatMap = viewMode === 'heatmap';
  const isOverlay = viewMode === 'overlay';
  const isOriginal = viewMode === 'original';

  const getActivityColor = (activity) => {
    switch (activity) {
      case 'high': return 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] border-red-400';
      case 'medium': return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)] border-yellow-400';
      case 'low': return 'bg-green-500/40 border-green-400/50';
      default: return 'bg-black/40 border-white/5';
    }
  };

  const quadrants = [
    'top-left', 'top-center', 'top-right',
    'mid-left', 'center', 'mid-right',
    'bottom-left', 'bottom-center', 'bottom-right'
  ];

  return (
    <div className="glass-card neon-border p-6 h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Layers className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-cyber text-primary uppercase tracking-widest">ELA FORENSICS</h3>
        </div>
        
        <div className={`px-4 py-1 rounded-full border text-[10px] font-cyber flex items-center gap-2
          ${ela.tampered ? 'border-red-500/30 text-red-500 bg-red-500/5 animate-pulse' : 'border-primary/30 text-primary bg-primary/5'}`}
        >
          {ela.tampered ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
          {ela.tampered ? 'TAMPERING DETECTED' : 'INTEGRITY SECURE'}
        </div>
      </div>

      {/* Main View Container */}
      <div className="relative group rounded-xl overflow-hidden bg-black/90 border border-white/5 aspect-video flex items-center justify-center">
        {/* Original Image */}
        {(isOriginal || isOverlay) && (
          <img 
            src={previewUrl} 
            alt="Source" 
            className="absolute inset-0 w-full h-full object-contain"
          />
        )}

        {/* Heatmap Overlay (JET Colored) */}
        {(isHeatMap || isOverlay) && (
          <img 
            src={ela.heatmap_colored_base64} 
            alt="Heatmap" 
            className="absolute inset-0 w-full h-full object-contain mix-blend-screen transition-opacity duration-300"
            style={{ 
              opacity: isOverlay ? opacity : 1,
              imageRendering: 'pixelated'
            }}
            onError={(e) => console.error("Heatmap load fail:", e)}
          />
        )}

        {/* View Selection Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-1.5 bg-black/80 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl z-20">
          {[
            { id: 'original', label: 'ORIGINAL' },
            { id: 'heatmap', label: 'HEATMAP' },
            { id: 'overlay', label: 'OVERLAY' }
          ].map((mode) => (
            <button 
              key={mode.id}
              onClick={() => setViewMode(mode.id)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-cyber uppercase transition-all
                ${viewMode === mode.id ? 'bg-primary text-black' : 'text-foreground/60 hover:text-white hover:bg-white/5'}`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Confidence Badge */}
        <div className="absolute top-4 right-4 p-3 bg-black/60 backdrop-blur-xl rounded-xl border border-white/5 flex flex-col items-end z-20">
          <span className="text-[10px] font-mono text-foreground/40 uppercase mb-1 tracking-tighter">SUSPICION LEVEL</span>
          <span className={`text-lg font-cyber ${ela.tampered ? 'text-red-500' : 'text-primary'}`}>
            {(ela.tampered_prob * 100).toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sensitivity & Opacity Sliders */}
        <div className="space-y-4 p-4 rounded-xl bg-black/40 border border-white/5">
          {isOverlay && (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-foreground/40 uppercase">
                <span>Overlay Opacity</span>
                <span className="text-primary">{Math.round(opacity * 100)}%</span>
              </div>
              <input 
                type="range" min="0" max="1" step="0.01" 
                value={opacity} onChange={(e) => setOpacity(parseFloat(e.target.value))}
                className="w-full accent-primary h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
              />
            </div>
          )}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px] font-mono text-foreground/40 uppercase">
              <div className="flex items-center gap-2">
                <Sliders className="w-3 h-3" />
                <span>ELA Sensitivity</span>
              </div>
              <span className="text-primary">{elaQuality}%</span>
            </div>
            <div className="flex gap-4 items-center">
              <input 
                type="range" min="70" max="95" step="5" 
                value={elaQuality} onChange={(e) => setElaQuality(parseInt(e.target.value))}
                className="flex-grow accent-primary h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
              />
              <button 
                onClick={() => analyzeImage()}
                disabled={isAnalyzing}
                className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 disabled:opacity-50 transition-colors"
                title="Re-analyze specimen"
              >
                {isAnalyzing ? <div className="w-3 h-3 border-2 border-primary border-t-transparent animate-spin rounded-full" /> : <Play className="w-3 h-3" />}
              </button>
            </div>
          </div>
        </div>

        {/* Suspicion Quadrants Visualization */}
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex gap-4 overflow-hidden">
          <div className="grid grid-cols-3 gap-1 w-24 h-20 shrink-0 border border-white/10 p-1 rounded bg-black/20">
            {quadrants.map(q => {
              const region = ela.suspicious_regions?.find(r => r.quadrant === q);
              return (
                <div 
                  key={q} 
                  className={`rounded-sm border transition-colors duration-500 ${getActivityColor(region?.activity)}`}
                  title={`${q}: ${region?.activity || 'stable'}`}
                />
              );
            })}
          </div>
          <div className="flex-grow overflow-y-auto max-h-20 custom-scrollbar pr-2">
            <h4 className="text-[10px] font-mono text-foreground/40 uppercase mb-2 flex items-center gap-2">
              <Move className="w-3 h-3" /> Suspect Zones
            </h4>
            <div className="space-y-1.5">
              {ela.suspicious_regions?.length > 0 ? ela.suspicious_regions.map((region, i) => (
                <div key={i} className="flex items-center justify-between text-[9px] font-mono">
                  <span className="text-foreground/70 uppercase">{region.quadrant.replace('-', ' ')}</span>
                  <span className={`uppercase font-bold ${region.activity === 'high' ? 'text-red-500' : 'text-yellow-500'}`}>
                    {region.activity}
                  </span>
                </div>
              )) : (
                <div className="text-[9px] font-mono text-foreground/30 uppercase italic">
                  No significant hotspots detected
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Information Panel */}
      <div className="p-4 rounded-xl bg-secondary/5 border border-secondary/20">
        <div className="flex items-center gap-2 text-[10px] text-secondary font-mono tracking-widest uppercase mb-2">
          <Info className="w-3 h-3" />
          Technical Brief
        </div>
        <p className="text-[10px] leading-relaxed text-foreground/60 font-mono italic uppercase">
          JET Spectrum mapping highlights high-frequency compression artifacts. 
          <span className="text-red-500 mx-1">Red areas</span> indicate extreme non-uniformity typical of manual manipulation, 
          while <span className="text-blue-500 mx-1">blue zones</span> represent native compression stability.
        </p>
      </div>
    </div>
  );
};

export default ELAViewer;
