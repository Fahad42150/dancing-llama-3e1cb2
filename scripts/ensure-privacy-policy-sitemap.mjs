import fs from 'node:fs/promises';

const SITEMAP_PATH = 'public/sitemap.xml';
const REQUIRED_URLS = [
  { url: 'https://www.fjxstudio.com/privacy-policy/', changefreq: 'yearly', priority: '0.3' },
  { url: 'https://www.fjxstudio.com/refund-policy/', changefreq: 'yearly', priority: '0.3' },
  { url: 'https://www.fjxstudio.com/contact/', changefreq: 'monthly', priority: '0.6' },
];

let sitemap = await fs.readFile(SITEMAP_PATH, 'utf8');

for (const item of REQUIRED_URLS) {
  if (sitemap.includes(`<loc>${item.url}</loc>`)) continue;
  const entry = `  <url><loc>${item.url}</loc><changefreq>${item.changefreq}</changefreq><priority>${item.priority}</priority></url>\n`;
  if (!sitemap.includes('</urlset>')) {
    throw new Error('Sitemap is missing its closing </urlset> tag.');
  }
  sitemap = sitemap.replace('</urlset>', `${entry}</urlset>`);
  console.log('[required-sitemap] Added ' + item.url);
}
await fs.writeFile(SITEMAP_PATH, sitemap);
