import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, 'portfolio/index.html');
const html = await readFile(htmlPath, 'utf8');
const vite = await createServer({
  configFile: path.join(rootDir, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const [
    { default: PortfolioPage },
    { CurrencyProvider },
    { LanguageProvider },
    { stores },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/components/PortfolioPage.tsx'),
    vite.ssrLoadModule('/src/context/CurrencyContext.tsx'),
    vite.ssrLoadModule('/src/context/LanguageContext.tsx'),
    vite.ssrLoadModule('/src/data/content.ts'),
  ]);

  const markup = renderToString(
    createElement(CurrencyProvider, null,
      createElement(LanguageProvider, null, createElement(PortfolioPage))),
  );
  const renderedCards = (markup.match(/data-portfolio-card-content="true"/g) || []).length;
  if (stores.length === 0 || renderedCards !== stores.length) {
    throw new Error('Portfolio prerender mismatch: ' + renderedCards + ' rendered cards vs ' + stores.length + ' source projects.');
  }

  for (const store of stores) {
    for (const value of [store.name, store.category, store.description]) {
      if (!value || !markup.includes(value.replace(/&/g, '&amp;'))) {
        // React escapes text for HTML output; verify the plain text via a conservative escaped form.
        const escaped = String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
        if (!escaped || !markup.includes(escaped)) {
          throw new Error('Portfolio card content missing from prerendered HTML for project: ' + store.name);
        }
      }
    }
  }

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://www.fjxstudio.com/portfolio/#webpage',
    url: 'https://www.fjxstudio.com/portfolio/',
    name: 'FJX Studio Portfolio | InkSoft Store & eCommerce Projects',
    description: 'Examples of InkSoft team stores, apparel storefronts and eCommerce catalog projects supported by FJX Studio.',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: stores.length,
      itemListOrder: 'https://schema.org/ItemListUnordered',
      itemListElement: stores.map((store, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: store.name,
          description: store.description,
          ...(store.liveUrl ? { url: store.liveUrl } : {}),
        },
      })),
    },
  };
  const jsonLd = '<script type="application/ld+json">' +
    JSON.stringify(itemList).replace(/</g, '\\u003c') +
    '</script>';
  const rootStart = html.indexOf('<div id="root"></div>');
  const clientEntry = html.indexOf('<script type="module" src="/src/portfolio.tsx"></script>');
  if (rootStart === -1 || clientEntry === -1 || clientEntry <= rootStart) {
    throw new Error('Could not locate the portfolio root and client entry in portfolio/index.html.');
  }
  const prerenderedRoot = '<div id="root" data-prerendered="true">' + markup + jsonLd + '</div>' + String.fromCharCode(10) + '    ';
  const output = html.slice(0, rootStart) + prerenderedRoot + html.slice(clientEntry);
  await writeFile(htmlPath, output);
  console.log('Prerendered all ' + renderedCards + ' portfolio cards and validated their names, categories and descriptions.');
} finally {
  await vite.close();
}
