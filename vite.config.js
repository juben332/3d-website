import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },
  build: {
    // Raise warning threshold — postprocessing + Three.js bundles are inherently large
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React runtime
          'react-vendor': ['react', 'react-dom'],
          // Animation libraries
          'animation-vendor': ['framer-motion', 'gsap'],
          // Three.js core (shared by both canvases)
          'three-core': ['three', '@react-three/fiber'],
          // Drei helpers (lazy-loaded canvases import from here)
          'three-drei': ['@react-three/drei'],
          // Post-processing (bloom, etc.) — largest chunk
          'three-post': ['@react-three/postprocessing', 'postprocessing'],
        },
      },
    },
  },
})
