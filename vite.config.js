import os from 'node:os';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Store Vite's cache outside OneDrive to prevent EPERM file-lock errors
  cacheDir: path.join(os.tmpdir(), 'vite-portfolio-cache'),
});
