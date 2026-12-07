import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, "privacy-policy/index.html");
const html = await readFile(htmlPath, "utf8");
const vite = await createServer({
  configFile: path.join(rootDir, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const [{ default: PrivacyPolicyPage }, { CurrencyProvider }, { LanguageProvider }] = await Promise.all([
    vite.ssrLoadModule("/src/components/PrivacyPolicyPage.tsx"),
    vite.ssrLoadModule("/src/context/CurrencyContext.tsx"),
    vite.ssrLoadModule("/src/context/LanguageContext.tsx"),
  ]);
  const markup = renderToString(
    createElement(CurrencyProvider, null,
      createElement(LanguageProvider, null, createElement(PrivacyPolicyPage))),
  );
  const h1Count = (markup.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    throw new Error("Expected exactly one Privacy Policy H1 in prerendered HTML; found " + h1Count + ".");
  }
  const rootStart = html.indexOf('<div id="root"></div>');
  const clientEntry = html.indexOf('<script type="module" src="/src/privacy-policy.tsx"></script>');
  if (rootStart === -1 || clientEntry === -1 || clientEntry <= rootStart) {
    throw new Error("Could not locate the privacy-policy root and client entry.");
  }
  const prerenderedRoot = '<div id="root" data-prerendered="true">' + markup + "</div>\n    ";
  const output = html.slice(0, rootStart) + prerenderedRoot + html.slice(clientEntry);
  await writeFile(htmlPath, output);
  console.log("Prerendered the Privacy Policy page with its complete content and one H1.");
} finally {
  await vite.close();
}
