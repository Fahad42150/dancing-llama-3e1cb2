import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const EMAIL = 'sales@fjxstudio.com';
const EMAIL_HREF = 'mailto:sales@fjxstudio.com?subject=Project%20Inquiry%20-%20FJX%20Studio';

async function htmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await htmlFiles(fullPath));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(fullPath);
  }
  return files;
}

function normalizeEmailLinks(html) {
  // Make every visible email link and every "Email Us" CTA use the same
  // standards-based mailto URL, which delegates to the visitor's configured
  // desktop or mobile email handler.
  html = html.replace(/<a\\b([^>]*)>([\\s\\S]*?)<\\/a>/gi, (whole, attributes, content) => {
    const isEmailLink = content.includes(EMAIL) || /aria-label=["'][^"']*email us/i.test(attributes) ||
      /aria-label=["'][^"']*email[^"']*sales@fjxstudio\\.com/i.test(attributes) ||
      /email us/i.test(content.replace(/<[^>]*>/g, ''));
    if (!isEmailLink) return whole;
    const nextAttributes = /\\bhref\\s*=\\s*(["'])[^"']*\\1/i.test(attributes)
      ? attributes.replace(/\\bhref\\s*=\\s*(["'])[^"']*\\1/i, `href="${EMAIL_HREF}"`)
      : `${attributes} href="${EMAIL_HREF}"`;
    return `<a${nextAttributes}>${content}</a>`;
  });

  // Turn visible, unlinked email addresses into links (for example, email
  // addresses shown in business-details text). Avoid attributes, scripts,
  // styles, and existing anchors.
  return html.replace(/>([^<>]*sales@fjxstudio\\.com[^<>]*)</gi, (whole, text, offset, source) => {
    const tagStart = source.lastIndexOf('<', offset);
    const openingTag = tagStart >= 0 ? source.slice(tagStart, offset + 1) : '';
    if (/^<(?:a|script|style|textarea|title|noscript)\\b/i.test(openingTag)) return whole;
    const linkedText = text.replace(/sales@fjxstudio\\.com/gi, (email) =>
      `<a href="${EMAIL_HREF}" aria-label="Email FJX Studio at ${EMAIL}">${email}</a>`);
    return `>${linkedText}<`;
  });
}

let updated = 0;
for (const file of await htmlFiles(ROOT)) {
  const original = await readFile(file, 'utf8');
  const normalized = normalizeEmailLinks(original);
  if (normalized !== original) {
    await writeFile(file, normalized, 'utf8');
    updated += 1;
  }
}
console.log(`Normalized sitewide email links in ${updated} HTML file(s).`);
