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
          // Never alter the homepage. It renders its own header, theme, and portfolio.
          if (relativePath === 'index.html') continue;

          let html = readFileSync(filePath, 'utf8');
          const hasPageHeader = /<header\\b/i.test(html);
          const isStaticServicePage = /<header\\b[^>]*class=["'][^"']*\\btop\\b[^"']*["']/i.test(html);

          // Reset unintended top whitespace on every static page with a site header.
          // The React homepage is explicitly excluded above and remains unchanged.
          if (hasPageHeader && !html.includes('/fjx-header-spacing.css')) {
            const spacingTag = '  <link rel="stylesheet" href="/fjx-header-spacing.css" />\\n';
            if (html.includes('</head>')) html = html.replace('</head>', spacingTag + '</head>');
            else html = spacingTag + html;
          }

          // The static service templates use their own header markup. Load the
          // parity layer only on those pages so unrelated static pages are untouched.
          if (isStaticServicePage && !html.includes('/fjx-service-page-parity.css')) {
            const styleTag = '  <link rel="stylesheet" href="/fjx-service-page-parity.css" />\\n';
            if (html.includes('</head>')) html = html.replace('</head>', styleTag + '</head>');
            else html = styleTag + html;
          }

          if (!html.includes('/fjx-sitewide-sections.js')) {
            const scriptTag = '  <script defer src="/fjx-sitewide-sections.js"></script>\n';
            if (html.includes('</body>')) html = html.replace('</body>', scriptTag + '</body>');
            else html += '\n' + scriptTag;
          }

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
