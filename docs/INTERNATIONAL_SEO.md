# Multilingual SEO: offline translation setup

The site supports English plus these generated locale paths:

- French: `/fr/`
- German: `/de/`
- Spanish: `/es/`
- Italian: `/it/`
- Dutch: `/nl/`
- Portuguese: `/pt/`
- Arabic: `/ar/` (right-to-left)
- Hindi: `/hi/`
- Urdu: `/ur/` (right-to-left)

## Translation engine and costs

Translations are generated with **Argos Translate**, an open-source offline machine-translation engine. The process does not call Google Cloud Translation, LibreTranslate's hosted API, or another paid translation API, and it does not require an API key.

Argos model files are downloaded from the public Argos package index the first time each language is generated. Model downloads and local CPU processing are not translation API charges. GitHub Actions uses a hosted runner to perform generation; repository/runner quotas and bandwidth limits still apply.

Argos is local inference, not a cloud translation service. Translation quality varies by language and is generally below professional human translation. Have fluent reviewers check commercial copy, service descriptions, pricing, legal claims, and RTL layouts before publishing.

## Automatic generation

The GitHub Actions workflow at `.github/workflows/generate-translations.yml` automatically runs when relevant source pages or translation scripts change on the `feat/multilingual-seo` branch. It installs the Python dependencies, downloads the Argos models as needed, generates the locale HTML under `public/<locale>/`, and commits the generated pages back to that branch.

The generated pages are static files. The normal Vercel production build does not need Python or Argos installed and does not run translation again.

To run generation manually, open the repository's **Actions** tab, select **Generate offline translations**, and choose **Run workflow** on the `feat/multilingual-seo` branch. This is an optional fallback; no API key or local setup is required.

## SEO behavior

English remains at the existing URLs. Generated pages receive a localized `lang` attribute, localized canonical and Open Graph URLs, same-site localized links, reciprocal hreflang annotations, and sitemap entries. Arabic and Urdu receive `dir="rtl"`.

Only publish alternate links together with the matching translated pages. The generator updates English alternates only after all locale pages have been generated successfully.

## Operational notes

- Model downloads are cached by the GitHub Actions workflow to avoid downloading them again on every run.
- Translation is CPU-intensive and may take a while for a large site.
- Generated locale pages are committed as static files so production deployments do not need a translation API, Python, or model downloads.
- Review all machine translations before launch. Machine-translated pages should not be treated as reviewed or localized commercial copy without human QA.
