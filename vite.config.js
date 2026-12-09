import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE lets the same code build for a sub-path or a static preview ("./").
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
});
