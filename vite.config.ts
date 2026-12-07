import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';

const reviewPagesDirectory = fileURLToPath(new URL('./reviews/page/', import.meta.url));
const reviewPageInputs = existsSync(reviewPagesDirectory)
  ? Object.fromEntries(
      readdirSync(reviewPagesDirectory, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => {
          const htmlPath = path.join(reviewPagesDirectory, entry.name, 'index.html');
          return [`reviewsPage${entry.name}`, htmlPath];
        })
        .filter(([, htmlPath]) => existsSync(htmlPath)),
    )
  : {};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        reviews: fileURLToPath(new URL('./reviews/index.html', import.meta.url)),
        ...reviewPageInputs,
        portfolio: fileURLToPath(new URL('./portfolio/index.html', import.meta.url)),
        packages: fileURLToPath(new URL('./packages/index.html', import.meta.url)),
        privacyPolicy: fileURLToPath(new URL('./privacy-policy/index.html', import.meta.url)),
        usaCanadaTeamStore: fileURLToPath(
          new URL('./usa-canada-team-store-setup-management/index.html', import.meta.url),
        ),
      },
    },
  },
});
