import { createHash } from 'node:crypto';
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

      // Give the shared script a content-derived URL so browsers and edge caches
      // cannot keep serving an older version after its contents change.
      const sectionsScriptPath = path.resolve(process.cwd(), 'public', 'fjx-sitewide-sections.js');
      const sectionsScriptVersion = existsSync(sectionsScriptPath)
        ? createHash('sha256').update(readFileSync(sectionsScriptPath)).digest('hex').slice(0, 12)
        : 'unversioned';
      const sectionsScriptTag = `  <script defer src="/fjx-sitewide-sections.js?v=${sectionsScriptVersion}"></script>\n`;
      const sectionsScriptPattern = /<script\b[^>]*src=["'][^"']*\/fjx-sitewide-sections\.js(?:\?[^"']*)?["'][^>]*>\s*<\/script>\s*/i;

      function injectIntoHtml(directory) {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
          const filePath = path.join(directory, entry.name);
          if (entry.isDirectory()) {
            injectIntoHtml(filePath);
            continue;
          }
          if (!entry.isFile() || !entry.name.endsWith('.html')) continue;

          const relativePath = path.relative(outputDirectory, filePath).split(path.sep).join('/');
          let html = readFileSync(filePath, 'utf8');

          // Keep every rendered Book Now link on every static page aligned with
          // the canonical booking URL, including pages generated from public HTML.
          html = html.replaceAll(
            'https://calendar.app.google/S23mhjJCcXo7M2HE7',
            'https://calendar.app.google/rcBrto9c1AcELdXE8',
          );

          // Never inject sitewide sections into the homepage. It renders its own
          // header, theme, and portfolio, but its booking link is normalized above.
          if (relativePath === 'index.html') {
            writeFileSync(filePath, html, 'utf8');
            continue;
          }

          const hasPageHeader = /<header\b/i.test(html);
          const isStaticServicePage = /<header\b[^>]*class=["'][^"']*\btop\b[^"']*["']/i.test(html);

          // Reset unintended top whitespace on every static page with a site header.
          // The React homepage is explicitly excluded above and remains unchanged.
          if (hasPageHeader && !html.includes('/fjx-header-spacing.css')) {
            const spacingTag = '  <link rel="stylesheet" href="/fjx-header-spacing.css" />\n';
            if (html.includes('</head>')) html = html.replace('</head>', spacingTag + '</head>');
            else html = spacingTag + html;
          }

          // The static service templates use their own header markup. Load the
          // parity layer only on those pages so unrelated static pages are untouched.
          if (isStaticServicePage && !html.includes('/fjx-service-page-parity.css')) {
            const styleTag = '  <link rel="stylesheet" href="/fjx-service-page-parity.css" />\n';
            if (html.includes('</head>')) html = html.replace('</head>', styleTag + '</head>');
            else html = styleTag + html;
          }

          // Replace any existing unversioned/old-version reference, or add the script.
          if (sectionsScriptPattern.test(html)) {
            html = html.replace(sectionsScriptPattern, sectionsScriptTag);
          } else if (!html.includes('/fjx-sitewide-sections.js')) {
            if (html.includes('</body>')) html = html.replace('</body>', sectionsScriptTag + '</body>');
            else html += '\n' + sectionsScriptTag;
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
        refundPolicy: fileURLToPath(new URL('./refund-policy/index.html', import.meta.url)),
        usaCanadaTeamStore: fileURLToPath(
          new URL('./usa-canada-team-store-setup-management/index.html', import.meta.url),
        ),
      },
    },
  },
});
