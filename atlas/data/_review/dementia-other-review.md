# Review: dementia, non-claims measures (9 files)

Reviewer: agent:opus, 2026-12-09. Scope: dementia-ehr-* (5), dementia-assessment-niznik-2024, dementia-survey-* (3), and outcomes/mentation/dementia.json.
Sources read: PMC full text (NCBI efetch) for Vassilaki, Barnes, Leng, Niznik 2024/2025 and Gianattasio (including the Table 3/4 images). Festa 2026 and Manly 2022 were read via WebFetch of the PMC page, so those are paraphrases, not verbatim. NHATS Technical Paper #5 came from the official nhats.org dementia classification package. Crimmins 2011: abstract only (paywalled).

All 9 measures are US studies. None removed. All 9 are marked **corrected**.

## Per measure

### dementia-ehr-vassilaki-2024 (CCI 2 codes): corrected
- All 6 values and CIs match the full text. RA values are in Table 2. **Non-RA values are in Table 3, not Table 2**, so the location was fixed. The checks are now confirmed/corrected, not "summarizing fetch".
- Added the code list, years (RA incidence 1980-2018 Olmsted, 2010-2014 other counties) and reference-standard detail (nurse abstractors, DSM-IV, PI adjudication).

### dementia-ehr-vassilaki-2024-combined: corrected
- All 6 values match (Table 2 RA, Table 3 non-RA). Location fixed.
- Definition fix: the medication criterion is a single **cholinesterase-inhibitor** fill. Memantine alone counts only when an ADRD code follows it. Code systems now include CPT/HCPCS and ICD-10-PCS imaging codes.

### dementia-ehr-barnes-2020 (eRADAR): corrected; recommend removal from dementia
- The validation c-statistic of 0.81 (0.78-0.84) is confirmed. Added the verbatim test-sample values at the 95th percentile: sensitivity 22%, specificity 96%, PPV 16%.
- Years fixed to 1995-2015 (ICD-9 era). The text gives 16,655 visits; the abstract gives 16,665. Types changed to criterion only.
- Framing: the model compares *unrecognized* dementia with no dementia. Recognized cases are excluded by design, so it is not a dementia case definition. The name and description now say it primarily serves **undiagnosed dementia**.
- **Recommendation:** remove it from the dementia outcome. It duplicates `undiagnosed-dementia-ehr-barnes-2019`, which is the same paper. That file's citation id says 2019 (epub Oct 2019); the print year is 2020. One of `barnes-2019` / `barnes-2020` should be merged into the other.

### dementia-ehr-festa-2026: corrected
- Publication confirmed: J Am Geriatr Soc 2026;74(8):2326-2337, PMID 42410282, PMC13496366. It covers 9 EDs in the Yale New Haven Health System, 2014-2022.
- Reference standard: structured EHR chart review by trained clinician adjudicators, using a protocol from a geriatric psychiatrist. **Type changed other -> chart_review.**
- Of the 500 patients, 37 were deferred for insufficient documentation, so **n changed 500 -> 463**. The AUROC of 0.87 is **10-fold cross-validated**. No sensitivity, specificity or PPV is reported.
- Lookback: about 3 years (Bynum standard), extended for some patients.

### dementia-ehr-leng-2025: corrected
- Confirmed: NPJ Digit Med 2025;8:401. Kappa 0.95 and Spearman 0.93 are confirmed.
- Reference standard: expert physician chart review of EHR records from 2016-2018 (the Moura 2021 cohort; the link to Moura is now confirmed). **Level changed proxy -> reference; type chart_review.**
- **n changed 1002 -> 814** analyzed. Borderline Normal/MCI and MCI/dementia cases were excluded, which likely inflates agreement. This is noted in the file.

### dementia-assessment-niznik-2024 (MDS I4200/I4800): corrected
- Item numbers **I4200 (Alzheimer's) and I4800 (non-Alzheimer's dementia) are stated in the Niznik 2024 Methods**, so they did not come from the extractor's memory.
- Lookback fixed to the 7-day active-diagnosis window.
- All 4 metrics are confirmed: 47.0/91.0 and 38.1/92.0. Both validations stay **proxy**, because the only reference is the MDS Cognitive Function Scale.

### dementia-survey-crimmins-2011 (HRS Langa-Weir): corrected
- The 74%/86% figures in Crimmins 2011 belong to Crimmins' regression models, so they are correctly not recorded for LKW.
- Added LKW-specific metrics from Gianattasio 2019, read from the PMC table images:
  - Table 3, unweighted training (ADAMS Wave A): sensitivity 75 (70-80), specificity 83 (80-87), accuracy 81 (78-83).
  - Table 3, validation (Waves B-D): sensitivity 41 (30-52), specificity 89 (86-92).
  - Table 4, weighted training: sensitivity 57 (47-67), specificity 97 (95-97).
- **Needs human check:** an erratum exists (Epidemiology 2019;30(6):e40-e44, PMC12626615, PDF only). I could not read it, and it may revise these table values.
- Developer: Gianattasio cites L-K-W as Langa 2001 plus Crimmins 2011, with the cutpoints taken from ADAMS findings. `developed_by` stays crimmins-2011 (source of the cutpoints). I recommend adding a `langa-2001` citation (below).

### dementia-survey-kasper-2013 (NHATS): corrected
- **Primary TP#5 found and read** (July 2013, in the NHATS dementia classification zip on nhats.org). The secondary chyr-2024 validation was replaced with kasper-2013.
- 65.7% and 87.2% are confirmed. The setting is ADAMS **Wave E (2010), n = 121** (35 dementia), against a consensus diagnosis.
- Added the broad definition (probable + possible): sensitivity 85.7%, specificity 61.6%.
- The TP#5 narrative mislabels the specificity columns. Table 6 shows 87.2% = 75/86 against CIND+normal, and the file follows the table.
- **Settings: removed nursing_home.** Nursing home residents are not interviewed or classified.

### dementia-survey-manly-2022 (HRS-HCAP): corrected
- Confirmed that no criterion validation metrics are reported; there are only prevalence comparisons.
- Added the algorithm detail:
  - Normative sample of 1,787.
  - Impairment means T ≤35 in ≥2 domains.
  - Informant thresholds: IQCODE ≥3.4 or Blessed ≥2.
  - Sample: 3,496 completers, 2016-2017.

## Citation corrections (citations.json not edited)
- `crimmins-2011`: pmcid = PMC3165454; open_access = true (PMC). Journal is J Gerontol B Psychol Sci Soc Sci 2011;66B(Suppl 1):i162-i171.
- `kasper-2013`: url = https://nhats.org/sites/default/files/public-documentation/NHATS%20Dementia%20Classification%20with%20Programming%20Statements_09232022_1.zip (contains "Classification of Persons by Dementia Status in NHATS.pdf"); the archive page https://nhats.org/nhats/methods-documentation/archive also works. Journal/publisher = "NHATS Technical Paper #5. Baltimore: Johns Hopkins University School of Public Health"; date July 2013.
- `festa-2026`: add volume/pages 74(8):2326-2337.
- `leng-2025`: add 8(1):401.
- `gianattasio-2019`: add a note on the erratum: Epidemiology 2019;30(6):e40-e44, doi 10.1097/EDE.0000000000001077, PMID 31393317, PMC12626615.
- New citation recommended: `langa-2001`: Langa KM, Chernew ME, Kabeto MU, Herzog AR, et al. National estimates of the quantity and cost of informal caregiving for the elderly with dementia. J Gen Intern Med 2001;16(11):770-778. doi 10.1111/j.1525-1497.2001.10123.x; PMID 11722692; PMC1495283.
- `barnes-2020` vs `barnes-2019` (used by undiagnosed-dementia-ehr-barnes-2019): same paper, JAGS 2020;68(1):103-111. Keep one id.
- `chyr-2024`: no longer cited by kasper-2013. Keep it only if other files use it.

## Outcome file edited
outcomes/mentation/dementia.json:
- `definition` now includes EHR and MDS sources and points prediction tools to undiagnosed dementia.
- `research_gaps` now says what survey validation actually exists, and that MDS items have only a proxy validation.

## Needs human attention
1. The Gianattasio 2019 erratum (e40-e44) is unread and may change the LKW values.
2. Decide on removing dementia-ehr-barnes-2020 (a duplicate of the undiagnosed-dementia eRADAR entry).
3. The Festa 2026 and Manly 2022 full-text details were read through WebFetch paraphrase, not verbatim. Metrics come from the verbatim abstract.
4. The Gianattasio table quotes were transcribed from table images.
5. The Leng 2025 per-class metrics (Supplementary Table 2) were not read.
