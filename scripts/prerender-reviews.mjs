import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer, loadEnv } from 'vite';

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, 'reviews/index.html');
const generatedPagesDir = path.join(rootDir, 'reviews/page');
const generatedReviewsPath = path.join(rootDir, 'src/data/prerenderedSupabaseReviews.json');
const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
const siteOrigin = 'https://www.fjxstudio.com';
const pageSize = 150;
const maxHtmlBytes = 1_800_000;
const htmlTemplate = await readFile(htmlPath, 'utf8');
const env = loadEnv('production', rootDir, '');
const supabaseUrl = (process.env.VITE_SUPABASE_URL || env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY || '';

async function fetchApprovedReviews() {
  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase build-time credentials are unavailable; approved database reviews will load client-side.');
    return [];
  }

  const batchSize = 1000;
  const allReviews = [];
  for (let offset = 0; ; offset += batchSize) {
    const url = new URL(supabaseUrl + '/rest/v1/reviews');
    url.searchParams.set('select', 'id,name,company,rating,feedback');
    url.searchParams.set('status', 'eq.approved');
    url.searchParams.set('order', 'created_at.desc');
    url.searchParams.set('limit', String(batchSize));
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
    if (page.length < batchSize) break;
  }

  return allReviews;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function replaceMeta(html, key, value, content) {
  const escapedValue = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${key}=["']${escapedValue}["'])[^>]*>`, 'i');
  const safeContent = escapeHtml(content);
  return html.replace(pattern, (tag) => {
    if (/\bcontent\s*=\s*(["'])[\s\S]*?\1/i.test(tag)) {
      return tag.replace(/\bcontent\s*=\s*(["'])[\s\S]*?\1/i, 'content="' + safeContent + '"');
    }
    return tag.replace(/\s*\/?$/, '') + ' content="' + safeContent + '">';
  });
}
function makePageHtml(pageNumber, markup, totalPages) {
  const canonical = pageNumber === 1
    ? siteOrigin + '/reviews/'
    : siteOrigin + '/reviews/page/' + pageNumber + '/';
  const title = pageNumber === 1
    ? 'FJX Studio Reviews & Client Testimonials'
    : 'FJX Studio Reviews & Client Testimonials – Page ' + pageNumber;
  const description = pageNumber === 1
    ? 'Read client feedback about FJX Studio’s InkSoft store setup, eCommerce management, product uploads and product catalog support.'
    : 'Read page ' + pageNumber + ' of ' + totalPages + ' of FJX Studio client reviews about InkSoft store setup, eCommerce management and product catalog support.';

  let output = htmlTemplate;
  output = output.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, '<title>' + escapeHtml(title) + '</title>');
  output = replaceMeta(output, 'name', 'description', description);
  output = replaceMeta(output, 'property', 'og:title', title);
  output = replaceMeta(output, 'property', 'og:description', description);
  output = replaceMeta(output, 'property', 'og:url', canonical);
  output = replaceMeta(output, 'name', 'twitter:title', title);
  output = replaceMeta(output, 'name', 'twitter:description', description);
  output = output.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i,
    '<link rel="canonical" href="' + canonical + '" />');
  output = output.replace(/<link\b(?=[^>]*\brel=["']alternate["'])[^>]*>\s*/gi, '');
  output = output.replace('<link rel="canonical" href="' + canonical + '" />',
    '<link rel="canonical" href="' + canonical + '" />\n    <link rel="alternate" hreflang="en" href="' + canonical + '" />\n    <link rel="alternate" hreflang="x-default" href="' + canonical + '" />');

  const jsonLdPattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i;
  const jsonLdMatch = output.match(jsonLdPattern);
  if (!jsonLdMatch) throw new Error('Reviews HTML template is missing its WebPage JSON-LD.');
  const webPageSchema = JSON.parse(jsonLdMatch[1]);
  webPageSchema['@id'] = canonical + '#webpage';
  webPageSchema.url = canonical;
  webPageSchema.name = title;
  webPageSchema.description = description;
  output = output.replace(jsonLdPattern,
    '<script type="application/ld+json">' + JSON.stringify(webPageSchema).replace(/</g, '\\u003c') + '</script>');

  const rootStart = output.indexOf('<div id="root"');
  const clientEntry = output.indexOf('<script type="module" src="/src/reviews.tsx"></script>');
  const rootClose = clientEntry === -1 ? -1 : output.lastIndexOf('</div>', clientEntry);
  if (rootStart === -1 || clientEntry === -1 || rootClose <= rootStart) {
    throw new Error('Could not locate the reviews root wrapper and client entry in reviews/index.html');
  }
  output = output.slice(0, rootStart) +
    '<div id="root" data-prerendered="true">' + markup + '</div>\n    ' +
    output.slice(clientEntry);

  const byteLength = Buffer.byteLength(output, 'utf8');
  if (byteLength > maxHtmlBytes) {
    throw new Error('Reviews page ' + pageNumber + ' is ' + byteLength +
      ' bytes; keep each HTML document below ' + maxHtmlBytes + ' bytes for Googlebot.');
  }
  return output;
}

function validateReviewMarkup(markup, pageNumber, globalIds) {
  const structuredDataStart = markup.indexOf('<script type="application/ld+json">');
  const structuredDataContentStart = structuredDataStart + '<script type="application/ld+json">'.length;
  const structuredDataEnd = markup.indexOf('</script>', structuredDataContentStart);
  if (structuredDataStart === -1 || structuredDataEnd === -1) {
    throw new Error('Reviews page ' + pageNumber + ' is missing its review JSON-LD.');
  }
  const structuredData = JSON.parse(markup.slice(structuredDataContentStart, structuredDataEnd));
  const reviewEntities = Array.isArray(structuredData['@graph'])
    ? structuredData['@graph'].filter((entity) => entity['@type'] === 'Review')
    : [];
  const reviewCardCount = (markup.match(/data-review-card="true"/g) || []).length;
  if (reviewCardCount === 0 || reviewEntities.length !== reviewCardCount || reviewCardCount > pageSize) {
    throw new Error('Review schema mismatch on page ' + pageNumber + ': ' +
      reviewCardCount + ' cards vs ' + reviewEntities.length + ' JSON-LD entities.');
  }
  const reviewEntityIds = reviewEntities.map((review) => review['@id']);
  if (reviewEntityIds.some((id) => !id) || new Set(reviewEntityIds).size !== reviewEntityIds.length) {
    throw new Error('Review JSON-LD contains a missing or duplicate @id on page ' + pageNumber + '.');
  }
  for (const review of reviewEntities) {
    if (globalIds.has(review['@id'])) {
      throw new Error('Duplicate review JSON-LD @id across pages: ' + review['@id']);
    }
    globalIds.add(review['@id']);
    const rating = Number(review.reviewRating?.ratingValue);
    if (!review.reviewBody?.trim() || !review.author?.name?.trim() ||
        !Number.isFinite(rating) || rating < 1 || rating > 5) {
      throw new Error('Review JSON-LD contains an incomplete review or invalid rating: ' + review['@id']);
    }
  }
  return reviewCardCount;
}

async function updateSitemap(totalPages) {
  let sitemap = await readFile(sitemapPath, 'utf8');
  sitemap = sitemap.replace(/<url\b[^>]*>[\s\S]*?<\/url>/gi, (block) => {
    const loc = (block.match(/<loc>([\s\S]*?)<\/loc>/i) || [])[1] || '';
    return /https:\/\/www\.fjxstudio\.com\/reviews\/page\/\d+\//i.test(loc) ? '' : block;
  });
  const entries = [];
  for (let pageNumber = 2; pageNumber <= totalPages; pageNumber++) {
    const url = siteOrigin + '/reviews/page/' + pageNumber + '/';
    entries.push('  <url><loc>' + url + '</loc></url>');
  }
  sitemap = sitemap.replace('</urlset>', entries.join('\n') + '\n</urlset>');
  await writeFile(sitemapPath, sitemap);
}

const approvedReviews = await fetchApprovedReviews();
await writeFile(generatedReviewsPath, JSON.stringify(approvedReviews, null, 2) + '\n');
await rm(generatedPagesDir, { recursive: true, force: true });

const vite = await createServer({
  configFile: path.join(rootDir, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const [{ default: ReviewsPage }, { CurrencyProvider }, { LanguageProvider }] = await Promise.all([
    vite.ssrLoadModule('/src/components/ReviewsPage.tsx'),
    vite.ssrLoadModule('/src/context/CurrencyContext.tsx'),
    vite.ssrLoadModule('/src/context/LanguageContext.tsx'),
  ]);

  const renderPage = (pageNumber) => renderToString(
    createElement(CurrencyProvider, null,
      createElement(LanguageProvider, null,
        createElement(ReviewsPage, { pageNumber, pageSize }))),
  );
  const firstMarkup = renderPage(1);
  const totalReviews = Number(firstMarkup.match(/data-total-reviews="(\d+)"/)?.[1] || 0);
  if (!totalReviews) throw new Error('Could not determine the total number of reviews from the prerendered page.');
  const totalPages = Math.ceil(totalReviews / pageSize);
  const globalReviewIds = new Set();
  let totalRenderedCards = 0;

  await mkdir(generatedPagesDir, { recursive: true });
  for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
    const markup = pageNumber === 1 ? firstMarkup : renderPage(pageNumber);
    totalRenderedCards += validateReviewMarkup(markup, pageNumber, globalReviewIds);
    const output = makePageHtml(pageNumber, markup, totalPages);
    const target = pageNumber === 1
      ? htmlPath
      : path.join(generatedPagesDir, String(pageNumber), 'index.html');
    if (pageNumber > 1) await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, output);
  }

  if (totalRenderedCards !== totalReviews || globalReviewIds.size !== totalReviews) {
    throw new Error('Review pagination mismatch: rendered ' + totalRenderedCards +
      ' unique reviews across pages, expected ' + totalReviews + '.');
  }

  await updateSitemap(totalPages);
  console.log('Validated and prerendered ' + totalRenderedCards + ' unique reviews across ' +
    totalPages + ' crawlable HTML pages (' + pageSize + ' reviews maximum per page).');
  console.log('Every reviews page is below ' + maxHtmlBytes +
    ' bytes and has page-specific canonical, WebPage metadata and Review JSON-LD.');
} finally {
  await vite.close();
}
