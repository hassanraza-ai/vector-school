# Translation releases

English is the default. There are no translation approvals or published languages in this change. A language becomes available through links on the homepage, glossary and matching English lessons. The site never redirects based on browser language or stores a preference. These are reading pages. Practice, citations, notes, assessments and progress stay on the canonical English lesson.

## Spanish reading packet

The [Spanish draft](src/translations/es/) covers *What counts as AI?* and *Diagnose gradient descent*, the navigation labels and eight glossary concepts. The source versions are 0.1.2 and 0.1.5. Check the numeric examples, decimal notation and terminology with a fluent reviewer before publishing. The files are visible in source control. No approval or public language route has been added.

## Prepare a candidate

From `academy/`, create `src/translations/<lang>/catalog.json`. Use a canonical language tag such as `ar`, `pt-BR` or `zh-Hant`. Node uses the locale to choose the document direction. Print the starting JSON with this command, then translate the name and every label.

```sh
node --input-type=module -e 'import { english } from "./src/lib/translations.ts"; console.log(JSON.stringify({name:"",labels:english,lessons:{},terms:{}},null,2))'
```

- Set `name` to the language name in that language. Preserve the EN marker in the fallback explanation.
- Key each entry in `lessons` by the exact English filename stem. Supply `title`, `summary` and the English frontmatter `version` as strings. Write the translated body in the same directory as `<id>.mdx`. The page supplies the H1, summary, source link, version and glossary links. Start body sections at H2. Keep equations, code, citations and IDs accurate. Translate descriptions and alternatives, including diagrams, and keep text out of images.
- Key each entry in `terms` by an existing ID from `src/lib/glossary.ts`. Supply `name`, `definition` and `example`. The route inherits related IDs. Omitted terms and lessons appear in English with an EN marker.
- Treat MDX as executable source. Review imports and links like any other code. Keep private drafts outside the repository. Without `release.json`, there is no localized HTML route or language link.

## Review and enable

Ask a fluent human reviewer familiar with the subject to compare all included material with the English sources, including any machine translation. Check navigation, examples, vocabulary, links, mixed-direction numbers and code, and mobile rendering. Capture the reviewed digest in the written approval. For example, to calculate it for an Arabic candidate, run

```sh
node --input-type=module -e 'import { translationCandidate } from "./src/lib/translations.ts"; console.log(translationCandidate("ar").sha256)'
```

Only after approval, add a sibling `release.json` with these fields.

| Field | Required value |
| --- | --- |
| `humanReviewed` | Boolean true |
| `reviewer` | The approving human’s name or identifiable handle |
| `reviewedOn` | Actual review date in YYYY-MM-DD |
| `evidence` | HTTPS link to the recorded approval, without embedded credentials |
| `sha256` | The exact 64-character digest the reviewer approved |

The build checks the record format and digest offline. A maintainer must open the review and confirm reviewer identity, approval and digest before merging. The hash covers the catalog, English labels, included English lesson files and translated bodies, and included glossary sources. A stale version, changed digest or malformed release stops the build. Remove the release file to withdraw that language until the next review. Restart the dev server after editing the catalog or release.

## Verify

Run `node --test tests/translations.test.mjs` and `node tests/translations-browser.mjs` from the academy directory. The browser check builds only a temporary fixture and uses Chromium with JavaScript disabled at 320 CSS pixels. Set `CHROMIUM_PATH` if needed. Synthetic test inputs stay outside the publication directory.

Before merging an approved release, check the academy preview at `translations/<lang>/`, `translations/<lang>/glossary/#<term-id>` and `translations/<lang>/lessons/<id>/`. Follow English links back to the corresponding source. Test keyboard focus and reading preferences, including 200% text size. Confirm translated lesson and glossary paths have the same IDs as English.
