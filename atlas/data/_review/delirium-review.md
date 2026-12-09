# Delirium measures: review (agent:opus, 2026-12-09)

Sources: PubMed abstracts for all 8 PMIDs. Full text was read for Kosar 2017, Kim 2017, Moura 2022, St Sauver 2023 and Ge 2022 (PMC/BioC). Fu 2022 and Thao 2025 were read through the PMC web page with a web reader, so their quotes should be spot-checked. Inouye 2005 is abstract only (not open access). All 8 are US studies, so none were removed.

## Per measure

| Measure | Result | Fixes |
|---|---|---|
| delirium-assessment-kosar-2017 | corrected | The value, CI and quote were confirmed. Level kept as `none` with type `predictive`: the only evidence is the association with 30-day mortality, and there is no reference standard. This is not criterion validity, and calling it `proxy` would overstate it. The limitations were rewritten to use the authors' own statement of "seemingly low sensitivity" (4.3% vs about 15% by research CAM, from Marcantonio). This replaces the unsourced "10-30% expected" figure. |
| delirium-claims-inouye-2005 | corrected | Sensitivity of 3% and specificity of 99% were confirmed in the abstract. Removed the `reliability` type. The code list and CIs are only in a secondary source (Kim 2017 Table 4), so they are recorded in the notes and not added as metrics. |
| delirium-claims-kim-2017 | corrected | Full text read. Added the exact 95% CIs from Table 2, PPV/NPV, and the specificities of the single-component algorithms (98% for codes, 99% for antipsychotics). **Data sources were wrong.** The study used single-hospital (BIDMC) discharge and in-hospital medication data, not Medicare FFS or Part D, and in-hospital antipsychotics never appear in Part D. Changed to `ehr-single-system` with the inpatient claim type. Years set to 2014-2016. Code counts set to 32 ICD-9 and 52 ICD-10 codes. |
| delirium-claims-moura-2022 | confirmed | The paper is confirmed (Med Care 2022;60(11):852-859, PMID 36043702, PMC9588515). All 5 metrics match verbatim. The SDs and ranges were **not** stored as CIs (ci = null), which is correct. The only CI stored is the one for CV-AUC, 0.84-0.91. I removed an irrelevant note about a co-author. |
| delirium-ehr-fu-2022 | corrected | **Fu 2022 sample was wrong.** The evaluation used 150 held-out patients, drawn from a pool of 731 Biobank members who all had an ICD-9 code for delirium or altered consciousness. This enriched sample makes the reported 100% specificity hard to generalize. Years set to 2009-2015. The NLP-mCAM "sensitivity" of 0.827 is a micro-average and equals the accuracy. **St Sauver 2023:** years corrected from 2016-2017 to 2011-2017. Its 200-person review sample was stratified on the index-test results (50 per ICD/NLP cell), so its sensitivity and specificity may be biased; this is noted. Its metrics were confirmed verbatim. |
| delirium-ehr-ge-2022 | corrected | Split into two validations. (1) Sentence-level micro F1 of 0.978 against expert text labels, recoded from `reference` to **`proxy`**. This is not patient-level validity, and the external test sentences came from research assessment records, not clinical notes. (2) Patient-level phi of 0.256 (CI 0.252-0.259) against a one-time research CAM in 395 patients, coded `reference`. That agreement is weak, and no sensitivity or specificity against CAM was reported. Limitations updated to match. |
| delirium-ehr-inouye-2005 | corrected | All 4 metrics confirmed in the abstract. Removed `reliability`, because the kappa of 0.41 is chart-vs-CAM agreement, not inter-rater reliability. Removed an unverified remark about ICU sensitivity. The age criterion (70+) is marked unconfirmed. |
| delirium-ehr-thao-2025 | corrected | **The unweighted accuracy was wrong:** 72.5% (68.7-76.0) corrected to 79.0% (75.5-82.1), which is 474/600. Added as metrics: the weighted sensitivity, specificity and accuracy, and the inter-rater kappa of 0.77 (67 dual-abstracted charts). Dementia corrected: it was 40.8% of the sample and 20% of the full cohort, and the paper does not quantify its effect on accuracy. Quotes were switched to the full-text wording. |

Outcome file (outcomes/mentation/delirium.json): `definition` and `research_gaps` were updated. The old research_gaps said the US claims evidence was a single small cohort, which ignored Moura 2022 (932 people). The definition now names DSM criteria as the diagnostic basis and CAM as the reference instrument.

## Citation corrections (citations.json not edited)
- kim-2017: add `pmcid` = PMC5583076. Set `journal` = "Pharmacoepidemiol Drug Saf 26(8):945-953".
- inouye-2005: set `journal` = "J Am Geriatr Soc 53(2):312-318".
- thao-2025: an author manuscript is in PMC (PMC12354326), so `open_access` could be true. Full author list: Thao P, Carpenter KP, Howick AS, Mullan AF, Boie MA, Maia IW, Palmer AK, Southerland LT, Goldberg EM, Jeffery MM, Bellolio F.
- st-sauver-2023: PubMed lists "Weston S" (not "Weston SA").
- All other fields (titles, DOIs, PMIDs) were verified against PubMed and are correct.

## Needs human attention
1. **Fold Thao 2025 into CHART-DEL.** delirium-ehr-thao-2025 uses the same instrument as delirium-ehr-inouye-2005 (the paper's stated aim is to validate CHART-DEL in the ED). Recommendation: make it a second validation under delirium-ehr-inouye-2005, add "hospital (ED)" context and Thao's population note, then retire the separate file. Files were not merged.
2. **Kosar level policy.** Under the current vocabulary, an outcome association with no reference standard is recorded as level `none` with type `predictive`. Confirm this is the convention you want atlas-wide. Also consider searching for the MDS 3.0 national validation (Saliba et al., RAND/CMS) for CAM-item agreement data; it was not searched in this review.
3. **Kim 2017 framing.** The measure is still labelled `source_type: claims`, but it was validated only on single-hospital data. It applies to inpatient claims and drug-utilization databases (Premier/Vizient-type), not to Medicare Part D.
4. **Spot-check web-read quotes.** The Fu 2022 and Thao 2025 full-text quotes came through a web reader; check them against the PDF.
