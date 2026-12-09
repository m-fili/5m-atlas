# Review: mci, subjective-cognitive-decline, cognitive-trajectory

Reviewer: agent:opus, 2026-12-09. There are 11 measures. All are US studies, so none were removed. Sources were read from PMC/NCBI full-text XML where it was available. For Crimmins 2011, Ferraro 2023, Chapman 2023, Manly 2022 and Plassman 2008, the publisher blocks XML, so I read the PMC page through a page reader. For those, I matched the key sentences verbatim with targeted requests.

## MCI

| Measure | Result | Fixes |
|---|---|---|
| mci-assessment-plassman-2008 | corrected | Level changed from reference to **none**. The paper defines the ADAMS consensus diagnosis, which is the reference standard, and reports only prevalence and progression. Confirmed the consensus expert panel, n=856, age 71+, and initial assessments July 2001 to Dec 2003. Approach changed to performance_test + combination. |
| mci-claims-kim-2026 | corrected | Code list corrected to Kim Table 2: ICD-10-CM F06.70, F06.71, G31.84. Kim does not list ICD-9 331.83, so ICD-9-CM was dropped from code_systems. Kim and Lee 2019 quotes confirmed. There is no validation. |
| mci-ehr-wei-2025 | corrected | Abstract values confirmed, but they come from the **best of 5 train/test configurations** (trained MGH+BIDMC, tested on MGH; Table 3). Added CIs and relabeled the subgroup. Added pooled-test metrics from Table 4: sens 0.88, spec 0.94, PPV 0.92, AUROC 0.97. Added the BIDMC-test AUROC of 0.92. The paper uses MCI code ICD-10 F06.7 and ICD-9 331.83. Age 50+. One neurologist did the chart review. |
| mci-survey-crimmins-2011 | corrected | Values confirmed. All Table 2/4 figures are **weighted row percentages**, so the CIND-row value is the category-specific sensitivity of the LW CIND band. The label "sensitivity" is correct, and the quote for 27.58% is verbatim. Replaced two quotes with verbatim Results sentences (24.56% and 51.84%). The 87.17% "normal correctly classified as normal" value was mislabeled as sensitivity; it is now `other`. Proxy scale corrected to: memory 0-4 + IADL 0-5 + interviewer rating 0-2; dementia 6-11. |
| mci-survey-manly-2022 | corrected | Added the algorithm rules and fielding dates (June 2016 to Oct 2017). Full text confirms there is no validation against clinician adjudication or ADAMS. Jones 2024 CFI and RMSEA confirmed. |

## Subjective cognitive decline

| Measure | Result | Fixes |
|---|---|---|
| scd-survey-chapman-2023 | corrected | HRs and CIs confirmed verbatim. The full text shows dementia was diagnosed at a **consensus case conference**, so the level changed from proxy to **reference** (predictive validity against a clinical outcome). HRs are stored as `other`, with the label "per 1-point SCD score". Added enrollment cohorts 1992/1999/2009. |
| scd-survey-ferraro-2023 | corrected | Time ratios 0.96 and 0.95 confirmed verbatim, and Table 3 (0.96 / 1.19 / 1.01, none significant) confirmed. The outcome is a **35-point** HRS cognition score with impairment at 10 or below, **not** the 27-point Langa-Weir cutpoints, so the reference-standard name was corrected. Level proxy is correct; stored as `other`. Item wording and proxy exclusion confirmed. No CIs are reported. |
| scd-survey-taylor-2018 | corrected | Screener wording, the six-question module and 11.2% confirmed (PMC6047468). The claim "California 2008, four rounds of testing" is not in Taylor and was removed; Taylor only says the module "was cognitively tested". The under-reporting statement was reworded to match the source. Snead 2022 LCA confirmed. |

## Cognitive trajectory

| Measure | Result | Fixes |
|---|---|---|
| cognitive-trajectory-survey-crimmins-2011 | partially_confirmed | Table 5 confirmed: Model 2 (LW grouping), self-respondents, N=620, **weighted 69.2%**, unweighted 55.5%. Validation n corrected from 819 to 620. Component list confirmed from Crimmins: immediate and delayed 10-word recall, serial 7s, backward counting, 27 points. Crimmins calls it an "adapted" TICS. "Counting from 20" could not be confirmed because the HRS documentation PDFs returned 403, so it was removed. Hale 2020 and Kobayashi 2021 abstracts confirmed. Lee 2021 and the Chan 2015 quote were not re-checked. |
| cognitive-trajectory-survey-jones-2024 | confirmed | n=3,347, five-domain model, SRMR/RMSEA 0.05 and CFI 0.94 confirmed. The CFI is below the authors' own 0.95 threshold, now noted. Added fielding dates and interview lengths (Langa 2020). |
| cognitive-trajectory-survey-kasper-2013 | corrected | Hu 2026 weighted kappa 0.81 confirmed (Table 7). It is the ViT model against the average of two expert coders, and it was computed on **219 benchmark images** (n set). The two experts agreed with each other at 0.81; manual NHATS coders reached 0.76. NHATS components confirmed from Hunt 2015, J Am Geriatr Soc (PMID 26200445), which cites Kasper 2013: memory (immediate and delayed 10-word recall), orientation (date, month, year, day of week, President and Vice President), executive function (clock drawing). The Technical Paper #5 PDF returned 404. |

## Citation corrections (citations.json not edited)

- **jones-2024**: doi = `10.1017/S135561772300019X`; journal = `J Int Neuropsychol Soc 30(1):47-55` (Jan 2024; epub 14 Jul 2023).
- **hale-2020**: authors = `Hale JM, Schneider DC, Gampe J, Mehta NK, Myrskylä M.`
- **crimmins-2011**: pmcid = `PMC3165454`; open_access = true (the full text is free on PMC).
- **manly-2022**: journal = `JAMA Neurol 79(12):1242-1249`.
- **langa-2020**: journal lacks volume and pages; not checked.
- **kasper-2013**: the URL points to the NHATS archive page; the PDF link (nhats.org/scripts/documents/NHATS_Dementia_Technical_Paper_5_Jul2013.pdf) now returns 404.
- Suggested new citation if wanted: **hunt-2015**, Hunt LJ, Covinsky KE, Yaffe K, et al., "Pain in Community-Dwelling Older Adults with Dementia: Results from the National Health and Aging Trends Study", J Am Geriatr Soc, doi 10.1111/jgs.13536, PMID 26200445, PMCID PMC4778418. It is the source that confirms the NHATS test components.
- All other citations checked: authors, year, title, journal, DOI and PMID match. These are chapman-2023, ferraro-2023, hu-2026, kim-2026, wei-2025, plassman-2008, kobayashi-2021, snead-2022, taylor-2018 and lee-2019.

## Data sources (edited)

- **whicap**: source_type changed from registry to survey. It is a research cohort with in-person assessment, not a registry. Added steward detail, population detail (65+, assessments every 18-24 months, consensus diagnosis) and years ("1992-present; cohorts 1992, 1999, 2009"). The URL is still null because no official site was confirmed. Data are requested through the Columbia ADRC "WHICAP Resource Request Form". Access is left as "institutional"; a human could decide on restricted_dua.
- **hrs-hcap**: population gives selected/completed counts (4,425 / 3,496, 79%). Years are 2016-2017, plus a 2020 wave that was funded but whose fielding is not verified.
- **brfss**: population and years now mention the Cognitive Decline module, not just the Caregiver Module. This record is shared with the caregiver outcomes; the caregiver text was kept.

## Needs human attention

1. **Wei 2025 placement.** The reference label is a single combined "MCI or ADRD", most positives are probably dementia, and no MCI-only metric exists. Options are to keep it under mci with the caveat (current state), move it to dementia or undiagnosed-dementia, or relabel it as "cognitive impairment (MCI or dementia)". Two more issues are in the measure notes. The source's study years are inconsistent (abstract Feb 2015 to June 2022; Methods Jan 2012 to Nov 2017). The pooled recall CI [0.89-0.92] excludes its point estimate of 0.88, so I recorded no CI.
2. **Plassman 2008** has the file id `mci-assessment-...`, but source_type is survey. "assessment" is reserved for CMS assessments; consider renaming the id.
3. **Crimmins 2011** table values came from a page reader. The three CIND percentages were matched verbatim in the Results text, and Table 5 (69.2 weighted) matches the reader's report and the extraction. A quick look at the PDF tables would make all metrics "confirmed" rather than relying on the reader.
4. **Unconfirmed metrics: 0.** Every metric is marked confirmed or corrected. Statements in notes that were not re-checked: Lee 2021 (attrition argument) and the Chan 2015 DIF quote in cognitive-trajectory-survey-crimmins-2011; the Chapman non-Latinx White HR (Table 3 not read).
5. The NHATS technical paper and the HRS cognition documentation (Ofstedal 2005) could not be retrieved; NHATS returned 404 and HRS returned 403. Item scoring details, such as the start number for backward counting, are not verified.
