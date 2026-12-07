import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const htmlFiles = [];
const dimensionsCache = new Map();

function collect(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html") &&
      !/^(?:cd91a0d7e7a6ba0e|yandex_cd91a0d7e7a6ba0e)\.html$/i.test(entry.name)) htmlFiles.push(file);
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
  if (fs.existsSync(file) && !htmlFiles.includes(file)) htmlFiles.push(file);
}

function attr(tag, name) {
  const match = [...tag.matchAll(/([^\s=]+)\s*=\s*(["'])(.*?)\2/gi)]
    .find((item) => item[1].toLowerCase() === name.toLowerCase());
  return match ? match[3].replace(/&amp;/gi, "&").trim() : "";
}
function parseJpeg(buffer) {
  let offset = 2;
  while (offset < buffer.length - 9) {
    if (buffer[offset] !== 0xff) { offset++; continue; }
    while (buffer[offset] === 0xff) offset++;
    const marker = buffer[offset++];
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > buffer.length) break;
    const length = buffer.readUInt16BE(offset);
    if (length < 2 || offset + length > buffer.length) break;
    if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)) {
      const height = buffer.readUInt16BE(offset + 3);
      const width = buffer.readUInt16BE(offset + 5);
      if (width && height) return { width, height };
    }
    offset += length;
  }
  return null;
}
function parseWebp(buffer) {
  if (buffer.toString("ascii", 0, 4) !== "RIFF" || buffer.toString("ascii", 8, 12) !== "WEBP") return null;
  const chunk = buffer.toString("ascii", 12, 16);
  if (chunk === "VP8X" && buffer.length >= 30) {
    return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
  }
  if (chunk === "VP8L" && buffer.length >= 25 && buffer[20] === 0x2f) {
    const b1 = buffer[21], b2 = buffer[22], b3 = buffer[23], b4 = buffer[24];
    return {
      width: 1 + b1 + ((b2 & 0x3f) << 8),
      height: 1 + (b2 >> 6) + (b3 << 2) + ((b4 & 0x0f) << 10),
    };
  }
  if (chunk === "VP8 " && buffer.length >= 30) {
    return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
  }
  return null;
}
function parseSvg(buffer) {
  const text = buffer.toString("utf8", 0, Math.min(buffer.length, 4096));
  const svg = text.match(/<svg\b[^>]*>/i)?.[0];
  if (!svg) return null;
  const get = (name) => {
    const raw = attr(svg, name);
    if (!raw || raw.includes("%")) return null;
    const value = Number.parseFloat(raw);
    return Number.isFinite(value) && value > 0 ? Math.round(value) : null;
  };
  let width = get("width"), height = get("height");
  if (!width || !height) {
    const viewBox = attr(svg, "viewBox").split(/[\s,]+/).map(Number);
    if (viewBox.length === 4 && viewBox[2] > 0 && viewBox[3] > 0) {
      width ||= Math.round(viewBox[2]);
      height ||= Math.round(viewBox[3]);
    }
  }
  return width && height ? { width, height } : null;
}
function readDimensions(file) {
  if (dimensionsCache.has(file)) return dimensionsCache.get(file);
  let result = null;
  try {
    const buffer = fs.readFileSync(file);
    if (buffer.length >= 24 && buffer.toString("hex", 0, 8) === "89504e470d0a1a0a") {
      result = { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
    } else if (buffer.length >= 10 && /^GIF8[79]a$/.test(buffer.toString("ascii", 0, 6))) {
      result = { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
    } else if (buffer.length >= 30 && buffer.toString("ascii", 0, 4) === "RIFF") {
      result = parseWebp(buffer);
    } else if (buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
      result = parseJpeg(buffer);
    } else if (buffer.length >= 4 && buffer.toString("utf8", 0, Math.min(buffer.length, 4096)).includes("<svg")) {
      result = parseSvg(buffer);
    }
    if (!result || !result.width || !result.height) result = null;
  } catch {
    result = null;
  }
  dimensionsCache.set(file, result);
  return result;
}
function resolveLocalImage(file, src) {
  if (!src || /^(?:data:|https?:|\/\/)/i.test(src)) return null;
  let clean = src.split(/[?#]/, 1)[0];
  try { clean = decodeURIComponent(clean); } catch {}
  const candidates = [];
  if (clean.startsWith("/")) {
    const relative = clean.replace(/^\/+/, "");
    candidates.push(path.resolve(publicDir, relative));
    candidates.push(path.resolve(root, relative));
  } else {
    candidates.push(path.resolve(path.dirname(file), clean));
    candidates.push(path.resolve(publicDir, clean));
  }
  for (const candidate of candidates) {
    if ((candidate === publicDir || candidate.startsWith(publicDir + path.sep) ||
         candidate === root || candidate.startsWith(root + path.sep)) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}
function addDimensions(tag, width, height) {
  const currentWidth = Number.parseInt(attr(tag, "width"), 10);
  const currentHeight = Number.parseInt(attr(tag, "height"), 10);
  let nextWidth = Number.isFinite(currentWidth) && currentWidth > 0 ? currentWidth : null;
  let nextHeight = Number.isFinite(currentHeight) && currentHeight > 0 ? currentHeight : null;
  if (nextWidth && !nextHeight) nextHeight = Math.max(1, Math.round(nextWidth * height / width));
  else if (nextHeight && !nextWidth) nextWidth = Math.max(1, Math.round(nextHeight * width / height));
  else if (!nextWidth && !nextHeight) { nextWidth = width; nextHeight = height; }
  const missingWidth = !/\bwidth\s*=/i.test(tag);
  const missingHeight = !/\bheight\s*=/i.test(tag);
  if (!missingWidth && !missingHeight) return tag;
  const closing = tag.endsWith("/>") ? "/>" : ">";
  const body = tag.slice(0, -closing.length);
  return body + (missingWidth ? ' width="' + nextWidth + '"' : "") +
    (missingHeight ? ' height="' + nextHeight + '"' : "") + closing;
}

let updatedImages = 0;
let updatedPages = 0;
let skippedLocalImages = 0;
const resolvedSourceCache = new Map();

for (const file of htmlFiles) {
  let html = fs.readFileSync(file, "utf8");
  let pageChanged = false;
  html = html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\bwidth\s*=/i.test(tag) && /\bheight\s*=/i.test(tag)) return tag;
    const src = attr(tag, "src");
    let dimensions = null;
    const sourceCacheKey = path.dirname(file) + "|" + src;
    if (resolvedSourceCache.has(sourceCacheKey)) {
      dimensions = resolvedSourceCache.get(sourceCacheKey);
    } else {
      const localFile = resolveLocalImage(file, src);
      dimensions = localFile ? readDimensions(localFile) : null;
      resolvedSourceCache.set(sourceCacheKey, dimensions);
    }
    if (!dimensions) {
      if (src && !/^(?:data:|https?:|\/\/)/i.test(src)) skippedLocalImages++;
      return tag;
    }
    const next = addDimensions(tag, dimensions.width, dimensions.height);
    if (next !== tag) {
      updatedImages++;
      pageChanged = true;
    }
    return next;
  });
  if (pageChanged) {
    fs.writeFileSync(file, html, "utf8");
    updatedPages++;
  }
}
console.log("[image-dimensions] Added intrinsic width/height to " + updatedImages +
  " local images across " + updatedPages + " HTML pages; unresolved local images: " + skippedLocalImages + ".");
