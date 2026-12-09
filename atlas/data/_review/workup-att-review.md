# Review: diagnostic-workup and att-eligibility (agent:opus, 2026-12-09)

All 11 measures checked against source text. All are US studies; none removed. Only one measure (Jennings 2016) has validation metrics. Both are confirmed verbatim and are now labeled as reliability (percent agreement), not accuracy. No metrics are unconfirmed. "% eligible" figures appear only as context in limitations, never as metrics.

## diagnostic-workup

| Measure | Result | Fixes |
|---|---|---|
| diagnostic-workup-claims-cms-amyloidpet-2014 | corrected | R2915CP confirmed: A9586/A9599 with 78811/78814; CED elements (Z00.6/V70.7, Q0/Q1, condition code 30 on institutional claims); one scan per lifetime enforced by CWF. Added the **NCD 220.6.20 removal effective Oct 13, 2023**, which ended CED and the once-in-a-lifetime limit and handed coverage to MACs (CMS Transmittal 12364, CR 13429, Nov 16, 2023). Added Q9982/Q9983 (flutemetamol/florbetaben), effective July 1, 2016 (Transmittal 3518). Limitations rewritten so claims are not compared across the policy change. Removed `cms-ced-registry` from data_sources (that registry is for anti-amyloid mAbs, not PET). |
| diagnostic-workup-claims-raji-2025 | corrected | Abstract only (PMC12761260). Removed claim_types (outpatient, carrier) and code_systems, which the abstract does not state. Removed the claim that referrals were "inferred from specialist visits". The lookback (12 months before; 1 year after) is stated. Added the 4.1% vs 3.5% referral context. |
| diagnostic-workup-claims-yan-2024 | corrected | Abstract only (PMC11715480). Removed code_systems (ICD-9/10, CPT, HCPCS) and claim_types (inpatient, outpatient, carrier), none of which are stated. The 1-year pre-index window and all percentages are confirmed. Noted Roche authorship. |
| diagnostic-workup-ehr-jennings-2016 | corrected | 10% random re-abstraction, 96% identical eligibility and 91% identical scores confirmed verbatim. Metric name changed from `accuracy` to `other` (inter-abstractor percent agreement, reliability). No kappa reported; size of the re-abstracted subset not stated. Added years 2012-2014. Level kept as proxy/reliability. |

## att-eligibility

| Measure | Result | Fixes |
|---|---|---|
| att-eligibility-ehr-pittock-2023 | corrected | Full text read (PMC10663008). 237; 112 (47.3%); 19 (8%); 17.4% (MCI modified); 104 → 12 (5.1%) aducanumab; 97.5% White, all confirmed. **Definition filled:** lecanemab inclusion = age 50-90, BMI >17 and <35, MMSE 22-30, CDR global 0.5 or 1, CDR memory ≥0.5, Logical Memory II ≥1 SD below age-adjusted mean. Aducanumab = age 50-85, ≥6 years of education, MMSE 24-30, CDR global "≥0.5" as reported. Amyloid = PiB SUVR ≥1.48. Also added MRI exclusions and how conditions were ascertained (REP ICD codes, RN abstraction, prescriptions). |
| att-eligibility-ehr-jones-2025 | corrected | Full text read. 817 → 782 → 769 → 275 → 56 → 27 tau+ → 13/56 (23%) confirmed; amyloid ≥37 CL; tau positivity by visual read. Not a short communication. |
| att-eligibility-ehr-shir-2026 | corrected | Full text read. n = 184, single reviewer, 65.2% retrospective CDR and framework thresholds confirmed. US (Mayo Clinic); evaluations mostly 2000-2023. Per-framework eligibility: 14.7 / 16.8 / 26.6 / 32.1%. The abstract's "70%-85% ineligible" does not match the donanemab AUR figure (about 68% ineligible); now noted. |
| att-eligibility-claims-stettenbauer-2024 | corrected | Full text read. 20% FFS + MDS sample, SNF 2019, G30.0/G31.84, CFS 3-4 excluded, 3-year MRI lookback, 32,133 → 10,085 (31%) and the 1119/1199 inconsistency all confirmed. Removed "upper bound" (not the authors' wording). Part D was descriptive only. Settings changed to post_acute only. |
| att-eligibility-claims-ashford-2026 | corrected | Full text read. HRS-Medicare FFS, ages 67-85, n = 3695, 2-year lookback, 2742 (74.2%) ineligible confirmed. Added the HCUP CCS code source and the HRS Langa-Kabeto-Weir dementia classification (survey). Quoted the ambiguous "last two diagnoses" rule. Text vs Table 1 discrepancy on the most common exclusion is noted. |
| att-eligibility-ehr-trudel-2026 | corrected | Full text read. n = 513/3838, MMSE cutoffs, florbetaben SUVR ≥1.08, 78→69 (lecanemab) and 84→74 (donanemab) confirmed. Replaced "about 15% overall" with 13.5% / 14.4% after exclusions (15% is the paper's summary). |
| att-eligibility-registry-alznet-2025 | corrected | ALZ-NET data-element table (protocol 1/10/2025, eCRF v17) checked. Eligibility checklist items and Medidata RAVE confirmed. Data elements reattributed to the correct forms. CMS lists ALZ-NET as "Alzheimer's National Registry for Treatment and Diagnostics" (NCT06170268, approved 1/29/2024). The CMS registry Data Dictionary was not read. |

## Other edits
- `data-sources/habs-hd.json`: population updated (Hispanic, non-Hispanic White, and African American from Feb 2021; amyloid and tau PET); access set to `restricted_dua` (DAPC review plus DUA); URL changed to the UNT Health study page. A `notes` field was added. No other data-source file has a `notes` field, so remove it if the schema rejects it. The "2017-present" years are not confirmed.
- `outcomes/mentation/att-eligibility.json`: research_gaps updated (the old text said all estimates came from one county).

## Citation corrections (citations.json not edited)
- `jones-2025`: authors are missing **Schwarz CG** (after Vemuri P). journal → "J Prev Alzheimers Dis 12(4):100088".
- `shir-2026`: journal issue date per PubMed is 2026 Sep 8 (epub Aug 5); 107(5):e218347 is correct.
- `pittock-2023`: add pmcid "PMC10663008".
- `trudel-2026`, `stettenbauer-2024`, `ashford-2026`, `jennings-2016`, `yan-2024`, `raji-2025`, `alznet-data-elements-2026`, `cms-pet-ab-2014`: no errors found. (`jennings-2016` is in PMC, so open_access=false is acceptable as an author manuscript.)
- **New citation needed:** `cms-pet-ab-ncd-removal-2023`: Centers for Medicare & Medicaid Services. Transmittal 12364, Change Request 13429: NCD 220.6.20 - Beta Amyloid Positron Emission Tomography in Dementia and Neurodegenerative Disease. CMS Pub 100-03, November 16, 2023. https://www.cms.gov/files/document/r12364ncd.pdf. Optional: Transmittal 3518 (May 6, 2016; Q9982/Q9983), https://www.cms.gov/regulations-and-guidance/guidance/transmittals/downloads/r3518cp.pdf. These are currently referenced only in text in the amyloid PET measure.

## Needs human attention
1. `att-eligibility-ehr-trudel-2026` uses source_type `ehr`, but the data are HABS-HD research assessments. The habs-hd and mcsa data sources are typed `survey`. Consider retyping it (the id/file name contains "ehr").
2. Pittock aducanumab CDR global criterion is reported as "≥0.5". Verify against eAppendix 1.
3. Amyloid PET measure: post-2023 MAC billing requirements (LCDs/articles) were not reviewed. The measure id/name still anchors on 2014.
4. Raji 2025 approach codes (procedure/diagnosis) are inferred from the claims design, not stated.
