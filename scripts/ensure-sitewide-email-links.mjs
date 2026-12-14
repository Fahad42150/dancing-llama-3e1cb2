import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const PUBLIC_ROOT = path.resolve('public');
const ROOT_HTML = path.resolve('index.html');
const EMAIL = 'sales@fjxstudio.com';
const EMAIL_HREF = 'mailto:sales@fjxstudio.com?subject=Project%20Inquiry%20-%20FJX%20Studio';

const DESKTOP_EMAIL_HANDLER = [
  '<script id="fjx-desktop-email-handler">',
  '(function () {',
  '  if (window.__fjxDesktopEmailHandlerInstalled) return;',
  '  window.__fjxDesktopEmailHandlerInstalled = true;',
  '  document.addEventListener("click", function (event) {',
  '    var clicked = event.target;',
  '    var anchor = clicked && clicked.closest ? clicked.closest("a") : null;',
  '    if (!anchor || String(anchor.getAttribute("href") || "").toLowerCase().indexOf("mailto:") !== 0) return;',
  '    var desktopPointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth >= 768;',
  '    if (!desktopPointer) return;',
  '    var mailtoUrl;',
  '    try { mailtoUrl = new URL(anchor.href); } catch (error) { return; }',
  '    var recipient = mailtoUrl.pathname;',
  '    if (!recipient) return;',
  '    var gmailUrl = new URL("https://mail.google.com/mail/");',
  '    gmailUrl.searchParams.set("view", "cm");',
  '    gmailUrl.searchParams.set("fs", "1");',
  '    gmailUrl.searchParams.set("to", recipient);',
  '    var subject = mailtoUrl.searchParams.get("subject");',
  '    var body = mailtoUrl.searchParams.get("body");',
  '    if (subject) gmailUrl.searchParams.set("su", subject);',
  '    if (body) gmailUrl.searchParams.set("body", body);',
  '    event.preventDefault();',
  '    event.stopImmediatePropagation();',
  '    var gmailWindow = window.open(gmailUrl.toString(), "_blank");',
  '    if (gmailWindow) { try { gmailWindow.opener = null; } catch (error) {} }',
  '    else { window.location.href = anchor.href; }',
  '  }, true);',
  '})();',
  '</script>'
].join('\n');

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
  const anchorPattern = new RegExp('<a\\\\b([^>]*)>([\\\\s\\\\S]*?)<\\\\/a>', 'gi');
  html = html.replace(anchorPattern, function (whole, attributes, content) {
    const visibleText = content.replace(new RegExp('<[^>]*>', 'g'), '');
    const isEmailLink = content.toLowerCase().includes(EMAIL) ||
      new RegExp('aria-label=["\\\\'][^"\\\\']*email[^"\\\\']*sales@fjxstudio\\\\.com', 'i').test(attributes) ||
      new RegExp('email us', 'i').test(visibleText);
    if (!isEmailLink) return whole;
    const hrefPattern = new RegExp('\\\\bhref\\\\s*=\\\\s*(["\\\\'])[^"\\\\']*\\\\1', 'i');
    const nextAttributes = hrefPattern.test(attributes)
      ? attributes.replace(hrefPattern, 'href="' + EMAIL_HREF + '"')
      : attributes + ' href="' + EMAIL_HREF + '"';
    return '<a' + nextAttributes + '>' + content + '</a>';
  });

  const textPattern = new RegExp('>([^<>]*sales@fjxstudio\\\\.com[^<>]*)<', 'gi');
  return html.replace(textPattern, function (whole, text, offset, source) {
    const tagStart = source.lastIndexOf('<', offset);
    const openingTag = tagStart >= 0 ? source.slice(tagStart, offset + 1) : '';
    if (new RegExp('^<(?:a|script|style|textarea|title|noscript)\\\\b', 'i').test(openingTag)) return whole;
    const linkedText = text.replace(new RegExp('sales@fjxstudio\\\\.com', 'gi'), function (email) {
      return '<a href="' + EMAIL_HREF + '" aria-label="Email FJX Studio at ' + EMAIL + '">' + email + '</a>';
    });
    return '>' + linkedText + '<';
  });
}

function installDesktopEmailHandler(html) {
  if (html.includes('id="fjx-desktop-email-handler"')) return html;
  const headClose = new RegExp('</head>', 'i');
  const bodyClose = new RegExp('</body>', 'i');
  if (headClose.test(html)) return html.replace(headClose, DESKTOP_EMAIL_HANDLER + '\n</head>');
  if (bodyClose.test(html)) return html.replace(bodyClose, DESKTOP_EMAIL_HANDLER + '\n</body>');
  return html + '\n' + DESKTOP_EMAIL_HANDLER;
}

const files = [ROOT_HTML, ...await htmlFiles(PUBLIC_ROOT)];
let updated = 0;
for (const file of files) {
  let original;
  try {
    original = await readFile(file, 'utf8');
  } catch (error) {
    if (file === ROOT_HTML && error.code === 'ENOENT') continue;
    throw error;
  }
  const normalized = installDesktopEmailHandler(normalizeEmailLinks(original));
  if (normalized !== original) {
    await writeFile(file, normalized, 'utf8');
    updated += 1;
  }
}
console.log('Installed desktop Gmail compose fallback and normalized email links in ' + updated + ' HTML file(s).');
