import fs from "node:fs";
import path from "node:path";

// Restore both Yandex verification URLs after all HTML enhancement scripts.
// Vite copies files from public/ into dist/ unchanged.
const publicDir = path.join(process.cwd(), "public");
const content = '<html>\n    <head>\n        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">\n    </head>\n    <body>Verification: cd91a0d7e7a6ba0e</body>\n</html>\n';

for (const filename of ["yandex_cd91a0d7e7a6ba0e.html", "cd91a0d7e7a6ba0e.html"]) {
  fs.writeFileSync(path.join(publicDir, filename), content, "utf8");
  console.log(`[yandex-verification] Restored public/${filename}`);
}
