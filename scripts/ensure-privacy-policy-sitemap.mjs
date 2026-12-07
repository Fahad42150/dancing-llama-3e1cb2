import fs from 'node:fs/promises';

const SITEMAP_PATH = 'public/sitemap.xml';
const PRIVACY_URL = 'https://www.fjxstudio.com/privacy-policy/';

let sitemap = await fs.readFile(SITEMAP_PATH, 'utf8');
const escapedUrl = PRIVACY_URL.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');
const urlPattern = new RegExp('<loc>' + escapedUrl + '</loc>');

if (!urlPattern.test(sitemap)) {
  const entry = '<url><loc>' + PRIVACY_URL + '</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>\\n';
  if (!sitemap.includes('</urlset>')) throw new Error('Sitemap is missing its closing </urlset> tag.');
  sitemap = sitemap.replace('</urlset>', entry + '</urlset>');
  await fs.writeFile(SITEMAP_PATH, sitemap);
  console.log('[privacy-sitemap] Added Privacy Policy URL to sitemap.');
} else {
  console.log('[privacy-sitemap] Privacy Policy URL already exists in sitemap.');
}
