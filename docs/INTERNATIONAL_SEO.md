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

Translations are generated locally with **Argos Translate**, an open-source offline machine-translation engine. The process does not call Google Cloud Translation, LibreTranslate's hosted API, or another paid translation API, and it does not require an API key.

Argos model files are downloaded from the public Argos package index the first time each language is generated. Model downloads and local CPU processing are not translation API charges. Your computer, CI runner, or build host still uses its own compute time, storage, and bandwidth; hosting-provider limits or charges may apply.

Argos is self-hosted/local inference, not a cloud translation service. Translation quality varies by language and is generally below professional human translation. Have fluent reviewers check commercial copy, service descriptions, pricing, legal claims, and RTL layouts before publishing.

## Generate locale pages

Use a machine with Python 3.9+ and sufficient free disk space, memory, and time:

1. Install Node.js dependencies for the project as usual.
2. Create a Python virtual environment: `python3 -m venv .venv-translation`.
3. Install the offline translator dependencies: `.venv-translation/bin/python -m pip install -r scripts/translation-requirements.txt` (on Windows PowerShell, use `.venv-translation\\Scripts\\python.exe -m pip install -r scripts/translation-requirements.txt`).
4. Run `PYTHON=.venv-translation/bin/python npm run translate:offline` (on Windows PowerShell, set `$env:PYTHON='.venv-translation\\Scripts\\python.exe'` before running `npm run translate:offline`).
5. Review the generated pages and diffs, especially language-specific terminology and Arabic/Urdu layout.
6. Commit the generated locale files, updated English hreflang tags, and updated `public/sitemap.xml`.
7. Run `npm run build` to build the site. The normal production build does not download translation models or run translation again.

Run `npm run translate:offline` again after changing English source pages. It regenerates the locale output from the current English pages.

## SEO behavior

English remains at the existing URLs. Generated pages receive a localized `lang` attribute, localized canonical and Open Graph URL, same-site localized links, reciprocal hreflang annotations, and sitemap entries. Arabic and Urdu receive `dir="rtl"`.

Only generate and publish alternate links together with the matching translated pages. Do not add hreflang references for locale URLs that have not been generated. The generator updates English alternates after successful locale generation.

## Operational notes

- Model downloads happen once per locale when the Argos model is not already installed in the local environment; keep the model cache between runs to avoid downloading again.
- Translation is CPU-intensive. Generate on a capable local machine or a dedicated runner rather than on every Vercel deployment.
- The generated locale pages are static files copied into the production build. The Vercel build only needs the committed files and does not need Python or Argos installed.
- Review all machine translations before launch. Machine-translated pages should not be treated as reviewed or localized commercial copy without human QA.
