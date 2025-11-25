import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// Vite configuration for Deskify client
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
});
