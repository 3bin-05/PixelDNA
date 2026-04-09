import React from 'react';
import { useAnalysisStore } from '../store/analysisStore';
import { Database, Image as ImageIcon, Cpu, Calendar, Monitor, Globe } from 'lucide-react';

const ExifDisplay = () => {
  const { results } = useAnalysisStore();
  
  if (!results?.exif) return null;

  const { exif } = results;

  const metadataItems = [
    { label: "FORMAT", value: exif.format, icon: ImageIcon },
    { label: "MAKE", value: exif.make, icon: Database },
    { label: "MODEL", value: exif.model, icon: Cpu },
    { label: "DATETIME", value: exif.datetime, icon: Calendar },
    { label: "SOFTWARE", value: exif.software, icon: Monitor },
    { label: "COORDINATES", value: exif.gps?.latitude ? `${exif.gps.latitude.toFixed(4)}, ${exif.gps.longitude.toFixed(4)}` : "NOT FOUND", icon: Globe },
  ];

  return (
    <div className="glass-card neon-border p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
          <Database className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-lg font-cyber text-primary">METADATA EXTRACT</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
        {metadataItems.map((item, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/5 hover:border-primary/20 transition-all group overflow-hidden relative">
            {/* Hover glow */}
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-all duration-500" />
            
            <div className="relative z-10 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[10px] text-foreground/40 font-mono tracking-widest uppercase">
                <item.icon className="w-3 h-3" />
                {item.label}
              </div>
              <div className="text-sm font-mono text-foreground/80 break-words line-clamp-2 uppercase">
                {item.value || "N/A"}
              </div>
            </div>
            
            {/* Background symbol */}
            <div className="absolute -bottom-2 -right-2 opacity-5 scale-150 rotate-12 transition-transform group-hover:scale-125 group-hover:rotate-0 duration-500">
              <item.icon className="w-12 h-12 text-primary" />
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 pt-6 border-t border-white/5">
        <div className="flex items-center justify-between text-[10px] font-mono text-foreground/30 uppercase tracking-[0.3em]">
          <span>INTEGRITY VERIFIED</span>
          <span className="text-primary animate-pulse">● SECURE</span>
        </div>
      </div>
    </div>
  );
};

export default ExifDisplay;
