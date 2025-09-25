import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({

plugins: [react()],
  base: '/skyler-portfoli/',
  build: {
    chunkSizeWarningLimit: 1000, // ✅ number, not "npm"
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
     
        
      },
      
    },
  },
});