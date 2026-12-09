# Mentation literature review — log (2026-12-09)

## Process
1. **Extraction** — 9 Sonnet agents searched PubMed / Europe PMC / official documentation for all 18 Mentation outcomes (US studies only) and wrote structured records with verbatim quotes (`atlas/data/_extraction/done/`).
2. **Accuracy review** — 10 Opus agents re-read every source and checked each measure: citation, US setting, definition, validation level, and every metric value, CI, and quote. Reports: `atlas/data/_review/*.md`.
3. **Lead review** — reviewer findings applied; duplicate entries merged (CHART-DEL ED validation, eRADAR); citation corrections applied; build validation passes.

## Result
| | Count |
|---|---|
| Outcomes | 18 (all reviewed) |
| Measures | 93 |
| Citations | 129 |
| Data sources | 27 |
| Measures: confirmed / corrected / partially confirmed by AI review | 13 / 76 / 4 |
| Metrics: confirmed / corrected against source | 275 / 44 (0 unconfirmed) |
| Best validation level: reference / proxy / face / none | 32 / 16 / 1 / 44 |

All records remain `status: extracted` ("Unverified" in the atlas) until a human checks them.

## Conventions settled during review
- Predictive association with an outcome (e.g., mortality, length of stay) without a reference standard → level `none`, type `predictive` (Kosar 2017, Rosner 2026).
- Correlation with another scale (e.g., CMAI, ZBI) → `proxy`, even when the other scale is well validated.
- Research cohorts (SAGES, HABS-HD, MCSA, WHICAP) → `survey`; disease/program registries (MADRC, ALZ-NET, HELP logs, CMS IQR) → `registry`.
- Prevalence, "% eligible", uptake, and pass rates are never validation metrics (kept in limitations).

## Decisions (2026-12-09)
1. Correlation with a validated clinical scale stays **proxy**; "Reference standard" means case-level agreement with a clinical standard.
2. Precision-only validations keep their level but carry a **"Partial validation"** badge (Ryvicker 2024, Yun 2024).
3. Wei 2025 combined "MCI or ADRD" phenotype is **listed under both** MCI and Dementia (any).
4. The 2020 revised CCW algorithm (**CCW-30**) gets its own measure, validated by Wu 2026.
5. Kim 2017 stays typed `claims` (the algorithm is designed for claims data); its notes state it was validated on single-hospital records.
6. Text-only citations are now linked to their measures as related references.

## Follow-up checks (2026-12-09)
- Gianattasio 2019 erratum: corrects only the Crimmins algorithm rows; Langa-Weir values unchanged.
- Wang 2025 ARIC correction: one code typo (294.0 printed as 290.40); results unchanged.
- Pittock 2023: aducanumab criterion corrected to CDR global = 0.5 (not ≥0.5).
- CMS GUIDE billing codes confirmed from MLN fact sheet MLN7172818 (2026) and added.
- Thombley 2024 full text unreachable; definitions labeled as from Rosner 2026 and the IHI worksheet.

Still open: Odenheimer 2013 measure specifications (no readable full text) and post-2023 MAC billing rules for amyloid PET. Source-text discrepancies (item 8) are recorded as reported by the papers.

## Original open items (kept for the record)
1. **Correlation with a validated clinical scale** (e.g., MDS ARBS vs CMAI): keep as `proxy`, or count as `reference`?
2. **Precision-only validations** (Ryvicker 2024 home-health NLP, Yun 2024 order keyword search): flag as partial validation?
3. **Wei 2025 EHR phenotype** labels "MCI or ADRD" combined — keep under MCI, move to Dementia, or list under both?
4. **Kim 2017 delirium algorithm** is typed `claims` but was validated on one hospital's discharge codes and in-hospital drug records.
5. **CCW-30 (2020 revised CCW algorithm)** — Wu 2026 validates it; it may deserve its own measure distinct from Taylor 2009.
6. **Errata not yet read**: Gianattasio 2019 (Epidemiology 30(6):e40–e44) and Wang 2025 ARIC (Am J Epidemiol, doi 10.1093/aje/kwag142) may change recorded values.
7. **Unverified details** noted in files: CMS GUIDE HCPCS codes, Odenheimer 2013 measure specifications, Thombley 2024 mentation definitions, Pittock aducanumab CDR criterion (eAppendix 1), post-2023 MAC billing rules for amyloid PET.
8. **Source-text discrepancies recorded as-is**: Park 2024 (101 vs 114), Stettenbauer 2024 (1119 vs 1199), McCreedy 2019 (α .64 vs .65), Jennings 2016 (9,895 vs 9,982), Wei 2025 study period.
9. **Unused citations** (kasper-2015, haugen-2018, hshieh-2018, cms-ced-amyloid, and a few others) are referenced only in text — decide whether to link them as related citations.
