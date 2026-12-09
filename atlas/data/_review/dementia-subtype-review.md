# Review: dementia-subtype and dementia-severity (9 measures)

Reviewer: agent:opus, 2026-12-09. Sources: PubMed abstracts for all 9 PMIDs; PMC full text for Thomas 2017, Anand 2024, Park 2024 (author manuscript), Taylor 2009, Merritt 2025. Park 2023's PMC record holds the abstract only. Hartmaier 1995, Saliba 2012 and Morris 1994 are abstract-only.

## Per measure

| Measure | Result | Fixes |
|---|---|---|
| dementia-severity-assessment-morris-1994 (CPS) | confirmed | Hartmaier 1995 and Saliba 2012 are both US studies (8 North Carolina nursing homes; national MDS 3.0 evaluation in 71 nursing homes across 8 states). All metric values match the abstracts word for word, including Hartmaier's asymmetric specificity CI (.87-.96) as printed. Only the population descriptions were clarified. |
| dementia-severity-assessment-oasis-m1700 | corrected | The name and description said M1700 was "superseded by BIMS" in OASIS-E. That is wrong: OASIS-E kept M1700 unchanged and added the BIMS items (C0100-C0500) next to it. Has no validations. |
| dementia-severity-assessment-saliba-2012 (BIMS) | confirmed | All 7 metrics confirmed from the abstract. Population text clarified. |
| dementia-severity-assessment-thomas-2017 (CFS) | confirmed | Level proxy/construct is correct: the CFS was compared with the MDS 2.0 CPS (another MDS-derived scale) and with MDS function items, not with a clinical reference. r=0.72 and r=0.457 confirmed word for word. Sample years narrowed to 2010 for the MDS 2.0 to 3.0 cohort. The ADL-correlation label was clarified. |
| dementia-severity-claims-anand-2024 | corrected | Added `medicare-part-d` (Part D enrollment is required and the medication predictors come from it). Outcome and cohort definition clarified. AUROC 0.80, sensitivity 0.77 and specificity 0.70 confirmed. The paper itself is inconsistent: Methods says 278 candidate predictors, Results says 266. |
| dementia-severity-claims-park-2023 (CFI) | corrected | See the lead's concern below. Park 2024 sensitivity quote fixed to keep the "≥" sign. Metric locations now point to Table 2. Notes corrected: the 0.150 cut point gives sensitivity of exactly 0.85, not "above 0.85". Claims-only subgroup added to notes. NHATS Round 5 year set to 2015. Limitations rewritten. |
| dementia-subtype-claims-nonad-codes-merritt-2025 | corrected | FTD ICD-10 code corrected to G31.0 (Merritt Table 1). G31.09 is CCW's "other FTD" code. `developed_by` set to null because Merritt only compares existing code sets. |
| dementia-subtype-claims-taylor-2009 (AD 331.0) | corrected | Lookback corrected to claims 1993-2005 (was 1993-2003). All 5 metrics confirmed in the Results text and Table 1b. Kappa subgroup set to null because the paper does not say whether kappa was weighted. |
| dementia-subtype-ehr-merritt-2025 (MVP-AD) | corrected | Table 3A values for MVP-AD confirmed (sensitivity 0.70, specificity 0.88, PPV 0.90, NPV 0.67, with CIs). Removed the CCW-AD comparator row from metrics because it is a different algorithm; it is kept in notes. Batch 1 sampling corrected: it was drawn at random from MAP AD-probability bins, not "required CCW status"; Batch 2 required exactly one AD, MCI or dementia code. Added the rule of 2 or more codes on different dates for cases aged 65+. |

## Lead's specific concerns
- **Park 2023/2024 CFI as dementia severity:** keep. Both papers set out to test the CFI as a dementia-severity measure among people who already have dementia. Park 2023's title is "Claims-Based Frailty Index as a Measure of Dementia Severity…". Park 2024's objective is to validate the CFI "as a dementia severity measure". Both test it against FAST stage 5-7, operationalized from survey items. Level stays proxy (survey algorithm, not clinician staging). The limitations now say plainly that it is a frailty index used as a proxy.
- **Thomas 2017:** proxy/construct is correct. The authors themselves call for future testing against MMSE, MoCA or SLUMS.
- **Hartmaier 1995 / Saliba 2012:** both are US studies, and the values are confirmed against the PubMed abstracts.
- **Park 2024 n of 101 vs 114:** this cannot be settled from the source. The abstract says 101 (14.8%) and the Results text says 114 (14.9%). Table 1 gives only the weighted 14.9%, with no count. The error is in the paper itself, which the record notes.
- **Merritt 2025:** citation confirmed: J Alzheimers Dis 2025;103(1):180-193, doi 10.1177/13872877241299130, PMID 39692476, PMC12937003. Table 3A confirmed.

## Citation corrections (citations.json not edited)
- `taylor-2009`: add field `pmcid` = "PMC3697480" (currently missing).
- `merritt-2025`: authors: the byline lists "MVP Cognitive Decline and Dementia During Aging Working Group, VA Million Veteran Program" before Logue MW. This is optional to add.
- `park-2023`: `open_access` is listed as true, but PMC provides the abstract only (the article is not open access in PMC). Consider setting it to false.
- `park-2024`: the PMC version is an author manuscript (open manuscript). The abstract's female % (58.5%) differs from Table 1 (58.8%). This is for information only.
- All others (morris-1994, hartmaier-1995, saliba-2012, thomas-2017, anand-2024, kim-2018) match PubMed.

## Needs human attention
- Park 2024 count of moderate-to-severe cases (101 vs 114). Check the published JAMDA version.
- Park 2023, Hartmaier 1995, Saliba 2012 and Morris 1994 were confirmed from abstracts only.
- OASIS M1700 response levels were not extracted. Check the CMS OASIS-E guidance manual.
