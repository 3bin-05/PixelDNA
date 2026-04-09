import { create } from 'zustand';
import axios from 'axios';

export const useAnalysisStore = create((set, get) => ({
  image: null,
  previewUrl: null,
  results: null,
  isAnalyzing: false,
  error: null,
  elaQuality: 90,

  setElaQuality: (quality) => set({ elaQuality: quality }),

  setImage: (file) => {
    if (file) {
      const url = URL.createObjectURL(file);
      set({ image: file, previewUrl: url, results: null, error: null });
    } else {
      set({ image: null, previewUrl: null, results: null, error: null });
    }
  },

  analyzeImage: async (overrideFile = null) => {
    const { image, elaQuality, setAnalyzing, setResults, setError } = get();
    const fileToUpload = overrideFile || image;

    if (!fileToUpload) return;

    setAnalyzing(true);
    
    const formData = new FormData();
    formData.append('file', fileToUpload);

    try {
      const response = await axios.post(`http://localhost:8000/api/analyze?ela_quality=${elaQuality}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResults(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Analysis failed. Make sure the backend is running.');
    }
  },

  setResults: (results) => set({ results, isAnalyzing: false }),
  setAnalyzing: (status) => set({ isAnalyzing: status }),
  setError: (error) => set({ error, isAnalyzing: false }),
  reset: () => set({ image: null, previewUrl: null, results: null, isAnalyzing: false, error: null }),
}));
