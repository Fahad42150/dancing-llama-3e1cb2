import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve("public");
const currentYear = new Date().getFullYear();
const copyrightText = `© ${currentYear} FJX Studio. All rights reserved.`;

function walkHtml(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(fullPath, files);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) files.push(fullPath);
  }
  return files;
}

let updatedFiles = 0;
let updatedFooters = 0;

for (const file of walkHtml(publicDir)) {
  const original = fs.readFileSync(file, "utf8");
  let footerChanged = false;
  const html = original.replace(/<footer\\b[\\s\\S]*?<\\/footer>/gi, (footer) => {
    const normalized = footer.replace(
      /(?:©\\s*)?\\d{4}(?:\\s*[-–]\\s*\\d{4})?\\s+FJX Studio\\.\\s*All rights reserved\\.?/gi,
      copyrightText,
    );
    if (normalized !== footer) {
      footerChanged = true;
      updatedFooters += 1;
    }
    return normalized;
  });

  if (html !== original) {
    fs.writeFileSync(file, html, "utf8");
    updatedFiles += 1;
  }
}

console.log(
  `[copyright] Set static FJX Studio footer copyright to ${currentYear} in ${updatedFooters} footer(s) across ${updatedFiles} HTML file(s).`,
);
