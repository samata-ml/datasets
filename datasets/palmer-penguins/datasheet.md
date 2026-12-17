---
pretty_name: 'Palmer Archipelago Penguins'
task_categories:
    - tabular-classification
task_ids:
    - 'multiclass-classification'
    - 'binary-classification'
license: 'cc0-1.0'
size_categories:
    - 'n<1K'
source_datasets:
    - 'allisonhorst/palmerpenguins'
tags:
    - 'biology'
    - 'beginner'
    - 'multiclass'
    - 'mixed-types'
    - 'missing-values'
    - 'simpsons-paradox'
    - 'ecology'
---

# Palmer Archipelago Penguins

**Records:** 344 | **Features:** 8 | **File Size:** ~15 KB | **License:** [CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/)

## Overview

The **Palmer Archipelago Penguins** dataset records body measurements (bill length, bill depth, flipper length and body mass), sex, nesting island and study year for 344 adult penguins of three species living near Palmer Station, Antarctica. The main goal is to predict a penguin's **species**. It was designed as a more realistic replacement for the classic Iris dataset ([Horst et al., 2022](https://journal.r-project.org/articles/RJ-2022-020/)).

Penguins introduces several ideas that Iris does not: **Simpson's paradox** (a trend that reverses when you split data into groups), **missing values**, a **mix of categories and numbers**, measurements on **very different scales**, and a **shortcut feature** (`island`) that can let a model "cheat" instead of learning from body shape.

**What the model predicts (`species`):**

- **`Adelie` (Adélie penguin, _Pygoscelis adeliae_):** 152 penguins (44.19%)
- **`Chinstrap` (Chinstrap penguin, _Pygoscelis antarcticus_):** 68 penguins (19.77%)
- **`Gentoo` (Gentoo penguin, _Pygoscelis papua_):** 124 penguins (36.05%)

**Alternative targets:**

- **`sex`:** Predict whether a penguin is female or male, to explore physical differences between the sexes within each species.
- **`island`:** Predict which island (Biscoe, Dream or Torgersen) a penguin nested on.

---

## Where the Data Came From

Dr **Kristen B. Gorman** and the Palmer Station Antarctica Long Term Ecological Research (LTER) Program collected the data between 2007 and 2009, funded by the US National Science Foundation's Polar Programs, to study how penguins feed and how males and females differ ([Gorman et al., 2014](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0090081)). Researchers measured bills with dial calipers (to 0.1 mm), flippers with a ruler (to 1 mm) and body mass with a spring scale (in grams), and took blood samples to determine each penguin's sex. Allison M. Horst, Alison P. Hill and Kristen B. Gorman released this teaching version in **2020**.

**Who is included—and who is left out:**

Each row is one adult breeding penguin observed at its nest during the 2007–2008, 2008–2009 and 2009–2010 southern summers. Birds were sampled on three islands (Biscoe, Dream and Torgersen) near Palmer Station on the Western Antarctic Peninsula. Importantly, **Adélie penguins were sampled on all three islands, but Gentoo penguins only on Biscoe and Chinstrap penguins only on Dream.** Penguins from other places and other years are not represented.

---

## Features at a Glance

The table below lists all 8 columns in the dataset. There are no human sensitive attributes, identifiers or leaky columns, so every feature is selected by default.

| Feature                                     | Type        | Role    | Selected by Default | Description & Notes                                                                                                                   |
| ------------------------------------------- | ----------- | ------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Penguin Species** (`species`)             | Categorical | Target  | —                   | Outcome to predict: `Adelie`, `Chinstrap` or `Gentoo`.                                                                                |
| **Island** (`island`)                       | Categorical | Feature | Yes                 | Island where the penguin was measured. Gentoo were sampled only on Biscoe and Chinstrap only on Dream.                                |
| **Bill (Culmen) Length** (`bill_length_mm`) | Numeric     | Feature | Yes                 | Length of the ridge along the top of the bill, in mm. **2 missing values (0.58%).**                                                   |
| **Bill (Culmen) Depth** (`bill_depth_mm`)   | Numeric     | Feature | Yes                 | Thickness of the bill from top to bottom, in mm. Shows Simpson's paradox against bill length. **2 missing values (0.58%).**           |
| **Flipper Length** (`flipper_length_mm`)    | Numeric     | Feature | Yes                 | Length of the flipper (wing), measured with a ruler, in mm. **2 missing values (0.58%).**                                             |
| **Body Mass** (`body_mass_g`)               | Numeric     | Feature | Yes                 | Total body mass in grams (2,700–6,300 g), roughly 100 times larger in scale than the bill measurements. **2 missing values (0.58%).** |
| **Sex** (`sex`)                             | Categorical | Feature | Yes                 | `female` or `male`. **11 missing values (3.20%).**                                                                                    |
| **Study Year** (`year`)                     | Categorical | Feature | Yes                 | Breeding season: `2007` = 2007–2008, `2008` = 2008–2009, `2009` = 2009–2010 southern summer.                                          |

---

## Data Quirks & Common Traps

Before training a model, it helps to know four classic pitfalls built into this dataset:

1. **Missing values (`NA`):** There are 19 missing cells across 11 incomplete rows. Two penguins (1 Adélie on Torgersen and 1 Gentoo on Biscoe) are missing all four body measurements **and** `sex`; 9 more are missing only `sex`. How you handle these gaps—filling them in or dropping the rows—can change your results.
2. **Very different scales:** `body_mass_g` is measured in thousands while `bill_depth_mm` is in the teens. Models that measure distance between points, such as k-Nearest Neighbours, will be dominated by body mass unless the features are rescaled ("standardised").
3. **Simpson's paradox:** Across all penguins together, deeper bills go with _shorter_ bill lengths. Within every single species, though, deeper bills go with _longer_ bill lengths. Pooling groups can reverse a real relationship.
4. **Island as a shortcut:** Because Gentoo only appear on Biscoe and Chinstrap only on Dream, a model can score highly by "looking up" the island instead of learning from body shape. This is a form of **sampling confounding**.

---

## Bias, Fairness & Ethical Considerations

### No human subjects

This dataset describes wild animals, so there are **no human sensitive attributes** and no risk of harm to people.

### Biological differences versus social bias

If you switch the target to `sex`, or compare error rates between female and male penguins, you will see strong physical differences: males are consistently heavier and have larger bills within each species. This is a genuine biological signal, which makes it a useful contrast before moving on to human data, where differences between groups are often shaped by society rather than biology.

### Privacy & real-world limits

- **Privacy:** Wildlife observations only, with no human personal data.
- **Limited scope:** The data covers three islands near Palmer Station over three breeding seasons. Penguin body sizes change across other latitudes and with long-term changes in sea ice, so results should not be generalised beyond this sample.

---

## Suggested Experiments

Try these hands-on exercises to see how scaling, shortcuts and missing data affect a model:

- **Test the effect of scaling:** Train **k-Nearest Neighbours** with and without feature scaling and compare the results.
- **Remove the shortcut:** Train a **Decision Tree** with `island` checked, then unchecked. Does the model still do well when it must rely on body measurements alone?
- **Compare missing-data strategies:** For the 11 rows with gaps, compare filling numbers with the mean or median (and `sex` with the most common value) against simply deleting those rows.
- **Look beyond overall accuracy:** Inspect **Macro-F1** and **per-species Precision and Recall** to see whether the smaller Chinstrap group is predicted as well as the others.

---

## Data Preparation & Licensing

- **Preparation:** Mirrored unchanged (15,241 bytes, 344 rows, 8 columns) from the curated `penguins.csv` table in the official [`allisonhorst/palmerpenguins` repository](https://github.com/allisonhorst/palmerpenguins). That table simplifies the raw Environmental Data Initiative (`penguins_raw`) tables by removing blood-isotope (`delta15N`, `delta13C`), clutch-completion and sample-ID columns. Blank cells, `NA` and `NaN` are parsed as missing values; there are no disguised missing values.
- **License & Provenance:** Maintained by [Horst, Hill & Gorman on GitHub](https://allisonhorst.github.io/palmerpenguins/) and archived on Zenodo and EDI under the **[CC0-1.0](https://creativecommons.org/publicdomain/zero/1.0/)** (`cc0-1.0`) public domain dedication. This is fully compatible with open-source redistribution (including Apache 2.0 projects), though LTER community norms encourage academic citation.

_The browser downloads the pinned CSV from its source when this sample is loaded. The published attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Gorman, K. B., Williams, T. D., & Fraser, W. R. (2014).** [Ecological Sexual Dimorphism and Environmental Variability within a Community of Antarctic Penguins (Genus _Pygoscelis_)](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0090081). _PLoS ONE_, 9(3), e90081. [doi:10.1371/journal.pone.0090081](https://doi.org/10.1371/journal.pone.0090081). _(The original field study.)_
- **Horst, A. M., Hill, A. P., & Gorman, K. B. (2022).** [Palmer Archipelago Penguins Data in the palmerpenguins R Package - An Alternative to Anderson's Irises](https://journal.r-project.org/articles/RJ-2022-020/). _The R Journal_, 14(1), 244–254. [doi:10.32614/RJ-2022-020](https://doi.org/10.32614/RJ-2022-020). _(Introduces the teaching dataset.)_

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [palmerpenguins Official Documentation](https://allisonhorst.github.io/palmerpenguins/articles/intro.html), [Canonical Homepage](https://allisonhorst.github.io/palmerpenguins/) and [Upstream Raw Data (`penguins.csv`)](https://raw.githubusercontent.com/allisonhorst/palmerpenguins/main/inst/extdata/penguins.csv)
- [Hugging Face Hub: `SIH/palmer-penguins`](https://huggingface.co/datasets/SIH/palmer-penguins) (Sydney Informatics Hub, 2023)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
