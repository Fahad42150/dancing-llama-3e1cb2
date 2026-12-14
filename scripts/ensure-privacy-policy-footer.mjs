import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const PRIVACY_HREF = '/privacy-policy/';

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(file);
      continue;
    }
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.html')) continue;
    if (entry.name.toLowerCase().startsWith('yandex_')) continue;
    await ensureFooterLink(file);
  }
}

async function ensureFooterLink(file) {
  let html = await fs.readFile(file, 'utf8');
  const footerMatch = html.match(/<footer\b[\s\S]*?<\/footer>/i);
  if (!footerMatch) return;

  let footer = footerMatch[0].replace(
    /<div[^>]*class=["'][^"']*fjx-privacy-footer-link[^"']*["'][^>]*>[\s\S]*?<\/div>/gi,
    '',
  );

  const navMatch = footer.match(/<ul\b[^>]*>[\s\S]*?<\/ul>/i);
  if (navMatch) {
    if (!/href=["']\/privacy-policy\/?["']/i.test(navMatch[0])) {
      const updatedNav = navMatch[0].replace(
        /<\/ul>/i,
        '<li><a href="' + PRIVACY_HREF + '">Privacy Policy</a></li></ul>',
      );
      footer = footer.replace(navMatch[0], updatedNav);
    }
  } else if (!/href=["']\/privacy-policy\/?["']/i.test(footer)) {
    footer = footer.replace(
      /<\/footer>/i,
      '<div class="fjx-privacy-footer-link" style="display:block!important;visibility:visible!important;opacity:1!important;margin:18px auto!important;padding:14px!important;text-align:center!important"><a href="/privacy-policy/" style="display:inline-block!important;color:#687078!important;text-decoration:underline!important;font-size:14px!important">Privacy Policy</a></div></footer>',
    );
  }

  const refundNavMatch = footer.match(/<ul\b[^>]*>[\s\S]*?<\/ul>/i);
  if (refundNavMatch && !/href=["']\/refund-policy\/?["']/i.test(refundNavMatch[0])) {
    const updatedNav = refundNavMatch[0].replace(/<\/ul>/i, '<li><a href="/refund-policy/">Refund Policy</a></li></ul>');
    footer = footer.replace(refundNavMatch[0], updatedNav);
  } else if (!refundNavMatch && !/href=["']\/refund-policy\/?["']/i.test(footer)) {
    footer = footer.replace(/<\/footer>/i, '<div class="fjx-refund-footer-link" style="display:block!important;margin:8px auto!important;text-align:center!important"><a href="/refund-policy/" style="color:#687078!important;text-decoration:underline!important;font-size:14px!important">Refund Policy</a></div></footer>');
  }

  if (footer !== footerMatch[0]) {
    html = html.replace(footerMatch[0], footer);
    await fs.writeFile(file, html);
  }
}

await walk(ROOT);
console.log('[privacy-footer] Ensured a visible Privacy Policy link in every generated HTML footer.');
