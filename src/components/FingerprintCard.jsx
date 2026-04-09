import React from 'react';
import { useAnalysisStore } from '../store/analysisStore';
import { Shield, Share2, Smartphone, Cpu, ShieldAlert, Binary, Fingerprint } from 'lucide-react';

const FingerprintCard = () => {
  const { results } = useAnalysisStore();
  
  if (!results?.platform_fingerprint) return null;

  const { platform_fingerprint, hardware_info, exif } = results;

  // Metadata availability check
  const hasHardwareInfo = hardware_info && hardware_info.make !== 'Unknown';

  return (
    <div className="glass-card neon-border p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
          <Fingerprint className="w-5 h-5 text-accent" />
        </div>
        <h3 className="text-lg font-cyber text-accent uppercase">Device & Platform Trace</h3>
      </div>

      <div className="flex-grow flex flex-col gap-6">
        {/* Hardware Identity Section */}
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-4 h-4 text-accent/60" />
            <span className="text-[10px] font-mono text-foreground/40 uppercase tracking-widest">Hardware Identity</span>
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="text-xl font-cyber text-foreground uppercase">
              {hasHardwareInfo ? `${hardware_info.make} ${hardware_info.model}` : "No Identity Metadata"}
            </div>
            {hardware_info?.software && (
              <span className="text-[10px] font-mono text-foreground/40 italic">OS/Software: {hardware_info.software}</span>
            )}
          </div>
          
          {!hasHardwareInfo && (
            <div className="mt-3 text-[10px] font-mono text-red-400/80 uppercase">
              ⚠️ Metadata Purged - Relying on Signal Analysis
            </div>
          )}
        </div>

        {/* Platform Prediction Section */}
        <div className="p-6 rounded-2xl bg-black/40 border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Share2 className="w-16 h-16 text-accent" />
          </div>
          
          <div className="relative z-10">
            <span className="text-[10px] font-mono text-foreground/40 uppercase tracking-[0.2em] mb-2 block">
              AI Processing Path
            </span>
            <div className="text-2xl font-cyber text-foreground uppercase mb-2">
              {platform_fingerprint.predicted_platform}
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent shadow-[0_0_10px_#ff00ff]" 
                  style={{ width: `${platform_fingerprint.confidence * 100}%` }} 
                />
              </div>
              <span className="text-xs font-mono text-accent">{(platform_fingerprint.confidence * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>

        {/* PRNU / Sensor ID Section */}
        <div className="p-4 rounded-xl bg-black/40 border border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <Binary className="w-4 h-4 text-accent/60" />
            <span className="text-[10px] font-mono text-foreground/40 uppercase tracking-widest">Sensor Fingerprint (PRNU)</span>
          </div>
          <div className="text-[9px] font-mono text-accent/70 break-all leading-tight">
            {hardware_info?.sensor_hash || "ANALYSIS_FAILED"}
          </div>
          <div className="mt-2 text-[8px] font-mono text-foreground/30 uppercase">
            Unique sensor signature derived from silicon non-uniformity
          </div>
        </div>

        {/* Forensic Flags */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col gap-2">
            <Shield className="w-4 h-4 text-accent/60" />
            <span className="text-[10px] font-mono text-foreground/40 uppercase">EXIF Verify</span>
            <span className={`text-[10px] font-cyber ${hasHardwareInfo ? 'text-green-400' : 'text-yellow-400'}`}>
              {hasHardwareInfo ? 'MATCH_FOUND' : 'STRIPPED'}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col gap-2">
            <ShieldAlert className="w-4 h-4 text-accent/60" />
            <span className="text-[10px] font-mono text-foreground/40 uppercase">Integrity</span>
            <span className={`text-[10px] font-cyber ${platform_fingerprint.confidence > 0.9 ? 'text-green-400' : 'text-accent'}`}>
              {platform_fingerprint.confidence > 0.9 ? 'HIGH_CONFIDENCE' : 'NOMINAL'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FingerprintCard;
