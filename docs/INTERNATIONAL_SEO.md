# Multilingual SEO build setup

The production build can generate localized static HTML pages from the English source pages for:

- French (`/fr/`)
- German (`/de/`)
- Spanish (`/es/`)
- Italian (`/it/`)
- Dutch (`/nl/`)
- Portuguese (`/pt/`)
- Arabic (`/ar/`, right-to-left)
- Hindi (`/hi/`)
- Urdu (`/ur/`, right-to-left)

English remains at the existing URLs. The generator uses Google Cloud Translation API v2, preserves HTML markup, updates the page language and canonical URL, localizes same-site page links, adds reciprocal hreflang annotations, and adds generated URLs to `public/sitemap.xml`.

## Required deployment configuration

1. Create or select a Google Cloud project.
2. Enable the **Cloud Translation API** and configure billing/quotas.
3. Create an API key restricted to the Cloud Translation API. Keep the key private.
4. Add the key to the production build environment as `GOOGLE_TRANSLATE_API_KEY`.
   - In Vercel: Project → Settings → Environment Variables.
   - Add it to the Production environment (and Preview if preview builds should generate translations).
5. Trigger a new production deployment.

Do not put the key in source code, `VITE_*` variables, or client-side settings. The script reads it only during the Node.js build.

If the variable is absent, the build safely skips translation generation and does not add language alternates for pages that have not been translated.

## Operational notes

- The first translated build makes API requests for each source page and each target language. Monitor Google Cloud quotas and billing.
- Rebuilds translate the pages again; use API quotas/budgets to control spend.
- Very large HTML documents above the per-request size limit are reported and skipped rather than being partially translated. Check build logs for any such pages.
- Machine translations should be reviewed by fluent speakers before being treated as final commercial/legal copy, especially service claims, pricing, local terminology, and Arabic/Urdu right-to-left presentation.
- The locale folders are generated into `public/` during the build; do not edit generated locale HTML directly.
