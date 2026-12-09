# 5M Atlas — Data Schema (v0.2)

Status: locked for the prototype (decisions in section 6).

## 1. Overview

The atlas is driven entirely by data files. The app reads them and renders the canvas, filters, and side panels. Adding a new M, outcome, or paper = adding files, not code.

```
Domain (5 Ms)
 └─ Category (Identification, Diagnosis, ...)
     └─ Outcome (e.g., Delirium)                 ← a concept
         └─ Measure (e.g., Kim 2017 claims algo) ← one way to capture it, in one source type
             └─ Validation (one per study)        ← evidence + metrics + provenance

Data source (Medicare FFS, MDS 3.0, HRS, ...)    ← shared records, referenced by ID
Citation                                          ← shared records, referenced by ID
```

Canvas mapping: each card = one **Outcome × Source type** pair. The card exists if the outcome has at least one measure of that source type. The card's color = the **best validation level** among those measures.

## 2. File layout

```
data/
  domains.json           # the 5 Ms (status: live | coming_soon)
  categories.json        # rows of the canvas, per domain
  vocab.json             # controlled vocabularies (source types, settings, levels, ...)
  data-sources/          # one file per data source (v2 catalog will build on these)
    medicare-ffs.json
    mds-3.json
    hrs.json
  outcomes/mentation/    # one file per outcome
    delirium.json
  measures/mentation/    # one file per measure (validations nested inside)
    delirium-claims-kim-2017.json
  citations.json         # all references
schema/                  # JSON Schema files; every data file is checked against them
```

## 3. Controlled vocabularies (`vocab.json`)

These power the filters, so values must come from fixed lists.

| Vocabulary | Values |
|---|---|
| `source_type` | `claims`, `ehr`, `survey`, `assessment` (MDS, OASIS, IRF-PAI, LCDS), `registry` |
| `setting` | `community`, `hospital`, `post_acute`, `nursing_home` |
| `validation_level` | `reference` — validated against clinical reference standard; `proxy` — validated against another data source or algorithm; `face` — face/content validity only; `none` — not validated |
| `validation_type` | `criterion`, `construct`, `predictive`, `content`, `reliability` |
| `reference_standard_type` | `clinical_consensus`, `chart_review`, `structured_instrument`, `survey_algorithm`, `registry`, `other` |
| `status` (review state) | `draft`, `extracted`, `verified` |
| `m_tags` | `mentation`, `mobility`, `medications`, `multicomplexity`, `matters_most` |

## 4. Entities

### 4.1 Outcome

| Field | Type | Req. | Notes |
|---|---|---|---|
| `id` | slug | ✔ | `delirium` |
| `domain` | domain id | ✔ | `mentation` |
| `category` | category id | ✔ | `identification` |
| `name` | text | ✔ | "Delirium" |
| `definition` | text | ✔ | 1–3 sentences, plain language |
| `why_it_matters` | text | ✔ | HSR relevance; shown to new users |
| `settings` | setting[] | ✔ | where it is relevant |
| `m_tags` | m_tag[] | | other Ms it touches (should be rare) |
| `related_outcomes` | outcome id[] | | e.g., delirium → dementia-after-delirium |
| `research_gaps` | text | | domain-level limitations / opportunities |
| `status` | status | ✔ | review state |

### 4.2 Measure

| Field | Type | Req. | Notes |
|---|---|---|---|
| `id` | slug | ✔ | `delirium-claims-kim-2017` |
| `outcome` | outcome id | ✔ | |
| `name` | text | ✔ | "Kim claims-based delirium algorithm" |
| `source_type` | source_type | ✔ | determines canvas column |
| `data_sources` | data source id[] | ✔ | `medicare-ffs` |
| `settings` | setting[] | ✔ | |
| `target_population` | text | ✔ | e.g., "Medicare FFS beneficiaries ≥65, hospitalized" |
| `developed_by` | citation id | ✔ | |
| `definition.approach` | enum[] | ✔ | `diagnosis_codes`, `procedure_codes`, `prescriptions`, `instrument_score`, `nlp`, `combination`, `self_report`, `proxy_report`, `performance_test` |
| `definition.description` | text | ✔ | operational definition in words |
| `definition.code_systems` | text[] | | `ICD-10-CM`, `ICD-9-CM`, `CPT`, `HCPCS`, `NDC` |
| `definition.code_list_url` | url | | link to the published code list |
| `definition.lookback` | text | | e.g., "3 years" |
| `definition.claim_types` | text[] | | inpatient, outpatient, carrier, SNF, HH, hospice |
| `definition.instrument` | text | | e.g., "BIMS ≤7" |
| `validations` | Validation[] | | empty list = not validated |
| `limitations` | text | | |
| `research_opportunities` | text | | |
| `status` | status | ✔ | |

`validation_level` of a measure is **computed** = best level among its validations (`none` if empty).

### 4.3 Validation (nested in a measure; one per validation study)

| Field | Type | Req. | Notes |
|---|---|---|---|
| `citation` | citation id | ✔ | |
| `level` | validation_level | ✔ | |
| `types` | validation_type[] | ✔ | |
| `reference_standard.type` | reference_standard_type | | |
| `reference_standard.name` | text | | e.g., "HRS-ADAMS consensus diagnosis" |
| `sample.n` | integer | | |
| `sample.population` | text | | |
| `sample.setting` | setting | | |
| `sample.years` | text | | data years, e.g., "2001–2003" |
| `sample.us_national` | boolean | | nationally representative US sample? |
| `metrics` | Metric[] | | see below |
| `notes` | text | | subgroup findings, caveats |

**Metric** — every number carries its provenance:

| Field | Type | Req. | Notes |
|---|---|---|---|
| `name` | enum | ✔ | `sensitivity`, `specificity`, `ppv`, `npv`, `c_statistic`, `kappa`, `icc`, `accuracy`, `f1`, `other` |
| `value` | number | ✔ | proportions stored as 0–1 |
| `ci` | [low, high] | | 95% CI if reported |
| `subgroup` | text | | e.g., "age ≥85"; blank = overall |
| `quote` | text | ✔ | verbatim sentence/table row from the paper |
| `location` | text | ✔ | e.g., "Table 2", "p. 5" |

### 4.4 Data source (shared; foundation for the v2 catalog)

| Field | Type | Req. | Notes |
|---|---|---|---|
| `id` | slug | ✔ | `nhats` |
| `name` | text | ✔ | "National Health and Aging Trends Study" |
| `short_name` | text | ✔ | "NHATS" |
| `source_type` | source_type | ✔ | |
| `steward` | text | | NIA / CMS / ... |
| `population` | text | ✔ | coverage |
| `us_national` | boolean | ✔ | nationally representative? |
| `years` | text | | |
| `linkages` | data source id[] | | e.g., NHATS → medicare-ffs |
| `access` | enum | | `public`, `registration`, `restricted_dua`, `commercial` |
| `url` | url | | |

### 4.5 Citation

`id` (e.g., `kim-2017`), `authors`, `year`, `title`, `journal`, `doi`, `pmid`, `url`, `open_access` (bool).

### 4.6 Provenance (on outcomes, measures, validations)

| Field | Notes |
|---|---|
| `status` | `draft` → `extracted` (agent) → `verified` (human/lead review) |
| `extracted_by` | e.g., "agent:sonnet" |
| `verified_by` | reviewer initials |
| `verified_on` | date |

All records are shown; anything not `verified` carries an "Unverified" label.

## 5. Example (structure only — values are placeholders, not extracted data)

```yaml
# measures/mentation/delirium-claims-kim-2017.json
id: delirium-claims-kim-2017
outcome: delirium
name: Claims-based delirium algorithm (Kim)
source_type: claims
data_sources: [medicare-ffs]
settings: [hospital, post_acute]
target_population: TBD
developed_by: kim-2017
definition:
  approach: [diagnosis_codes]
  description: TBD
  code_systems: [ICD-9-CM, ICD-10-CM]
  code_list_url: TBD
  claim_types: [inpatient]
validations:
  - citation: kim-2017
    level: reference
    types: [criterion]
    reference_standard:
      type: chart_review
      name: TBD
    sample: { n: TBD, population: TBD, setting: hospital, years: TBD, us_national: false }
    metrics:
      - name: sensitivity
        value: TBD
        ci: [TBD, TBD]
        quote: "TBD — verbatim from paper"
        location: "Table X"
limitations: TBD
research_opportunities: TBD
status: draft
```

## 6. Decisions (locked, v0.2)

1. **Validation levels** — keep the 4 levels (`reference`, `proxy`, `face`, `none`). They can be remapped later if needed. Chart review against a structured method (e.g., CHART-DEL) counts as `reference`.
2. **US only** — only US validation studies are included. `sample.us_national` stays to flag nationally representative samples.
3. **References and quotes** — each card's side panel lists its references. Every metric value is clickable and opens a popover with the verbatim quote, its location, and the full citation (with DOI/PubMed links).
4. **Settings** — 4 settings, each with a tooltip:
   - `community` — community-dwelling, incl. primary care and outpatient
   - `hospital` — inpatient and ED
   - `post_acute` — SNF, IRF, LTCH, home health
   - `nursing_home` — long-stay nursing home residents
   (`home_health` and `hospice` removed from the vocabulary.)
5. **Unverified and unvalidated records** — shown with a label ("Unverified" / "Not validated"). Users decide whether to use them; they also signal gaps and opportunities for new validation work.
