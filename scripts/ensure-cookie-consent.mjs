import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SKIP = new Set(['.git', 'node_modules', 'dist', '.vercel', 'coverage']);

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.') && entry.name !== '.well-known') continue;
    if (entry.isDirectory()) {
      if (!SKIP.has(entry.name)) await walk(path.join(directory, entry.name));
      continue;
    }
    if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      await ensureConsentScript(path.join(directory, entry.name));
    }
  }
}

async function ensureConsentScript(file) {
  const original = await fs.readFile(file, 'utf8');
  let html = original;

  // Remove any legacy unconditional third-party loader. The shared consent
  // controller below now loads these services only after the matching choice.
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (script) => {
    const lower = script.toLowerCase();
    return lower.includes('googletagmanager.com/gtm.js') || lower.includes('embed.tawk.to')
      ? ''
      : script;
  });
  html = html.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, (block) =>
    block.toLowerCase().includes('googletagmanager.com') ? '' : block,
  );

  const trackingTag = '    <script defer src="/fjx-visitor-tracking.js"></script>\n';
  if (!/src=["']\/fjx-cookie-consent\.js["']/i.test(html) || !/src=["']\/fjx-visitor-tracking\.js["']/i.test(html)) {
    const tags = [
      !/src=["']\/fjx-cookie-consent\.js["']/i.test(html) ? '    <script defer src="/fjx-cookie-consent.js"></script>\n' : '',
      !/src=["']\/fjx-visitor-tracking\.js["']/i.test(html) ? trackingTag : ''
    ].join('');
    if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, tags + '</head>');
    else if (/<body\b[^>]*>/i.test(html)) {
      html = html.replace(/<body\b[^>]*>/i, (match) => match + '\n' + tags);
    }
  }

  if (html !== original) await fs.writeFile(file, html);
}

await walk(ROOT);
console.log('[cookie-consent] Added the sitewide consent manager and removed unguarded GTM/Tawk loaders.');
