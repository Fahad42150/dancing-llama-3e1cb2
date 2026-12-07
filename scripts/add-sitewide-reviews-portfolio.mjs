import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve("public");
const DATA_PATH = path.join(ROOT, "fjx-sitewide-sections-data.json");

async function readSourceArray(file, exportName) {
  const source = await fs.readFile(path.resolve(file), "utf8");
  const match = source.match(new RegExp("export const\\s+" + exportName + "\\s*:[^=]*=\\s*(\\[[\\s\\S]*?\\n\\]);"));
  if (!match) throw new Error("Could not find " + exportName + " in " + file);
  // Source arrays are TypeScript object literals; some use unquoted property keys.
  // Normalize those keys before parsing the JSON-compatible data.
  const jsonCompatible = match[1].replace(/([,{][ \t\r\n]*)([A-Za-z_$][\w$]*)([ \t]*:)/g, '$1"$2"$3');
  try {
    return JSON.parse(jsonCompatible);
  } catch (error) {
    throw new Error("Could not parse " + exportName + " in " + file + ": " + error.message);
  }
}

function readTestimonials(source) {
  const match = source.match(/export const testimonials[^=]*=\s*\[([\s\S]*?)\n\];/);
  if (!match) throw new Error("Could not find homepage testimonials in src/data/content.ts");
  const entries = [];
  for (const objectMatch of match[1].matchAll(/\{([\s\S]*?)\}/g)) {
    const block = objectMatch[1];
    const getString = (key) => {
      const field = block.match(new RegExp("^\\s*" + key + ":\\s*(?:\"((?:\\\\.|[^\"])*)\"|'((?:\\\\.|[^'])*)')\\s*,?\\s*$", "m"));
      if (!field) return "";
      if (field[1] !== undefined) return JSON.parse("\"" + field[1] + "\"");
      return field[2].replace(/\\'/g, "'").replace(/\\\\/g, "\\");
    };
    const ratingMatch = block.match(/^\s*rating:\s*(\d+)\s*,?\s*$/m);
    const id = getString("id");
    const name = getString("name");
    const text = getString("text");
    if (!id || !name || !text) continue;
    entries.push({
      id,
      name,
      role: id.startsWith("client-") ? "" : getString("role"),
      location: getString("location"),
      avatar: getString("avatar"),
      rating: ratingMatch ? Number(ratingMatch[1]) : 5,
      text,
    });
  }
  return entries;
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(value) {
  return decodeHtml(value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim());
}

async function readPortfolioProjects() {
  const html = await fs.readFile(path.resolve("scripts/data/portfolio-source.html"), "utf8");
  const projects = [];
  for (const match of html.matchAll(/<article class="card">([\s\S]*?)<\/article>/g)) {
    const card = match[1];
    const image = card.match(/<img\b[^>]*src="([^"]+)"/i);
    const alt = card.match(/<img\b[^>]*alt="([^"]*)"/i);
    const tag = card.match(/<span class="tag">([\s\S]*?)<\/span>/i);
    const name = card.match(/<h2>([\s\S]*?)<\/h2>/i);
    const description = card.match(/<p>([\s\S]*?)<\/p>/i);
    const link = card.match(/<a\b[^>]*class="visit"[^>]*href="([^"]+)"/i);
    if (!name || !image) continue;
    projects.push({
      name: stripTags(name[1]),
      category: tag ? stripTags(tag[1]) : "eCommerce project",
      description: description ? stripTags(description[1]) : "Store setup, catalog organization and storefront support.",
      image: image[1],
      imageAlt: alt ? decodeHtml(alt[1]) : stripTags(name[1]) + " store example",
      liveUrl: link ? link[1] : "",
    });
  }
  if (projects.length < 100) {
    throw new Error("Expected at least 100 portfolio projects; found " + projects.length);
  }
  return projects;
}

const contentSource = await fs.readFile(path.resolve("src/data/content.ts"), "utf8");
const [additionalReviews, latestReviews, importedReviews, clientReviews, fiverrReviews, projects] = await Promise.all([
  readSourceArray("src/data/additionalClientReviews.ts", "additionalClientReviews"),
  readSourceArray("src/data/latestClientReviews.ts", "latestClientReviews"),
  readSourceArray("src/data/importedClientReviews.ts", "importedClientReviews"),
  readSourceArray("src/data/clientReviews.ts", "clientReviews"),
  readSourceArray("src/data/fiverrClientReviews.ts", "fiverrClientReviews"),
  readPortfolioProjects(),
]);

const reviews = [
  ...readTestimonials(contentSource),
  ...additionalReviews.map((review) => ({ id: review.id, name: review.name, role: "", location: review.location, avatar: "", rating: 5, text: review.text })),
  ...latestReviews.map((review) => ({ id: review.id, name: review.name, role: review.position || "", location: review.location, avatar: "", rating: 5, text: review.text })),
  ...importedReviews.map((review) => ({ id: review.id, name: review.name, role: review.position || "", location: review.location, avatar: "", rating: 5, text: review.text })),
  ...clientReviews.map((review) => ({ id: review.id, name: review.name, role: "", location: review.location, avatar: "", rating: 5, text: review.text })),
].map((review) => ({ ...review, rating: review.rating > 0 ? review.rating : 5 }));

const existingReviewTexts = new Set(reviews.map((review) => review.text.trim().toLocaleLowerCase()));
const seenFiverrTexts = new Set();
for (const review of fiverrReviews) {
  // Respect the explicit exclusion requested for this Fiverr customer.
  if (review.name.trim().toLocaleLowerCase() === "jaysapovits") continue;
  const key = review.text.trim().toLocaleLowerCase();
  if (existingReviewTexts.has(key) || seenFiverrTexts.has(key)) continue;
  seenFiverrTexts.add(key);
  reviews.push({ id: review.id, name: review.name, role: "Fiverr review", location: review.location, avatar: "", rating: review.rating > 0 ? review.rating : 5, text: review.text });
}

const nameCounts = new Map();
for (const review of reviews) {
  const key = review.name.trim().toLocaleLowerCase();
  nameCounts.set(key, (nameCounts.get(key) || 0) + 1);
}
for (const review of reviews) {
  review.displayName = (nameCounts.get(review.name.trim().toLocaleLowerCase()) || 0) > 1
    ? (review.name.trim().split(/\s+/)[0] || review.name)
    : review.name;
}

await fs.writeFile(DATA_PATH, JSON.stringify({ reviews, projects }), "utf8");

async function addRendererToStaticPages(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await addRendererToStaticPages(fullPath);
      continue;
    }
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".html")) continue;
    if (fullPath === path.join(ROOT, "index.html") || entry.name.toLowerCase().startsWith("yandex_")) continue;

    let html = await fs.readFile(fullPath, "utf8");
    if (!/<body\b/i.test(html)) continue;
    const scriptTag = '<script id="fjx-sitewide-reviews-portfolio" src="/fjx-sitewide-sections.js" defer></script>';
    if (!html.includes('id="fjx-sitewide-reviews-portfolio"')) {
      html = html.replace(/<\/body\s*>/i, scriptTag + "\n</body>");
      await fs.writeFile(fullPath, html, "utf8");
    }
  }
}

await addRendererToStaticPages(ROOT);
console.log("Generated shared data for " + reviews.length + " client reviews and " + projects.length + " portfolio projects.");
