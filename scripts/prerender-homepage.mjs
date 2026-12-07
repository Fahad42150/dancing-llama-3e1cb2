import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, 'index.html');
const html = await readFile(htmlPath, 'utf8');
const vite = await createServer({
  configFile: path.join(rootDir, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const [{ default: App }, { CurrencyProvider }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/context/CurrencyContext.tsx'),
  ]);
  const markup = renderToString(
    createElement(CurrencyProvider, null, createElement(App)),
  );

  // The homepage testimonial carousel must contain its complete local review
  // dataset in the initial HTML, not only after React executes in the browser.
  const h1Count = (markup.match(/<h1\\b/gi) || []).length;
  if (h1Count !== 1) {
    throw new Error('Expected exactly one homepage H1 in prerendered HTML; found ' + h1Count + '.');
  }

  const reviewCardCount = (markup.match(/data-review-card/g) || []).length;
  if (reviewCardCount < 1000) {
    throw new Error('Expected the complete homepage review collection in prerendered HTML; found ' + reviewCardCount + ' cards.');
  }

  const rootStart = html.indexOf('<div id="root"></div>');
  const clientEntry = html.indexOf('<script type="module" src="/src/main.tsx"></script>');
  if (rootStart === -1 || clientEntry === -1 || clientEntry <= rootStart) {
    throw new Error('Could not locate the homepage root and client entry in index.html');
  }

  const prerenderedRoot = '<div id="root" data-prerendered="true">' + markup + '</div>\n    ';
  const output = html.slice(0, rootStart) + prerenderedRoot + html.slice(clientEntry);
  await writeFile(htmlPath, output);
  console.log('Prerendered the homepage, including ' + reviewCardCount + ' testimonial cards, into index.html.');
} finally {
  await vite.close();
}
