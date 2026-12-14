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
  '    if (!anchor) return;',
  '    var href = anchor.getAttribute("href") || "";',
  '    if (!/^mailto:/i.test(href)) return;',
  '    var desktopPointer = window.matchMedia && window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches;',
  '    if (!desktopPointer) return;',
  '    var mailtoUrl;',
  '    try { mailtoUrl = new URL(href); } catch (error) { return; }',
  '    var recipient = decodeURIComponent(mailtoUrl.pathname || "");',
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
  '    else { window.location.href = href; }',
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

function fixServiceEmailCards(html) {
  return html.replace(
    /<a\\b([^>]*class=["'][^"']*(?:contact-card|fjx-service-contact-card)[^"']*["'][^>]*)>([\\s\\S]*?)<\\/a>/gi,
    function (whole, attributes, cardContent) {
      const hrefMatch = attributes.match(/\\bhref\\s*=\\s*(["'])(.*?)\\1/i);
      if (!hrefMatch || !/^mailto:/i.test(hrefMatch[2])) return whole;

      const safeHref = hrefMatch[2];
      const containerAttributes = attributes.replace(/\\s+href\\s*=\\s*(["']).*?\\1/i, '');
      const emailTextPattern = /<span\\b([^>]*class=["'][^"']*contact-action[^"']*["'][^>]*)>\\s*(sales@fjxstudio\\.com)\\s*<\\/span>/i;
      const linkedContent = cardContent.replace(emailTextPattern, function (_match, spanAttributes, email) {
        return '<a' + spanAttributes + ' href="' + safeHref + '" aria-label="Email FJX Studio at sales@fjxstudio.com">' + email + '</a>';
      });

      return '<div' + containerAttributes + '>' + linkedContent + '</div>';
    }
  );
}

function normalizeEmailLinks(html) {
  html = html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, function (whole, attributes, content) {
    const visibleText = content.replace(/<[^>]*>/g, '');
    const isEmailLink = content.toLowerCase().includes(EMAIL) ||
      /aria-label=["'][^"']*email[^"']*sales@fjxstudio\.com/i.test(attributes) ||
      /email us/i.test(visibleText);
    if (!isEmailLink) return whole;
    const hrefPattern = /\bhref\s*=\s*(["'])[^"']*\1/i;
    const nextAttributes = hrefPattern.test(attributes)
      ? attributes.replace(hrefPattern, 'href="' + EMAIL_HREF + '"')
      : attributes + ' href="' + EMAIL_HREF + '"';
    return '<a' + nextAttributes + '>' + content + '</a>';
  });

  return html.replace(/>([^<>]*sales@fjxstudio\.com[^<>]*)</gi, function (whole, text, offset, source) {
    const tagStart = source.lastIndexOf('<', offset);
    const openingTag = tagStart >= 0 ? source.slice(tagStart, offset + 1) : '';
    if (/^<(?:a|script|style|textarea|title|noscript)\b/i.test(openingTag)) return whole;
    const linkedText = text.replace(/sales@fjxstudio\.com/gi, function (email) {
      return '<a href="' + EMAIL_HREF + '" aria-label="Email FJX Studio at ' + EMAIL + '">' + email + '</a>';
    });
    return '>' + linkedText + '<';
  });
}

function installDesktopEmailHandler(html) {
  const handlerPattern = /<script\s+id=["']fjx-desktop-email-handler["'][\s\S]*?<\/script>/i;
  if (handlerPattern.test(html)) return html.replace(handlerPattern, DESKTOP_EMAIL_HANDLER);
  const headClose = /<\/head>/i;
  const bodyClose = /<\/body>/i;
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
  const normalized = installDesktopEmailHandler(normalizeEmailLinks(fixServiceEmailCards(original)));
  if (normalized !== original) {
    await writeFile(file, normalized, 'utf8');
    updated += 1;
  }
}
console.log('Installed valid desktop Gmail compose fallback and normalized email links in ' + updated + ' HTML file(s).');
