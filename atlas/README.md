# 5M Atlas

An interactive atlas of how geriatric (5M) outcomes are measured and validated in US claims, EHR, survey, standardized assessment, and registry data. Mentation is the first domain.

## Run locally

No install needed. From this folder:

```
node scripts/build-data.mjs        # validate data and rebuild js/atlas-data.js
python -m http.server 8123         # then open http://localhost:8123
```

`index.html` also opens directly from disk.

## Structure

```
index.html, css/, js/app.js    the site (plain HTML/CSS/JS, no dependencies)
js/atlas-data.js               generated bundle; do not edit
data/vocab.json                controlled vocabularies (sources, settings, validation levels, metrics)
data/domains.json              the 5 Ms
data/categories.json           canvas rows
data/data-sources/*.json       one record per data source (Medicare FFS, NHATS, MDS 3.0, ...)
data/outcomes/<domain>/*.json  one record per outcome
data/measures/<domain>/*.json  one record per measure, with nested validation studies
data/citations.json            references
data/_extraction/              raw literature-extraction output, merged by scripts/merge-extraction.mjs
scripts/build-data.mjs         validates every file and builds the bundle
```

The full schema is described in `../docs/schema-draft.md`.

## Adding evidence

1. Add or edit JSON files under `data/` (or merge an extraction file with `node scripts/merge-extraction.mjs data/_extraction/<file>.json`).
2. Run `node scripts/build-data.mjs`. It refuses to build if any value is outside the vocabularies, a reference is missing, or a metric lacks a verbatim quote and location.
3. After checking a record against the source paper, change its `status` from `extracted` to `verified`.
