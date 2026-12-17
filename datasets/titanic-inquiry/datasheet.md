---
pretty_name: 'Titanic Survival (1912 British Inquiry)'
task_categories:
    - tabular-classification
task_ids:
    - binary-classification
license: 'LicenseRef-Public-Domain'
size_categories:
    - '1K<n<10K'
source_datasets:
    - 'British Wreck Commissioner’s Inquiry'
tags:
    - social-science
    - beginner
---

# Titanic Survival (1912 British Inquiry)

**Records:** 2,201 | **Features:** 4 | **File Size:** ~39 KB | **License:** [Public domain (historical facts)](https://www.nationalarchives.gov.uk/terms-and-conditions/copyright/copyright-and-related-rights/)

## Overview

The **Titanic Survival** dataset rebuilds the counts of people aboard the Titanic, and of those saved, that were published in the [1912 British inquiry report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepSaved.php). Each of its 2,201 rows stands for one person, described only by travel class, sex and age group. The goal is to predict whether that person **survived** the sinking.

Because it is small and has only three predictors, this is a good first dataset for learning how a classifier works. It also shows two important limits: patterns in historical data describe one specific event, and a table built from published totals is not the same as a set of individual records.

**What the model predicts (`survived`):**

- **`0` (Did not survive):** 1,490 people (67.70%)
- **`1` (Survived):** 711 people (32.30%)

---

## Where the Data Came From

The counts come from the **British Wreck Commissioner’s Inquiry** into the 1912 sinking, as transcribed in the [R `Titanic` table](https://search.r-project.org/R/refmans/datasets/html/Titanic.html). The inquiry published how many people were aboard and how many were saved, broken down by class, sex and age group.

**Who is included—and who is left out:**

The data covers everyone aboard the Titanic in 1912, grouped into 1st class (325 people), 2nd class (285), 3rd class (706) and crew (885). However, no individual people can be recovered: the published table contains no names, fares, family details or exact ages. Every row is a copy of a published group total, not a record of a real individual.

---

## Features at a Glance

The table below lists all 4 columns in the dataset. `sex` is marked **Sensitive** because it is a protected demographic attribute.

| Feature                       | Type        | Role      | Selected by Default | Description & Notes                                |
| ----------------------------- | ----------- | --------- | ------------------- | -------------------------------------------------- |
| **Class** (`passenger_class`) | Categorical | Feature   | Yes                 | Passenger class (1st, 2nd or 3rd) or crew.         |
| **Sex** (`sex`)               | Categorical | Sensitive | Yes                 | Sex as recorded in the published table.            |
| **Age group** (`age_group`)   | Categorical | Feature   | Yes                 | Child or adult. Exact ages are not available.      |
| **Survived** (`survived`)     | Categorical | Target    | —                   | Outcome to predict: `1` = survived, `0` = did not. |

---

## Data Quirks & Common Traps

1. **Repeated rows are not independent people:** The build expands 32 published count cells into 2,201 rows, so many rows are identical. With only three predictors there are at most 16 different combinations of class, sex and age group. A high score on a test set therefore says little about how a model would handle genuinely new profiles.
2. **Crew is treated as a "class":** `passenger_class` mixes three passenger classes with the ship's crew, so it measures role on board as well as ticket type.
3. **Very coarse features:** Age is only "child" or "adult", and the table has no names, fares or family information. Patterns that other Titanic datasets reveal cannot be explored here.

---

## Bias, Fairness & Ethical Considerations

### Historical disparities baked into the data

Survival varied sharply by class. Of the people in each group, these survived:

- **1st class:** 203 of 325
- **2nd class:** 118 of 285
- **3rd class:** 178 of 706
- **Crew:** 212 of 885

A model trained on this data will reproduce these differences. Class and sex differences here reflect the conditions of one particular disaster and should **not** be generalised to other populations.

### Privacy & real-world limits

- **Privacy:** The reconstructed table contains no direct identifiers.
- **Not for causal claims or real decisions:** Use this as a descriptive teaching and classification example only. Do not use it to infer causal effects or to make operational decisions.

---

## Suggested Experiments

Try these hands-on exercises:

- **Beat the simplest baseline:** A model that predicts "did not survive" for everyone is right 67.70% of the time. Train a model and check how much better than this it actually does.
- **Find what the model relies on:** Train a **Decision Tree** and see which feature it splits on first. Compare its predictions across classes with the survival counts above.
- **Hide the sensitive attribute:** Uncheck `sex`, retrain, and compare accuracy and per-group predictions with the original model.
- **Spot the repeated-row problem:** Count how many distinct profiles appear in your test set, and discuss why identical rows in both training and test data can make results look better than they are.

---

## Data Preparation & Licensing

- **Preparation:** The build expands the 32 published contingency cells of the R `Titanic` table into repeated rows (one per person) and maps survival to `0` or `1`. No individual records are recovered.
- **License & Provenance:** The dated inquiry supplies numerical facts (`LicenseRef-Public-Domain`). [National Archives guidance](https://www.nationalarchives.gov.uk/terms-and-conditions/copyright/copyright-and-related-rights/) explains the expiry of relevant pre-1957 published Crown copyright. This does not relicense later editorial material, the mirror or R software.

_The build pins the transport and reconstructed output._

---

## Sources & Further Reading

### Key Research Papers

- **Dawson, R. J. MacG. (1995).** [Dawson’s teaching dataset and discussion](https://jse.amstat.org/v3n3/datasets.dawson.html). _Journal of Statistics Education_, 3(3). _(Classic teaching treatment of this exact table.)_

### Upstream Repositories & Documentation Standards

- [British inquiry report: numbers saved](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepSaved.php)
- [R `Titanic` documentation (categorical table)](https://search.r-project.org/R/refmans/datasets/html/Titanic.html)
- [National Archives copyright guidance](https://www.nationalarchives.gov.uk/terms-and-conditions/copyright/copyright-and-related-rights/)
