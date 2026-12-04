import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the built app works from any folder (or a static host's subpath).
export default defineConfig({
  plugins: [react()],
  base: './',
});
