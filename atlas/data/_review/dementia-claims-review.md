# Review: dementia claims measures (7 files)

Reviewer: agent:opus, 2026-12-09. Full text was read for every source: PMC efetch / PMC HTML for Taylor 2009, McCarthy 2022, Grodstein 2022, Moura 2021, Jain 2020, Gianattasio 2024/2026, Bhattacharyya 2025 and its 2026 correction, Chen 2026, Wu 2026, Gupta 2026, and Wang 2025 (ARIC). A script checked every quote added or kept against the source text (all matched).

## Key finding that needs human attention
**Bhattacharyya 2025 was corrected.** The correction is Alzheimers Dement 2026;22(1):e71161, doi:10.1002/alz.71161, PMID 41588813, PMCID PMC12835545. It reissued Table 3 after a coding error. It also says the analysis used a **3-year lookback before the visit**, not the ±6-month window the original article reported. The original Table 3 values that the extractor recorded for Moura, Jain and NORC were superseded, and all have been replaced with corrected values. The largest changes:
- **Jain:** sensitivity 0.58 became 0.43.
- **Bynum Standard:** sensitivity 0.80 became 0.57, and specificity 0.88 became 0.95.

All Bhattacharyya metrics have check "confirmed", and their location cites the correction. Consider adding the correction as its own citation (record below).

## Per measure

### dementia-claims-taylor-2009 (CCW): corrected
- All Taylor 2009 and McCarthy-CCW metrics are confirmed verbatim.
- Fixed the definition: Taylor 2009 used all claim files, including hospice and DME. The CCW flag excludes DME and ambulance and does not include hospice. Added ICD-10-CM to code_systems.
- Added the CCW percent agreement of 87.4% (McCarthy Table 3).
- Added two validations:
  - Bhattacharyya corrected Table 3 CCW row: acc 0.89, sens 0.61, spec 0.91, PPV 0.42, NPV 0.96.
  - Gupta 2026 CCW 3-year (NHATS, proxy): sens 70.5, spec 91.5, PPV 42.2, NPV 97.3, Youden 0.62.
- Not added: the Wu 2026 CCW rows. Wu used the 2020 revised CCW-30 algorithm (2-year window, two carrier/HOF claims ≥1 day apart), which is a different definition from this measure. It may be worth a separate measure.

### dementia-claims-mccarthy-2022 (Bynum-Standard): corrected
- All Table 3 values are confirmed.
- Added validations, all verbatim with check "confirmed":
  - **Grodstein 2022** (Rush, reference):
    - 1-year window, n=1,118: sens 64%, spec 93%, PPV 58%, NPV 95%, acc 89%, kappa 0.55.
    - 3-year window, n=1,054: 79/88/50/97/87, kappa 0.54.
  - **Chen 2026, Traditional Medicare arm**, n=1,190: 63/96/66/96/93, kappa 0.64.
  - **Bhattacharyya corrected**: 0.92/0.57/0.95/0.54/0.96. Note that this used a 3-year lookback.
  - **Wu 2026**, FFS, NHATS (proxy), Rounds 7/9/11: sensitivity 29.1/36.4/23.9%, PPV 70.4/62.1/66.0%.
  - **Gupta 2026**, Bynum 1-year (NHATS, proxy): 48.8/97.8/65.6/95.6.
  - **Wang 2025 ARIC**, Bynum used as a comparator for *incident* dementia with a 1-year lookback: 27.7/99.2/68.4/95.9.
- Rewrote limitations to cover the spread across these reference standards.

### dementia-claims-moura-2021: corrected
- The full text was readable, so I added the verbatim sensitivity 68.0%, specificity 93.5%, PPV 77.1% and NPV 90.1% for the refined-count Model 7. These are Monte Carlo means with SD and range, not CIs, so ci is null.
- CV-AUC 0.94 is confirmed.
- Corrected n from 1,002 to 952 (the records actually reviewed).
- Removed the "predictive" validity type.
- Clarified in the definition that the best definition is a logistic model (inpatient and outpatient claim-day counts, plus age and sex, with a 0.5 threshold). Bhattacharyya tested a simplified rule-based version.
- Replaced the Bhattacharyya row with the corrected values: 0.90/0.61/0.93/0.48/0.96.

### dementia-claims-jain-2020: corrected
- The full text was readable, which changed several fields:
  - Reference standard: HRS TICS-based cognitive impairment (self-respondent score ≤8; proxy score ≥6), plus MDS CPS.
  - Level: proxy.
  - Sample: HRS 2002-2014, with 4,291 / 3,431 / 2,489 respondents at ages 75/80/85.
  - us_national set to true.
- Added the verbatim odds ratios of 49.01, 35.49 and 20.81.
- Added mds-3 as a data source, because the 6-month nursing-home item comes from the MDS (the data span MDS 2.0 and 3.0).
- Replaced the Bhattacharyya row with the corrected values: 0.92/0.43/0.97/0.61/0.94.
- Added the Wang 2025 ARIC Jain comparator for incident dementia: 25.5/99.3/68.6/95.7.

### dementia-claims-gianattasio-2024 (NORC): corrected
- The definition is confirmed. Clarified the claim types: all FFS files, MA encounters and Part D. The paper sets no claim-type rules.
- **Gianattasio 2026 is recorded correctly.** Table 1 likely-or-higher overall values of 50/97/91 are confirmed verbatim. The reference is the HRS Expert Model (level proxy), n=7,901.
- Replaced the Bhattacharyya row with the corrected values (0.90/0.61/0.93/0.48/0.96) and updated the broader-definition values in the notes.

### dementia-claims-chen-2026 (MA Bynum-Standard): corrected (minor)
- All values are confirmed. I removed spaces inside three CI quotes so they match the source verbatim.
- Added Wu 2026 Medicare Advantage NHATS rows: sensitivity 30.2/25.0/25.6%, PPV 70.6/62.7/63.7%.

### dementia-claims-wang-2025 (ARIC): corrected
- **Citation error:** the citation id `wang-2025` in citations.json is a different paper (an NLP study in Clin Epidemiol, used by cognitive-assessment-ehr-wang-2025). I repointed this measure to the new id `wang-2025b`; the record is below.
- Added CIs and NPV from Table 5, with n=881.
- Added the code systems (ICD-9/10), the GitHub SAS code URL, and the lookback.
- A 2026 correction exists (Am J Epidemiol 2026;195(8):2325, doi:10.1093/aje/kwag142, PMID 42373206), but it is available only as a PDF and I could not read it. Please check whether it changes Table 5.

## New citation records needed (do not exist in citations.json)
- **wang-2025b**:
  - Authors: Wang T, Pate V, Kim DH, Power MC, Garden G, Palta P, Knopman D, Jonsson-Funk M, Stürmer T, Kucharska-Newton AM.
  - Year/title: 2025. "Developing a novel algorithm to identify incident and prevalent dementia in Medicare claims—the ARIC Study."
  - Journal: Am J Epidemiol 194(12):3537-3548.
  - IDs: doi 10.1093/aje/kwaf166; PMID 40754790; PMCID PMC12459984. open_access false (PMC copy available).
- **grodstein-2022**:
  - Authors: Grodstein F, Chang CH, Capuano AW, Power MC, Marquez DX, Barnes LL, Bennett DA, James BD, Bynum JPW.
  - Year/title: 2022. "Identification of Dementia in Recent Medicare Claims Data, Compared With Rigorous Clinical Assessments."
  - Journal: J Gerontol A Biol Sci Med Sci 77(6):1272-1278.
  - IDs: doi 10.1093/gerona/glab377; PMID 34919685; PMCID PMC9159666.
- **wu-2026**:
  - Authors: Wu Y, Park CM, Chen X, Luo L, Kim EG, Shi SM, Kim DH, McCarthy EP.
  - Year/title: 2026. "Performance of claims-based Alzheimer's disease and related dementias algorithms in Medicare Advantage and fee-for-service populations."
  - Journal: J Gerontol A Biol Sci Med Sci 81(11):glag237.
  - IDs: doi 10.1093/gerona/glag237; PMID 42760257; PMCID PMC13675088 (author manuscript).
- **gupta-2026**:
  - Authors: Gupta R, Charankevich H, Drabo EF, Brown T, Gross AL, Polsky D, Segal JB, Ornstein KA.
  - Year/title: 2026. "Comparison of Claims-Based Algorithms for Dementia Identification: A Cross-Sectional Analysis of the National Health and Aging Trends Study (NHATS)."
  - Journal: J Am Geriatr Soc 74(11):3225-3235.
  - IDs: doi 10.1111/jgs.70650; PMID 42596083; PMCID PMC13548100 (author manuscript).
- **bhattacharyya-2026-correction** (optional):
  - Authors: none listed.
  - Year/title: 2026. "Correction to 'Evaluating linked ICD-10 Medicare claims data as a method of dementia case ascertainment in research settings'."
  - Journal: Alzheimers Dement 22(1):e71161.
  - IDs: doi 10.1002/alz.71161; PMID 41588813; PMCID PMC12835545.

## Corrections or additions to existing citation records
- **bhattacharyya-2025:** add volume/issue 21(5):e70200 and note the 2026 correction above.
- **chen-2026:** add 81(10):glag206 (published online 24 Aug 2026). The other fields are correct.
- **gianattasio-2026:** add 22(5):e71481 (published online 26 May 2026). The other fields are correct.
- **moura-2021:** journal 69(8):2240-2251. PMC has the full text (an author manuscript), so the open-access flag could be true.
- **jain-2020:** published online 8 Oct 2020; Europe PMC lists no pages. Leave as is.
- **taylor-2009, mccarthy-2022, gianattasio-2024:** correct.

## Unconfirmed / for human attention
1. The content of the Wang 2025 erratum (kwag142) was not read.
2. In the Bhattacharyya correction, n=5,309 is carried over: the correction did not restate the sample size.
3. There is a possible new measure for CCW-30 (the 2020 revised CCW dementia algorithm), validated by Wu 2026 in both MA and FFS.
