import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer, loadEnv } from 'vite';

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, 'reviews/index.html');
const generatedReviewsPath = path.join(rootDir, 'src/data/prerenderedSupabaseReviews.json');
const html = await readFile(htmlPath, 'utf8');
const env = loadEnv('production', rootDir, '');
const supabaseUrl = (process.env.VITE_SUPABASE_URL || env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY || '';

async function fetchApprovedReviews() {
  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase build-time credentials are unavailable; approved database reviews will load client-side.');
    return [];
  }

  const pageSize = 1000;
  const allReviews = [];
  for (let offset = 0; ; offset += pageSize) {
    const url = new URL(supabaseUrl + '/rest/v1/reviews');
    url.searchParams.set('select', 'id,name,company,rating,feedback');
    url.searchParams.set('status', 'eq.approved');
    url.searchParams.set('order', 'created_at.desc');
    url.searchParams.set('limit', String(pageSize));
    url.searchParams.set('offset', String(offset));

    const response = await fetch(url, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: 'Bearer ' + supabaseAnonKey,
      },
    });
    if (!response.ok) {
      console.warn('Could not prerender approved Supabase reviews (HTTP ' + response.status + '); using the local review dataset.');
      return [];
    }

    const page = await response.json();
    if (!Array.isArray(page)) {
      console.warn('Supabase returned an unexpected review payload; using the local review dataset.');
      return [];
    }
    allReviews.push(...page);
    if (page.length < pageSize) break;
  }

  return allReviews;
}

const approvedReviews = await fetchApprovedReviews();
await writeFile(generatedReviewsPath, JSON.stringify(approvedReviews, null, 2) + '\n');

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
  console.log('Prerendered the complete local review dataset and ' + approvedReviews.length + ' approved Supabase reviews into reviews/index.html.');
} finally {
  await vite.close();
}
