#!/usr/bin/env python3
"""Translate HTML files offline with Argos Translate; no hosted translation API."""
import argparse
import json
import sys

import argostranslate.package
import argostranslate.translate
import translatehtml

parser = argparse.ArgumentParser()
parser.add_argument("--target", required=True)
parser.add_argument("--input", required=True)
parser.add_argument("--output", required=True)
args = parser.parse_args()

with open(args.input, encoding="utf-8") as source_file:
    html_pages = json.load(source_file)

argostranslate.package.update_package_index()
packages = argostranslate.package.get_available_packages()
package = next(
    (item for item in packages if item.from_code == "en" and item.to_code == args.target),
    None,
)
if package is None:
    raise RuntimeError(
        f"No direct Argos model is listed for en->{args.target}. "
        "Check the Argos package index before running this locale."
    )

installed = argostranslate.translate.get_installed_languages()
source_language = next(language for language in installed if language.code == "en")
target_language = next(language for language in installed if language.code == args.target)
translation = source_language.get_translation(target_language)

if translation is None:
    print(f"Downloading and installing Argos model en->{args.target}...", flush=True)
    argostranslate.package.install_from_path(package.download())
    installed = argostranslate.translate.get_installed_languages()
    source_language = next(language for language in installed if language.code == "en")
    target_language = next(language for language in installed if language.code == args.target)
    translation = source_language.get_translation(target_language)

if translation is None:
    raise RuntimeError(f"Argos could not initialize en->{args.target} translation.")

translated_pages = []
for index, html in enumerate(html_pages, start=1):
    translated_pages.append(str(translatehtml.translate_html(translation, html)))
    if index % 25 == 0:
        print(f"Translated {index}/{len(html_pages)} pages for {args.target}.", flush=True)

with open(args.output, "w", encoding="utf-8") as output_file:
    json.dump(translated_pages, output_file, ensure_ascii=False)
print(f"Completed {len(translated_pages)} pages for {args.target}.", flush=True)
