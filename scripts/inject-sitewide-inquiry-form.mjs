import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const FORM = `
<div class="fjx-inquiry-panel" style="margin-top:32px;padding:28px;border:1px solid #dce8d5;border-radius:20px;background:#f6fbed">
  <h2 style="margin:0 0 8px;color:#202820">Send a Project Inquiry</h2>
  <p style="margin:0 0 20px;color:#59645a">Complete the form below. Your inquiry will be sent directly to sales@fjxstudio.com.</p>
  <form data-fjx-inquiry-form style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
    <label style="display:grid;gap:6px;font-size:14px">Name<input required name="name" maxlength="100" autocomplete="name" style="padding:12px;border:1px solid #cbd5c8;border-radius:9px"></label>
    <label style="display:grid;gap:6px;font-size:14px">Email<input required type="email" name="email" maxlength="254" autocomplete="email" style="padding:12px;border:1px solid #cbd5c8;border-radius:9px"></label>
    <label style="display:grid;gap:6px;font-size:14px">Country<input required name="country" maxlength="100" autocomplete="country-name" placeholder="Your country" style="padding:12px;border:1px solid #cbd5c8;border-radius:9px"></label>
    <label style="display:grid;gap:6px;font-size:14px">Subject<input required name="subject" maxlength="140" style="padding:12px;border:1px solid #cbd5c8;border-radius:9px"></label>
    <label style="display:grid;gap:6px;font-size:14px;grid-column:1/-1">How can we help?<textarea required name="message" minlength="10" maxlength="4000" rows="4" style="padding:12px;border:1px solid #cbd5c8;border-radius:9px"></textarea></label>
    <label style="display:none" aria-hidden="true">Leave empty<input name="company_website" tabindex="-1" autocomplete="off"></label>
    <div style="grid-column:1/-1;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button type="submit" style="padding:12px 22px;border:0;border-radius:10px;background:#202820;color:white;font-weight:700;cursor:pointer">Submit Inquiry</button><span data-fjx-inquiry-status role="status" aria-live="polite" style="font-size:14px;color:#354435"></span></div>
  </form>
</div>`;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

let updated = 0;
for (const file of await walk(ROOT)) {
  let html = await readFile(file, 'utf8');
  let changed = false;
  if (!html.includes('src="/fjx-remove-legacy-international-inquiry.js"')) {
    html = html.replace(/<\\/body>/i, '<script defer src="/fjx-remove-legacy-international-inquiry.js"></script>\\n</body>');
    changed = true;
  }
  if (!/<section[^>]*id=["']contact["']/i.test(html) || html.includes('data-fjx-inquiry-form')) {
    if (changed) { await writeFile(file, html, 'utf8'); updated++; }
    continue;
  }
  html = html.replace(/(<section[^>]*id=["']contact["'][^>]*>[\s\S]*?)(<\/section>)/i, '$1' + FORM + '$2');
  if (!html.includes('src="/fjx-inquiry-form.js"')) {
    html = html.replace(/<\/body>/i, '<script defer src="/fjx-inquiry-form.js"></script>\\n</body>');
  }
  await writeFile(file, html, 'utf8');
  updated++;
}
console.log('Added direct inquiry forms to ' + updated + ' shared static page(s).');
