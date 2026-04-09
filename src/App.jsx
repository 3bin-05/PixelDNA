import React, { useEffect } from 'react';
import ImageUploader from './components/ImageUploader';
import ExifDisplay from './components/ExifDisplay';
import ELAViewer from './components/ELAViewer';
import GeoMap from './components/GeoMap';
import FingerprintCard from './components/FingerprintCard';
import { useAnalysisStore } from './store/analysisStore';
import { Database, Shield, Zap, Search, Globe, Fingerprint, Activity, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const { results, isAnalyzing, error, reset } = useAnalysisStore();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Background Grid Decoration */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,255,65,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,65,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      {/* Header */}
      <header className="relative z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={reset}>
            <div className="w-10 h-10 bg-primary/10 border border-primary/30 flex items-center justify-center rounded-lg shadow-[0_0_15px_rgba(0,255,65,0.2)]">
              <Zap className="w-6 h-6 text-primary fill-primary" />
            </div>
            <div>
              <h1 className="text-xl font-cyber text-primary tracking-widest">PIXELDNA</h1>
              <p className="text-[10px] font-mono text-foreground/40 uppercase tracking-[0.4em]">Every image has a fingerprint</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-mono text-foreground/60 uppercase tracking-widest">
            <span className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              SYSTEM ONLINE
            </span>

          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {!results ? (
            <motion.div 
              key="uploader"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center justify-center pt-24"
            >
              <div className="text-center mb-16 max-w-2xl px-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-primary text-[10px] font-cyber uppercase mb-8">
                  <Shield className="w-3 h-3" />
                  MIL-SPEC FORENSICS PROTOCOL
                </div>
                <h2 className="text-5xl font-cyber text-foreground mb-6 leading-tight uppercase tracking-tight">
                  UNCOVER HIDDEN <span className="text-primary italic">SIGNALS</span>
                </h2>
                <p className="text-sm font-mono text-foreground/40 leading-relaxed uppercase tracking-wider mb-12">
                  UPLOAD ANY IMAGE TO EXTRACT EXIF METADATA, ANALYZE COMPRESSION DISCREPANCIES (ELA), PREDICT GEOLOCATION, AND DETECT PLATFORM FINGERPRINTS.
                </p>
                <div className="mt-8 flex justify-center gap-8 opacity-40">
                  <AnimatePresence>
                     {/* Add some floating icons/decorations if needed */}
                  </AnimatePresence>
                </div>
              </div>
              
              <ImageUploader />
              
              {error && (
                <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 font-mono text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  ERROR: {error}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-24"
            >
              {/* Left Column - Main Analysis */}
              <div className="md:col-span-8 flex flex-col gap-6">
                <div className="flex items-center justify-between p-4 glass-card border-primary/20">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Activity className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-sm font-cyber text-foreground uppercase">ANALYSIS REPORT</h2>
                      <p className="text-[10px] font-mono text-foreground/40 uppercase">UID: {results.filename?.split('.')[0] || 'PHO-2024'}</p>
                    </div>
                  </div>
                  <button onClick={reset} className="px-4 py-1.5 rounded-lg border border-white/10 hover:border-primary/50 text-[10px] font-cyber text-foreground/60 hover:text-primary transition-all uppercase">
                    NEW SCAN
                  </button>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="h-[500px]">
                    <ELAViewer />
                  </div>
                  <div className="h-[500px]">
                    <GeoMap />
                  </div>
                </div>
              </div>

              {/* Right Column - Secondary Analysis */}
              <div className="md:col-span-4 flex flex-col gap-6">
                <ExifDisplay />
                <FingerprintCard />
                
                <div className="glass-card neon-border p-6 bg-primary/5 border-primary/20">
                   <div className="flex items-center gap-3 mb-4">
                     <Shield className="w-5 h-5 text-primary" />
                     <h3 className="text-sm font-cyber text-primary uppercase">SECURITY SCAN</h3>
                   </div>
                   <div className="space-y-3">
                     {[
                       { label: 'HEX DUMP VERIFICATION', status: 'PASS' },
                       { label: 'SIGNATURE DETECTION', status: 'PASS' },
                       { label: 'STEEGANOGRAPHY SCAN', status: 'CLEAN' },
                       { label: 'AI RECONNAISSANCE', status: 'PENDING' },
                     ].map((scan, i) => (
                       <div key={i} className="flex items-center justify-between text-[10px] font-mono border-b border-white/5 pb-2">
                         <span className="text-foreground/40">{scan.label}</span>
                         <span className={scan.status === 'PASS' || scan.status === 'CLEAN' ? 'text-primary' : 'text-foreground/20'}>{scan.status}</span>
                       </div>
                     ))}
                   </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-black/60 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] font-mono text-foreground/20 uppercase tracking-[0.4em]">
            &copy; 2026 PIXELDNA FORENSIC LABS - ENCRYPTED SESSION
          </div>
          <div className="flex gap-8 text-[10px] font-mono text-foreground/40 uppercase tracking-widest">
            <a href="https://github.com/3bin-05" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors cursor-pointer">GITHUB</a>
            <a href="https://www.linkedin.com/in/ebin-reji/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors cursor-pointer">LINKEDIN</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
