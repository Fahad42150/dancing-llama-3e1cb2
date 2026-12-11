import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const files = [];

function collect(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html") &&
      !/^(?:cd91a0d7e7a6ba0e|yandex_cd91a0d7e7a6ba0e)\.html$/i.test(entry.name)) files.push(file);
  }
}
collect(publicDir);
for (const relative of [
  "index.html",
  "reviews/index.html",
  "privacy-policy/index.html",
  "usa-canada-team-store-setup-management/index.html",
]) {
  const file = path.join(root, relative);
  if (fs.existsSync(file) && !files.includes(file)) files.push(file);
}

function decode(value) {
  return value.replace(/&amp;/gi, "&").replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'");
}
function plain(value) {
  return decode(value.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}
function normalize(value) {
  return plain(value).toLocaleLowerCase();
}
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function attr(tag, name) {
  const match = [...tag.matchAll(/([^\s=]+)\s*=\s*(["'])(.*?)\2/gi)]
    .find((item) => item[1].toLowerCase() === name.toLowerCase());
  return match ? decode(match[3]).trim() : "";
}
function titleOf(html) {
  return (html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "";
}
function headingOf(html) {
  return (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "";
}
function metaContent(html, key, value) {
  const re = new RegExp("<meta\\b(?=[^>]*\\b" + key + "\\s*=\\s*[\"']" + value + "[\"'])[^>]*>", "i");
  const tag = (html.match(re) || [])[0];
  return tag ? attr(tag, "content") : "";
}
function replaceMeta(html, key, value, nextValue) {
  const re = new RegExp("<meta\\b(?=[^>]*\\b" + key + "\\s*=\\s*[\"']" + value + "[\"'])[^>]*>", "gi");
  const safe = escapeHtml(nextValue).replace(/"/g, "&quot;");
  return html.replace(re, (tag) => {
    if (/\bcontent\s*=\s*(["'])[\s\S]*?\1/i.test(tag)) {
      return tag.replace(/\bcontent\s*=\s*(["'])[\s\S]*?\1/i, 'content="' + safe + '"');
    }
    return tag;
  });
}
function writeTitle(html, value) {
  const safe = escapeHtml(value);
  let next = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "<title>" + safe + "</title>");
  next = replaceMeta(next, "property", "og:title", value);
  next = replaceMeta(next, "name", "twitter:title", value);
  return next;
}
function writeDescription(html, value) {
  let next = replaceMeta(html, "name", "description", value);
  next = replaceMeta(next, "property", "og:description", value);
  next = replaceMeta(next, "name", "twitter:description", value);
  return next;
}
function trimWords(value, max) {
  const clean = plain(value);
  if (clean.length <= max) return clean;
  const clipped = clean.slice(0, max + 1);
  const boundary = clipped.lastIndexOf(" ");
  return (boundary > max * 0.65 ? clipped.slice(0, boundary) : clipped.slice(0, max)).replace(/[,:;–—-]+$/, "").trim();
}
function details(file) {
  const relative = path.relative(root, file).split(path.sep).join("/");
  const pagePath = relative.replace(/\/index\.html$/i, "").replace(/\.html$/i, "");
  const slug = pagePath.split("/").pop() || "home";
  const lower = pagePath.toLowerCase();
  let market = null;
  if (/(?:^|[-/])usa-canada(?:[-/]|$)/.test(lower)) market = "the USA and Canada";
  else if (/(?:^|[-/])canada(?:[-/]|$)/.test(lower)) market = "Canada";
  else if (/(?:^|[-/])usa(?:[-/]|$)/.test(lower)) market = "the USA";
  const isWatch = /(?:^|\/)watch\//.test(relative);
  const isBlog = /(?:^|\/)blog\//.test(relative);
  const isBest = /(?:^|\/)best-/.test(relative);
  const cleanSlug = slug.replace(/^best-/, "").replace(/-(?:services-)?usa-canada$/, "")
    .replace(/-usa$/, "").replace(/-canada$/, "");
  const slugLabel = cleanSlug.replace(/-/g, " ").replace(/\s+/g, " ").trim();
  const shortSlug = cleanSlug.split("-").slice(-4).join(" ");
  return { relative, slug, market, isWatch, isBlog, isBest, slugLabel, shortSlug };
}
function uniqueTitle(file, html) {
  const info = details(file);
  const current = plain(titleOf(html)).replace(/\s*\|\s*FJX Studio\s*$/i, "").trim();
  const heading = plain(headingOf(html));
  const base = heading || current;
  let descriptor = info.isWatch ? "Video" : info.isBlog ? "Blog Guide" :
    info.market === "Canada" ? "Canada" : info.market === "the USA" ? "USA" :
    info.isBest ? info.shortSlug.split(" ").slice(-2).join(" ") : info.slugLabel;
  descriptor = trimWords(descriptor || "FJX Studio", 22);
  const brand = " | FJX Studio";
  const suffix = " | " + descriptor;
  return trimWords(base, Math.max(24, 68 - brand.length - suffix.length)) + suffix + brand;
}
function uniqueDescription(file, html) {
  const info = details(file);
  const heading = trimWords(headingOf(html) || titleOf(html) || info.slugLabel, 62);
  let value;
  if (info.isWatch) {
    value = "Watch the FJX Studio video about " + heading + ". Explore related eCommerce and virtual assistant support.";
  } else if (info.isBlog) {
    value = "Read the FJX Studio guide to " + heading + ". Learn practical workflows, security and service options for online businesses.";
  } else if (info.market === "the USA") {
    value = "FJX Studio provides " + heading + " support for businesses in the USA. Explore tasks, workflows and service scope.";
  } else if (info.market === "Canada") {
    value = "FJX Studio provides " + heading + " support for businesses in Canada. Explore tasks, workflows and service scope.";
  } else if (info.isBest) {
    const subject = info.slugLabel.replace(/^best\\s+/i, "").trim() || info.slugLabel;
    value = "Read the FJX Studio guide to " + trimWords(subject, 48) + ". Learn how to compare scope, security, pricing and support options.";
  } else {
    value = "Learn about " + heading + " and how FJX Studio supports eCommerce and business operations.";
  }
  return trimWords(value, 155);
}
function duplicateGroups(index) {
  const map = new Map();
  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");
    const value = normalize(index(html));
    if (!value) continue;
    if (!map.has(value)) map.set(value, []);
    map.get(value).push(file);
  }
  return [...map.values()].filter((group) => group.length > 1);
}

const titleGroups = duplicateGroups(titleOf);
const descriptionGroups = duplicateGroups((html) => metaContent(html, "name", "description") || metaContent(html, "property", "og:description"));
let titleUpdates = 0;
let descriptionUpdates = 0;

for (const group of titleGroups) {
  for (const file of group) {
    let html = fs.readFileSync(file, "utf8");
    const nextTitle = uniqueTitle(file, html);
    if (normalize(titleOf(html)) !== normalize(nextTitle)) {
      html = writeTitle(html, nextTitle);
      fs.writeFileSync(file, html, "utf8");
      titleUpdates++;
    }
  }
}
for (const group of descriptionGroups) {
  for (const file of group) {
    let html = fs.readFileSync(file, "utf8");
    const nextDescription = uniqueDescription(file, html);
    if (normalize(metaContent(html, "name", "description")) !== normalize(nextDescription)) {
      html = writeDescription(html, nextDescription);
      fs.writeFileSync(file, html, "utf8");
      descriptionUpdates++;
    }
  }
}

const remainingTitles = duplicateGroups(titleOf);
const remainingDescriptions = duplicateGroups((html) => metaContent(html, "name", "description") || metaContent(html, "property", "og:description"));
if (remainingTitles.length || remainingDescriptions.length) {
  const titleDetails = remainingTitles.map((group) => group.map((file) => path.relative(root, file).split(path.sep).join("/")));
  const descriptionDetails = remainingDescriptions.map((group) => group.map((file) => path.relative(root, file).split(path.sep).join("/")));
  console.log("[seo-metadata-normalizer] remaining title groups " + JSON.stringify(titleDetails));
  console.log("[seo-metadata-normalizer] remaining description groups " + JSON.stringify(descriptionDetails));
  throw new Error("Duplicate SEO metadata remains after normalization: " +
    remainingTitles.length + " title group(s), " + remainingDescriptions.length + " description group(s).");
}
console.log("[seo-metadata-normalizer] Updated " + titleUpdates + " duplicate title(s) and " +
  descriptionUpdates + " duplicate meta description(s); no duplicate title or description groups remain.");
