# Delirium prevention and dementia after delirium: review (agent:opus, 2026-12-09)

Sources read:
- PubMed abstracts for all 11 primary PMIDs, plus Hshieh 2018, Boockvar 2020, Kunicki 2023, Hshieh 2026 and Park 2026.
- Full text from PMC (NCBI efetch) for Ruck 2024, Chu 2022, Inouye 2016, Rosner 2026, Adler-Milstein 2025 and Zeng 2026.
- The CMS FY 2025 IPPS final-rule summary (QualityReportingCenter) and the WHA/IHI overview of the Age Friendly measure.
- Not accessible: Thombley 2024 (Wiley returned 403 and it is not in PMC), Fong 2009 (PMC has front matter only), Inouye 1999 and Sinvani 2017 (not open access).

All 8 studies are from the US, so none were removed.

## Per measure

| Measure | Result | Fixes |
|---|---|---|
| delirium-prevention-ehr-sinvani-2017 | confirmed | The abstract matches: patients aged 75+, a 4-QI checklist, EHR extraction, and 27.9% vs 21.7% compliance. I added the design (post-test only, nonequivalent control). There is no validation. |
| delirium-prevention-ehr-thombley-2024 | corrected | **Rosner 2026 level changed from `proxy` to `none`, with type `predictive` only.** The evidence is an association between the all-4Ms composite and length of stay, with no reference standard, so it is not validation of a mentation measure. The LOS values 1.0 (0.8-1.1), 1.5 (1.3-1.7) and 1.9 (1.6-2.2) and n=34,923 were confirmed in the full text (check=confirmed). Label set to "threshold met vs not met". Shift, 8-h and ICU/peri-op/ED-boarding rules are now attributed to Rosner 2026. The IHI 12-h minimum was confirmed in Rosner's appendix. |
| delirium-prevention-registry-cms-2025 | corrected | Checked against the CMS final-rule summary: the measure was adopted for CY 2025 / FY 2027 and covers patients 65+ in the hospital, OR or ED. Scoring is one point per domain (0-5). Added the Domain 3(D) goal of a 6-hour ED transfer and the attestation timing (spring 2026). The validity-concern quote was made verbatim. Noted that Domain 3 mixes mentation with mobility and malnutrition. `registry` kept. |
| delirium-prevention-registry-inouye-1999 | corrected | **source_type decision: `registry`.** HELP adherence data are logs kept by the program outside the clinical record, i.e. treatment/quality program records. Sites that chart HELP in the EHR would fit `ehr`. Approach changed from `performance_test` to `self_report`. The 87% adherence (abstract), the Hshieh 2018 quote and the Boockvar 2020 null result were confirmed. The 1999 paper is the Yale Delirium Prevention Trial (the program was named HELP later), and the name now says so. The adherence formula is unconfirmed (full text not accessible). |
| dementia-after-delirium-claims-ruck-2024 | corrected | **Attribution fixed.** The 4.7% (chart) vs 0.8% (claims) figures come from Haugen 2018 (J Am Soc Nephrol 29(6):1752-1759, PMID 29685884), which Ruck cites as ref 3. They are not from Ruck or Chu. Ruck's own claims rate is 0.9%. Added the full delirium code list; it includes the dementia codes F01.51 and F03.90. Added a note that the abstract gives 35,800 and the results analyze 30,620. |
| dementia-after-delirium-ehr-chu-2022 | corrected | Added that the dementia analysis covers only the 497 Medicare-linked recipients, with 12 dementia cases. Removed claim types, because the paper does not specify them. Added the authors' caveats about hypoactive misclassification and claims under-diagnosis. `ehr` kept (chart delirium plus claims dementia). |
| dementia-after-delirium-registry-fong-2009 | confirmed | The abstracts confirm n=408/72 and n=263 with 56% delirium, 1991-2006, a median of 3.2 years and the IMC outcome. Minor wording fixes. `registry` kept, because the MADRC patient registry is a registry of Alzheimer clinic patients. |
| dementia-after-delirium-registry-inouye-2016 | corrected | **source_type changed from `registry` to `survey`** (prospective research cohort). **The IQCODE validation level changed from `proxy` to `none`, type `construct`.** The 0.10 (0.04-0.17) value and quote were confirmed verbatim. It is the effect of delirium on IQCODE change, used by the authors as corroboration of the GCP decline. No GCP-IQCODE agreement or correlation is reported, so it is weak convergent evidence, not a validation. Population fixed: the nonsurgical group (n=119) was used only for retest correction. Enrollment dates were added (June 2010-Aug 2013). Kunicki, Hshieh and Park figures were confirmed from their abstracts. |

## Data sources (edited directly)

- **cms-hospital-iqr:** access set to `public` (attestation results posted on Care Compare). Years: CY 2025 onward. Population now gives the ages and settings covered.
- **usrds:** years set to 1988-present. Steward is NIDDK with a contract coordinating center. URL changed to usrds.org. `registry` and `restricted_dua` kept.
- **sages:** source_type changed from `registry` to `survey`. Years: enrolled 2010-2013, follow-up to 72 months. Added NIA P01AG031720. URL left null (no official public page verified).
- **madrc-registry:** `registry` kept. Added the URL (madrc.mgh.harvard.edu). Years now separate the ADRC founding date (1984) from the analyzed window (1991-2006).

## Outcome files

- **delirium-prevention:** research_gaps now mentions HELP logs and the CMS attestation, and notes that the composite evidence concerns length of stay and readmission, not delirium.
- **dementia-after-delirium:** research_gaps now attributes the 0.8-0.9% vs 4.7-4.8% contrast correctly (Haugen 2018, Ruck 2024, Chu 2022) and notes that incident dementia is rare in SAGES.

## Citation corrections (citations.json not edited)

- **thombley-2024:** Europe PMC reports it is not in PMC and not open access in their index. The Wiley article does carry an Authors/Wiley open-access copyright line, so `open_access: true` is probably right, but the full text could not be fetched. `pmcid` stays null.
- **Add haugen-2018:** Haugen CE, Mountford A, Warsame F, et al. "Incidence, risk factors, and sequelae of post-kidney transplant delirium." J Am Soc Nephrol 2018;29(6):1752-1759. doi 10.1681/ASN.2018010064, PMID 29685884, PMC6054339. It is cited in the Ruck notes and in the outcome research_gaps.
- **Add hshieh-2018:** Hshieh TT, Yang T, Gartaganis SL, Yue J, Inouye SK. "Hospital Elder Life Program: Systematic Review and Meta-analysis of Effectiveness." Am J Geriatr Psychiatry 2018;26(10):1015-1033. doi 10.1016/j.jagp.2018.06.007, PMID 30076080, PMC6362826. It is cited in the HELP limitations.
- **inouye-1999:** the author list could be expanded to the full list: Inouye SK, Bogardus ST Jr, Charpentier PA, Leo-Summers L, Acampora D, Holford TR, Cooney LM Jr.
- All other cited fields checked against PubMed are correct: ruck-2024, chu-2022, rosner-2026, zeng-2026, adler-milstein-2025, fong-2009, gross-2012, inouye-2016, sinvani-2017, kunicki-2023, hshieh-2026 and park-2026. Rosner 2026 is J Am Geriatr Soc 74(11):3286-3295.

## Needs human attention

1. **IDs no longer match source_type.** dementia-after-delirium-registry-inouye-2016 is now `survey`. The file was not renamed, because other files reference it (js/atlas-data.js and _extraction/done).
2. **Level policy for construct and predictive evidence.** Rosner 2026 (LOS) and Inouye 2016 (IQCODE) are now level `none`, with their metrics kept as associations. Confirm that this matches the Kosar 2017 convention you intend.
3. **CMS timing.** The spring 2026 attestation date and Care Compare posting date come from WHA/IHI guidance, not from a CMS page; the QualityNet page could not be fetched. The final rule itself confirms CY 2025 / FY 2027 and one point per domain.
4. **Not confirmed from original full text:**
   - Thombley 2024: the mentation measure definitions.
   - Inouye 1999: the adherence formula.
   - Sinvani 2017: the delirium-evaluation indicator definition.
