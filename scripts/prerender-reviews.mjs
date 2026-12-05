import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, 'reviews/index.html');
const html = await readFile(htmlPath, 'utf8');
const vite = await createServer({
  configFile: path.join(rootDir, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const [{ default: ReviewsPage }, { CurrencyProvider }] = await Promise.all([
    vite.ssrLoadModule('/src/components/ReviewsPage.tsx'),
    vite.ssrLoadModule('/src/context/CurrencyContext.tsx'),
  ]);
  const markup = renderToString(
    createElement(CurrencyProvider, null, createElement(ReviewsPage)),
  );
  const rootStart = html.indexOf('<div id="root">');
  const clientEntry = html.indexOf('<script type="module" src="/src/main.tsx"></script>');
  if (rootStart === -1 || clientEntry === -1 || clientEntry <= rootStart) {
    throw new Error('Could not locate the reviews root and client entry in reviews/index.html');
  }
  const prerenderedRoot = '<div id="root" data-prerendered="true">' + markup + '</div>\n    ';
  const output = html.slice(0, rootStart) + prerenderedRoot + html.slice(clientEntry);
  await writeFile(htmlPath, output);
  console.log('Prerendered the complete local reviews dataset into reviews/index.html.');
} finally {
  await vite.close();
}
