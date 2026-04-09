import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Zap } from 'lucide-react';
import { useAnalysisStore } from '../store/analysisStore';

const ImageUploader = () => {
  const { setImage, analyzeImage, isAnalyzing } = useAnalysisStore();

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setImage(file);
    await analyzeImage(file);
  }, [setImage, analyzeImage]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    multiple: false,
    disabled: isAnalyzing
  });

  return (
    <div className="w-full max-w-4xl mx-auto mb-12">
      <div 
        {...getRootProps()} 
        className={`relative group cursor-pointer transition-all duration-500 rounded-2xl border-2 border-dashed 
          ${isDragActive ? 'border-primary bg-primary/10 shadow-[0_0_30px_rgba(0,255,65,0.2)]' : 'border-white/10 hover:border-primary/50 bg-black/40'}
          ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''}
          p-12 text-center overflow-hidden`}
      >
        <input {...getInputProps()} />
        
        {/* Animated background decoration */}
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
          <div className="grid grid-cols-10 gap-2 w-full h-full">
            {Array.from({ length: 100 }).map((_, i) => (
              <div key={i} className="h-1 bg-primary/20 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className={`p-6 rounded-full bg-black/60 border border-primary/20 group-hover:border-primary/50 transition-all duration-500 ${isAnalyzing ? 'animate-spin' : ''}`}>
            {isAnalyzing ? <Zap className="w-10 h-10 text-primary" /> : <Upload className="w-10 h-10 text-primary group-hover:scale-110 transition-transform" /> }
          </div>
          
          <div>
            <h3 className="text-2xl font-cyber text-primary mb-2">
              {isAnalyzing ? 'DECRYPTING IMAGE...' : 'UPLOAD SPECIMEN'}
            </h3>
            <p className="text-sm text-foreground/60 font-mono tracking-widest">
              {isDragActive ? 'DROP NOW' : 'DRAG & DROP OR CLICK TO INGEST'}
            </p>
          </div>
          
          <div className="flex gap-4 mt-4 text-[10px] items-center text-foreground/40 uppercase tracking-[0.2em] font-mono">
            <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> EXIF</span>
            <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> ELA</span>
            <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> GPS</span>
            <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> ML</span>
          </div>
        </div>
      </div>
      
      {isAnalyzing && (
        <div className="mt-8 w-full bg-white/5 h-1 rounded-full overflow-hidden">
          <div className="h-full bg-primary animate-matrix shadow-[0_0_10px_#00ff41]" style={{ width: '40%' }} />
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
