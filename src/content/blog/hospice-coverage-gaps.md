---
title: 'One in five hospices has no quality score, and half of them are not told why'
description: 'Medicare publishes a quality score for 5,411 of 6,852 hospices. For the other 1,441 the page is blank. Recent certification explains 587 of them. The rest were open for the entire measurement window.'
pubDate: '2026-07-28'
authors: ['david-zatara']
tags: ['healthcare', 'hospice', 'data-analysis', 'measurement', 'CMS', 'transparency']
category: working-paper
paperNumber: 3
paperSlug: '03-hospice-coverage-gaps'
paperStatus: 'draft'
formalTitle: 'Coverage gaps in the Hospice Care Index'
repoUrl: 'https://github.com/zatara-moe/zatara-research-data/tree/main/03-hospice-coverage-gaps'
datasetName: 'Hospice Provider Data and General Information'
datasetSource: 'Centers for Medicare & Medicaid Services'
datasetRetrieved: '2026-07-28'
featuredStats:
  - num: '1,441'
    label: 'Certified hospices with no published quality score'
  - num: '854'
    label: 'Of those, certified before the window opened, so newness does not explain it'
  - num: '735'
    label: 'Carry a footnote that does not fit a claims-based measure'
toc: true
---

**Draft. Sections 1 through 4 of 7. Findings and conclusions are still in preparation and are not published here.**

Medicare publishes the Hospice Care Index for 5,411 of 6,852 certified hospices. The remaining 1,441 have no score. Recent certification explains 587 of them. The other 854 operated throughout the full measurement window.

## Why a blank score is a finding

A hospice is chosen quickly and under pressure. The decision is often made in a hospital corridor within a day of a terminal prognosis, by a family with no prior knowledge of the field and by a discharge planner working a caseload. Care Compare exists for exactly that moment. It is the only comparison tool most families will ever see.

The Hospice Care Index is the summary number on that page. It condenses ten claims-based indicators into a single score from zero to ten, covering staffing, visit patterns, spending, and live discharge behavior. It is designed to be read in a hurry by someone who will never read the technical manual.

For one in five hospices, that number is absent. The page loads, the provider is listed, and where the score would be there is nothing. A reader has no way to distinguish a hospice that is small and new from one that is small and troubled, and no way to tell which of those situations they are looking at.

The measure matters beyond consumer choice. In June 2026 the Department of Justice charged a hospice owner in the Central District of California in a $27.7 million scheme. The alleged mechanism turned on this family of metrics directly. According to the charges, the defendant enrolled patients who were not terminally ill, understood that the percentage of patients discharged from hospice alive is monitored as a fraud indicator, and paid a funeral home employee between $1,000 and $3,000 per record for the identities of recently deceased Medicare beneficiaries in order to bill for them and reduce his outlier data metrics. Charges are allegations and the defendant is presumed innocent.

That case establishes only one thing for present purposes, and this paper claims nothing further from it. Live discharge behavior is treated as an integrity signal by people whose job is detecting fraud. Four of the ten Hospice Care Index indicators are denominated on live discharges. It is therefore worth asking how well the public version of that signal covers the field it is meant to describe.

The answer is that it covers 79.0% of it.

This paper follows the same argument as [Working Paper No. 01](/papers/01-staffing-week-shape/), which examined nursing home staffing and found that a published quarterly average erased a within-week pattern that mattered operationally. The failure here is different in kind. The Hospice Care Index does not average away a signal. It declines to produce one, for a fifth of the field, and the public explanation for that silence is often unusable.

## Data

Two files from the CMS Provider Data Catalog, plus one reference table.

| File | Rows | Use |
|---|---|---|
| Hospice Provider Data | 459,084 | Measure values, denominators, percentiles, footnotes, by provider |
| Hospice General Information | 6,852 | Certification date, ownership type, state, one row per provider |
| Footnote Crosswalk (`y9us-9xdf`) | 32 | Footnote code definitions, shared across all Care Compare settings |

Retrieved July 28, 2026.

The unit of analysis is the CMS Certification Number. Both files carry it, and the join is one to one after the provider file is reduced to the overall index row. Certification numbers were zero-padded to six characters before joining, because the two files differ in leading-zero handling.

All Hospice Care Index measure codes carry the same measurement window, January 1, 2023 through December 31, 2024. This was read from the file rather than assumed, and it is uniform across all thirty-one index measure codes.

6,852 certified hospices appear in both files. No providers were excluded. Territories are retained, including Guam, Puerto Rico, the Northern Mariana Islands and the Virgin Islands.

The provider file is in long format. Each provider contributes roughly sixty-seven rows, one per measure code. The ten index indicators each appear three times, as an observed value, a denominator, and a percentile. The composite score appears once, as measure code `H_012_00_OBSERVED`.

### Known limitations of the source

**Two spellings of the same measure.** The provider file contains both `Burdensome transitions, Type 1 (% live discharges)` and `Burdensome transitions, Type 1(% live discharges)`, differing by one space, and the same for Type 2. Any grouping keyed on the measure name will split these two indicators in half. All work here keys on measure code, which is clean.

**Footnote vocabulary is shared across settings.** The crosswalk covers every Care Compare provider type. Codes 17 through 26 concern hospital star ratings, Veterans Health Administration facilities, Department of Defense hospitals, and Maryland payment waivers. Hospice records draw from this same list. Two of the codes appearing on hospice index scores describe conditions that do not arise for a claims-based measure.

**Certification date is a certification date.** It records Medicare certification, not ownership, not the current operator, and not continuity of management. A provider certified in 2009 and sold in 2023 appears here as a long-tenured provider. Nothing in the public files corrects for this.

**Scores are point-in-time.** This is a single refresh. This paper does not track providers across refreshes and makes no claim about trend.

## Method

The analysis is deliberately simple. Every step below is a filter, a join, or a count, so that a reader who disagrees can name the step.

**Step 1. Identify scored providers.** Select rows where measure code equals `H_012_00_OBSERVED`. Convert the score column to a number, stripping thousands separators. Providers with a numeric value are scored. Providers whose value does not parse are unscored. This yields 5,411 scored and 1,441 unscored, summing to the full population.

**Step 2. Attach provider attributes.** Join the general information file on certification number to attach certification date, ownership type and state.

**Step 3. Test the exposure explanation.** Compare certification date against the window start of January 1, 2023. A provider certified after that date had partial exposure and would be expected to lack sufficient cases. A provider certified before it had the full window available. Cross-tabulate against scored status.

This is the central test. If the coverage gap were an artifact of recent entry, it would sit almost entirely in the certified-after group. It does not. 854 of the 1,441 unscored providers, or 59.3%, were certified before the window opened.

**Step 4. Examine certification cohorts.** Group by certification year and compute the share scored. The 2021 and 2022 cohorts are the informative ones, because both were certified before the window and therefore had complete exposure to it.

**Step 5. Decompose the gap by footnote.** Every unscored provider carries exactly one footnote row on the composite measure code. Count providers by footnote value, then join the crosswalk for definitions. The four footnote conditions sum to 1,441 with no remainder, which confirms the decomposition is complete rather than approximate.

A note on counting. Footnote counts on the ten individual indicators appear three times larger than the provider count, because each indicator contributes an observed, a denominator, and a percentile row. Counts reported here use the composite measure code, which appears once per provider, so no division is required.

**Step 6. Describe composition.** Cross-tabulate scored status by ownership type and by state. Report states with at least fifty certified hospices.

**Step 7. Describe the scored population.** Among providers with a score, report the distribution across the zero to ten scale, and the association between score and provider age at window start.

### What the method does not do

It fits no model, estimates no effect, and tests no hypothesis about cause. Every result will be a count, a share, or a cross-tabulation. Where an association appears, such as index score rising with provider tenure, this paper reports the association and stops.

## What this does and does not support

This is a partial draft. Sections 5 through 7, which contain the findings, the limitations section, and the reproduction materials, are still in preparation.

What the published sections support: the population counts, the measurement window, the structure of the source files, and the method that will be applied to them. The headline counts in section 1 are stated because they follow directly from Step 1 and Step 3, both of which are simple filters against a public file.

What they do not support: any claim about why individual providers are unscored, any causal claim about ownership or geography, and any characterization of the scored population's distribution. Those depend on sections not yet written.

One item requires verification before the full paper is published. The Hospice Care Index is described by CMS as claims-based. Section 5 will argue that a sampling footnote cannot apply to a claims-based measure. That argument depends on the sampling frame in the current Hospice Quality Reporting Program measure specifications, which has not yet been confirmed against the source document.

---

*Data: CMS Hospice Provider Data and Hospice General Information, retrieved July 28, 2026. 6,852 certified hospices. Code and data snapshots: [zatara-research-data/03-hospice-coverage-gaps](https://github.com/zatara-moe/zatara-research-data/tree/main/03-hospice-coverage-gaps).*
