# 5M Atlas

An interactive atlas of how geriatric (5M) outcomes are measured and validated in US claims, EHR, survey, standardized assessment, and registry data. Mentation is the first domain; Mobility, Medications, Multicomplexity, and Matters Most will follow.

- `atlas/` — the site (plain HTML/CSS/JS) and its data. See [atlas/README.md](atlas/README.md).
- `docs/schema-draft.md` — data schema and validation-level definitions.
- `docs/literature-review-log.md` — how the evidence was extracted and checked, and the decisions made.

## Run locally

```
cd atlas
node scripts/build-data.mjs
python -m http.server 8123
```

Then open http://localhost:8123.
