# Review: diagnosis outcomes (undiagnosed-dementia, timely-diagnosis, cognitive-assessment)

Reviewer: agent:opus, 2026-12-09. 10 measures checked. Sources were read through PMC, Europe PMC XML, PubMed abstracts and the GAO product page. The fetch tool summarizes pages, so some details are close paraphrases rather than verbatim text (noted below).

## undiagnosed-dementia

### undiagnosed-dementia-claims-gianattasio-2019: corrected
- `developed_by` was null. It is now `gianattasio-2019b` (Alzheimers Dement TRCI 2019). The measure had no link to its source paper.
- The algorithm is now named: the HRS "Expert Model" with race/ethnicity-specific thresholds. Confirmed: the claims window (3 years before to 1 year after the interview month), ICD-9 primary or secondary codes, the claim files, the exclusion of anyone ever in Medicare Advantage, and the 75-78% sensitivity and 89-93% specificity cited for the algorithm.
- The paper did not validate its underdiagnosis classification. The authors say algorithm-claims discordance is not the same as absolute misdiagnosis rates.

### undiagnosed-dementia-ehr-barnes-2019 (eRADAR): corrected
- **Barnes 2019 reference standard:** ACT research cohort, with biennial CASI screening, in-depth evaluation of people who screen positive, and a multidisciplinary consensus diagnosis. Level `reference` is correct.
  - A diagnosis was "unrecognized" if the EHR had no dementia or memory-complaint code and no dementia medication fill in the 2 years before the ACT visit. The description was corrected to say this.
- **Barnes 2019 c-statistics confirmed:** development 0.78 (0.76-0.81), validation 0.81 (0.78-0.84).
- **Coley 2023:** the outcome is an incident EHR dementia diagnosis (ICD-9/10) within 12 months. This is a proxy, and level `proxy` is correct.
  - Confirmed: AUC 0.84 (0.84-0.85) at KPWA and 0.79 (0.76-0.82) at UCSF; sensitivity at the 90th percentile 54% (53-56%) and 44% (38-51%).
- **Notes added from Table 3 (summarized, not verbatim, so not entered as metrics):**
  - Coley at the 90th percentile: specificity about 90% at both sites; PPV 4.8% (KPWA) and 2.0% (UCSF).
  - Barnes: at the top 5%, sensitivity 22.5%, specificity 96.4%, PPV 15.7%.
- **Also fixed:** lookback (2 years; 3 years for vital signs) and years (ACT 1995-2015; KPWA 2010-2020; UCSF 2014-2019).
- **Small discrepancy in Barnes:** 16,665 visits in the abstract vs 16,655 in the text. Both are noted.

### undiagnosed-dementia-survey-amjad-2018: corrected
- Confirmed: 24 ICD-9 codes from the CCW "Alzheimer's disease and related disorders or senile dementia" indicator, a 3-year reference period, and n=229 of 585.
- Claim types corrected to: inpatient, SNF, home health, Part B institutional, Part B non-institutional.
- The lookback text said "prior to 2011", which the paper does not support. Removed.
- Prevalence (39.5% undiagnosed, 19.2% unaware) is kept in limitations only. It is not stored as a metric, and the measure has no validations.

## timely-diagnosis

### timely-diagnosis-survey-lin-2021: corrected (validation removed)
- The ADAMS sensitivity 78.0% (237/304) and specificity 86.9% (469/540) were confirmed in the Methods. But they validate the recreated Hurd algorithm used to date onset, not the missed/delayed classification or the delay in months.
- The validation entry was removed. The figures are now in limitations, with the race-specific values: specificity 76.7% for Black, 75.4% for Hispanic and 91.0% for white participants.
- The measure now correctly shows no validation.
- Not re-confirmed word for word: the detail that the model's prediction refers to "the year after the interview".

### timely-diagnosis-survey-davis-2022: corrected
- Confirmed: Hurd onset method, ADRD codes in any position, follow-up to 36 months, n=3435, and 1033 (30.1%) diagnosed within 3 years.
- The target population now says onset was identified 1998-2013, within the 1995-2016 HRS data.

### timely-diagnosis-claims-grodstein-2024: confirmed
- Confirmed: Bynum algorithm, NINCDS/ADRDA cohort diagnoses, n=88, and the 55% / 27% / 18% timing split.
- The paper reports no sensitivity or specificity of its own.

## cognitive-assessment

### cognitive-assessment-survey-jacobson-2020: corrected
- The placeholder data source `custom-online-panel-survey` was replaced with a new data source, `uas` (Understanding America Study, USC CESR). New file: `data/data-sources/uas.json`.
- **Jacobson 2020:**
  - UAS internet panel, fielded April 18 to May 6, 2019.
  - 1142 completed (80% response rate); analytic n=966; ages 65+.
  - Weighted to be nationally representative, but with few non-White and low-education respondents.
  - AWV: 47% FFS, 67% MA. Cognitive assessment at an AWV: 23% FFS, 30% MA.
- **Liu 2025:**
  - UAS, a probability-based panel described as nationally representative; fielded December 19, 2023 to February 28, 2024.
  - 2490 participated; analytic n=1871.
  - Ever had an AWV: 80.3%. Among them, formal test 31.0% and asked about memory 35.2%.
- Neither paper validated self-report against individual records.

### cognitive-assessment-ehr-wang-2025: corrected
- **Confirmed:**
  - US study: Mass General Brigham EHR linked to Medicare MDS and OASIS, 2010-2019.
  - 7419 patients and 44,008 notes; 300 excerpts with chart-review reference (119 MoCA, 21 MMSE).
  - Accuracy: MoCA 97% (92-99%), MMSE 100% (84-100%). No precision, recall or F1 reported.
- **Corrected:** in the construct-validity notes, the OASIS differences are for severe vs intact cognition.

### cognitive-assessment-claims-gao-2023: confirmed
- GAO page (published Dec 11, 2023) confirms that use tripled from 2018 to 2022.
- It also confirms the upper bound for 2021 of about 2.4% of traditional Medicare beneficiaries with an ADRD diagnosis. The limitation text now states this denominator.

### cognitive-assessment-claims-fowler-2018: partially_confirmed
- Abstract only (no open-access full text).
- Confirmed: 5% FFS sample, 12-month post-index claims outcomes, AWV vs control design.
- Not verified: the 12-month pre-index window and the exact AWV codes used.

## Citation corrections (citations.json not edited)
- `barnes-2019`: print issue is J Am Geriatr Soc **2020**;68(1):103-111 (online October 2019). Keep the id and consider adding a note that the print year is 2020.
- `davis-2022`: authors should be "Davis MA, Lee KA, Harris M, Ha J, Langa KM, Bynum JPW, Hoffman GJ." (currently ends "et al."). Journal "J Am Geriatr Soc 70(11):3250-3259" is correct.
- `lin-2021`: journal should be "Med Care 59(8):679-686" (volume and pages missing).
- `gianattasio-2019b`: journal should be "Alzheimers Dement (N Y) 5:891-898" (volume and pages missing).
- `jacobson-2020`, `liu-2025`, `wang-2025`, `coley-2023`, `amjad-2018`, `grodstein-2024`, `fowler-2018`, `gao-2023`: no errors found.

## Needs human attention
- `data/data-sources/custom-online-panel-survey.json` is no longer used by any measure. Delete it or mark it retired, and check the new `uas.json` record (access set to "registration").
- `cognitive-assessment-ehr-wang-2025` lists settings as `community` only. The cohort is defined by nursing home (MDS) and home health (OASIS) assessments, so consider adding `nursing_home` and/or `post_acute`.
- Wang 2025: the Methods (3 teams x 150 excerpts, 50 overlapping) does not clearly match the 300 excerpts reported.
- Lin 2021: decide whether the atlas should show algorithm-only accuracy anywhere. It is now in limitations only.
- Outcome edit: the `undiagnosed-dementia` research_gaps text was updated so it no longer says no measure was validated, because eRADAR was validated against ACT consensus diagnosis.
