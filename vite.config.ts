import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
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


function sitewideSectionsInjector() {
  return {
    name: 'fjx-sitewide-sections-injector',
    closeBundle() {
      const outputDirectory = path.resolve(process.cwd(), 'dist');
      if (!existsSync(outputDirectory)) return;

      function injectIntoHtml(directory) {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
          const filePath = path.join(directory, entry.name);
          if (entry.isDirectory()) {
            injectIntoHtml(filePath);
            continue;
          }
          if (!entry.isFile() || !entry.name.endsWith('.html')) continue;

          const relativePath = path.relative(outputDirectory, filePath).split(path.sep).join('/');
          // Homepage and dedicated portfolio gallery already render their own portfolio.
          if (relativePath === 'index.html' || relativePath === 'portfolio/index.html') continue;

          let html = readFileSync(filePath, 'utf8');
          if (html.includes('/fjx-sitewide-sections.js')) continue;
          const scriptTag = '  <script defer src="/fjx-sitewide-sections.js"></script>\\n';
          if (html.includes('</body>')) html = html.replace('</body>', scriptTag + '</body>');
          else html += '\\n' + scriptTag;
          writeFileSync(filePath, html, 'utf8');
        }
      }
      injectIntoHtml(outputDirectory);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), sitewideSectionsInjector()],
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
