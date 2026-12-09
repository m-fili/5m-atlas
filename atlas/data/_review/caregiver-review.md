# Review: caregiver-burden and caregiver-identification

Reviewer: agent:opus, 2026-12-09. 11 measures checked. Sources were read as full text where possible: PMC XML through NCBI efetch (Kuzmik, Green, Ma, Martin, Wolff, Goodwin), NHATS TP #54 PDF, NSOC IV user guide PDF, the 2015 BRFSS questionnaire PDF and the CMS CTS FAQ PDF. Europe PMC fullTextXML returned 500/503 errors. The Flynn Longmire and Pereira-Osorio bodies are not in the open-access XML, so I read them from the PMC HTML page with WebFetch, asking for verbatim sentences. Their abstracts were checked against PubMed and PMC XML.

## caregiver-burden

| Measure | Result | Fixes |
|---|---|---|
| caregiver-burden-survey-bedard-2001 | confirmed | It has no validations. The abstract confirms the Canadian development sample (n=413, memory clinic). |
| caregiver-burden-survey-cdc-2015 | corrected | Checked the 2015 BRFSS Module 4: 9 questions, past-30-day lookback, hour bands up to 8 / 9-19 / 20-39 / 40+ per week. The description now lists all items. Removed the unverified claim that the module went from 10 to 9 questions. Reworded the Goodwin 2024 claim to match the paper (14 datasets; few caregiving measures were validated). |
| caregiver-burden-survey-freedman-2025 | confirmed | TP #54 confirms r = .69 with the Wolff 2016 measure, alpha 0.85, n=2871, loadings 0.46-0.71 and difficulty items scored 0-5. The paper does not state the correlation type. Added a note that the Wolff measure is built from 3 of the 11 scale items, so the .69 is partly part-whole overlap. Added quote_source and check. |
| caregiver-burden-survey-freedman-2026 | corrected | Item scale clarified: a yes/no item, then difficulty rated 1 (a little) to 5 (very) (user guide). Analyses code no difficulty as 0, so the item runs 0-5 (TP #54 code; Wolff 2016 groups 0 / 1-2 / 3-5). The level variables are cac#diffemlv, cac#diffphlv and cac#diffinlv; the stored cac#diffemo etc. are the yes/no gate items. Removed an unverified claim of a "lowest anchor" change. The Round 11 skip removal is confirmed. Wolff figures confirmed (1739/1171; 34.3/27.2/14.6; 104 imputed). |
| caregiver-burden-survey-nsoc-hours | partially_confirmed | Hour groupings and the strain gradient are confirmed (TP #54 Table 5). The NSOC III time-diary count (2,136) and the Dutch diary study were not verified and are now labeled that way. |
| caregiver-burden-survey-thornton-2003 | corrected | Thornton alpha .90 and test-retest .88 confirmed (abstract; US, UNC Charlotte). Kuzmik: CFI 0.915, RMSEA 0.084 and β = .77 confirmed verbatim in the full text. The Methods say three Pennsylvania hospitals, but the Limitations paragraph says four; both are noted. **Pereira-Osorio PHQ-9 discrepancy resolved:** the paper reports PHQ-9 White r = 0.67 and Black r = 0.54. The "r = 0.4" was the GAD-2 value in Black caregivers. I added the two PHQ-9 correlations and replaced the self-efficacy quotes with the full verbatim abstract sentence. Confirmed 88 White / 65 Black, Ochsner (New Orleans) and January-July 2023. For both concurrent-validity studies I changed reference_standard.type from structured_instrument to other, because the comparators are self-report scales and the level is proxy. |
| caregiver-burden-survey-zarit-1980 | corrected | Flynn Longmire: all 5 quotes matched word for word. The alpha quotes are in Methods > Measures (Burden), not Results, so I fixed the location and added subgroups. The RMSEA CI is 90%. CFI was .903 / .901 / .902. |

## caregiver-identification

| Measure | Result | Fixes |
|---|---|---|
| caregiver-identification-claims-cms-2024 | corrected | The CMS FAQ confirms the codes and dates: 96202, 96203 and 97550-97552 from 1/1/2024; G0539-G0543 from 1/1/2025. It also confirms the caregiver definition and that consent must be documented in the record. Removed the unsupported statement that "from 2025 timed codes must be face to face without the patient present". The FAQ says CTS were added to the telehealth list for 2025. Added that one claim is billed per beneficiary, whatever the number of caregivers. |
| caregiver-identification-ehr-green-2024 | corrected | I changed the metric names from sensitivity to other ("documentation completeness"). These are proportions of 22 interviewed caregivers found in each EHR location; the contact tab does not record role, and there is no specificity. I replaced the extractor-computed 0.045 with the paper's own Table 2 figure, 1 (5%). I also corrected the limitation: caregivers were recruited by mailed letters to the patient's home and self-identified, not "already identified through the chart". Reference type changed to other; years set to 2022. |
| caregiver-identification-ehr-ma-2022 | corrected | The paper calls 59.47% (813/1367) an "unpaid caregiver identification rate", not a PPV. I relabeled the metric as other, with a note that it is a lower-bound PPV analogue: 82.4% had any caregiver, and paid/unpaid status was unknown for 133. The quote now comes from the full text. Added April 2018-October 2020, the VA CDW source and the hospice exclusion. |
| caregiver-identification-nlp-martin-2025 | corrected | Confirmed: US (Kaiser Permanente Colorado), cohort of 789, F1 .85, precision .89, recall .82. **The reference standard is manual annotation of *any person name* (caregiver, patient or provider) in 200 palliative care notes.** So the metrics validate name recognition, not caregiver identification, and the test-set size is not reported. I updated the reference-standard name, the subgroups and the limitations. |

## Citation corrections (citations.json not edited)
- wolff-2016: add `pmcid` = "PMC4802361". `journal` should be "JAMA Intern Med" (move volume/pages out of the journal field).
- freedman-2025: add `"pmcid": null` for schema consistency. The paper itself is dated April 2025 (the URL date is 05/21/2025).
- freedman-2026: add `"pmcid": null`.
- bedard-2001: the first author is "Bédard M" (accent).
- All other cited ids (flynn-longmire-2011, kuzmik-2023, pereira-osorio-2024, thornton-2003, zarit-1980, green-2024, ma-2022, martin-2025, goodwin-2024) match PubMed/PMC.

## brfss data source (data/data-sources/brfss.json): suggested corrections
- `years`: "1984-present; Caregiver Module fielded 2009-present in participating states (revised 2015)". Goodwin 2024 Table 2 gives the Caregiver Module as 2009-ongoing.
- `population`: "Non-institutionalized adults 18 and older in US states, DC and territories, sampled by landline and (since 2011) cell-phone random digit dialing; the Caregiver Module is optional and fielded by participating states."
- `us_national`: true is right for the core survey. Add a note that Caregiver Module estimates cover only the states that field it in a given year.
- `access`: public for public-use files. Confidential or sensitive data need a fee and a research proposal (Goodwin 2024).
- The other fields are fine. Status stays draft.

## Needs human attention
1. Martin 2025: should level stay `reference`? The chart-annotation standard validates person-name NER, not caregiver status. I kept `reference` and flagged it. `proxy` or a validation note may be more honest.
2. Green 2024 and Ma 2022 now carry only "other" completeness or yield metrics. Decide whether these should count as validations (level proxy) at all, or move to notes.
3. Flynn Longmire and Pereira-Osorio body text was confirmed through PMC HTML via WebFetch (verbatim request), not XML. Please spot-check the PDF if strict verbatim provenance is required.
4. Unverified items that remain in the files, each labeled as unverified: the Thornton test-retest n=53, the NSOC III diary count, and the 2026 CTS utilization slide deck.
