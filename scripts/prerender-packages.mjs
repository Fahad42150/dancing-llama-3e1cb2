import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, 'packages/index.html');
const html = await readFile(htmlPath, 'utf8');
const vite = await createServer({ configFile: path.join(rootDir, 'vite.config.ts'), server: { middlewareMode: true }, appType: 'custom' });

try {
  const [{ default: PackagesPage }, { CurrencyProvider }, { LanguageProvider }] = await Promise.all([
    vite.ssrLoadModule('/src/components/PackagesPage.tsx'),
    vite.ssrLoadModule('/src/context/CurrencyContext.tsx'),
    vite.ssrLoadModule('/src/context/LanguageContext.tsx'),
  ]);
  const markup = renderToString(createElement(CurrencyProvider, null,
    createElement(LanguageProvider, null, createElement(PackagesPage))));
  const rootStart = html.indexOf('<div id="root"></div>');
  const clientEntry = html.indexOf('<script type="module" src="/src/packages.tsx"></script>');
  if (rootStart < 0 || clientEntry <= rootStart) throw new Error('Could not locate packages page root and client entry.');
  const offerCatalog = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://www.fjxstudio.com/packages/#service',
    name: 'FJX Studio eCommerce and Virtual Assistant Support Packages',
    serviceType: ['eCommerce store management', 'Product catalog management', 'Virtual assistant services'],
    provider: { '@type': 'Organization', name: 'FJX Studio', url: 'https://www.fjxstudio.com/' },
    areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'Canada' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Hourly Support Packages',
      itemListElement: [5, 10, 20, 40, 60].map((hours, index) => ({
        '@type': 'Offer',
        name: hours + '-Hour Support Package',
        price: [150, 300, 700, 1400, 2100][index],
        priceCurrency: 'USD',
        itemOffered: { '@type': 'Service', name: hours + ' hours of eCommerce and virtual assistant support' },
      })),
    },
  };
  const jsonLd = '<script type="application/ld+json">' + JSON.stringify(offerCatalog).replace(/</g, '\\u003c') + '</script>';
  const output = html.slice(0, rootStart) + '<div id="root" data-prerendered="true">' + markup + jsonLd + '</div>\n    ' + html.slice(clientEntry);
  await writeFile(htmlPath, output);
  console.log('Prerendered SEO content and structured package offers into /packages/.');
} finally {
  await vite.close();
}
