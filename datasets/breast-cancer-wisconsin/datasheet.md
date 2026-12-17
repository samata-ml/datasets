---
pretty_name: 'Breast Cancer Wisconsin (Diagnostic)'
task_categories:
    - tabular-classification
task_ids:
    - 'binary-classification'
license: 'cc-by-4.0'
size_categories:
    - 'n<1K'
source_datasets:
    - 'uci/breast-cancer-wisconsin-diagnostic (id=17)'
tags:
    - 'healthcare'
    - 'beginner'
    - 'binary'
    - 'feature-scaling'
    - 'multicollinearity'
    - 'pca'
    - 'medical-screening'
---

# Breast Cancer Wisconsin (Diagnostic)

**Records:** 569 | **Features:** 32 | **File Size:** ~125 KB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **Breast Cancer Wisconsin (Diagnostic)** dataset (often shortened to WDBC) contains 569 breast lump samples, each taken with a thin needle and examined under a microscope. Every record has a specimen `ID` and 30 measurements describing the size, shape and texture of the cell nuclei in the sample. The goal is to predict whether the lump is **malignant** (`M`, cancerous) or **benign** (`B`, not cancerous). The data is complete, with no missing values.

It is a popular beginner dataset in medical machine learning because it teaches four core skills: **leaving out identifiers**, **rescaling features** that are measured on very different scales, dealing with **many columns that say almost the same thing**, and **choosing a decision threshold** when missing a cancer is far worse than a false alarm.

**What the model predicts (`Diagnosis`):**

- **`B` (Benign):** 357 samples (62.74%)
- **`M` (Malignant):** 212 samples (37.26%)

---

## Where the Data Came From

The dataset was developed at the University of Wisconsin Hospitals, Madison, by surgeon Dr **William H. Wolberg** and computer scientists **W. Nick Street** and **Olvi L. Mangasarian** ([Street et al., 1993](https://doi.org/10.1117/12.148698); [Mangasarian et al., 1995](https://pubsonline.informs.org/doi/10.1287/opre.43.4.570)). Their aim was to support objective, computer-assisted diagnosis from fine-needle aspirates, a minimally invasive biopsy. Fluid drawn from each lump was stained on a glass slide and photographed through a microscope. Software called `Xcyt` then traced the outline of each cell nucleus (using "active contour" or "snake" curve-fitting) and computed ten measurements per nucleus. Malignant cases were confirmed by surgical biopsy; benign cases by clinical and mammogram follow-up.

**Who is included—and who is left out:**

Each row is one biopsy slide from one patient. The 569 cases are consecutive patients seen at a single hospital between 1989 and November 1995. Patient age, race, ethnicity and menopausal status were **not released** in the public data, so it is impossible to check how well a model works for different groups of patients.

---

## Features at a Glance

The table below lists all 32 columns in the dataset. There are no sensitive attributes. `ID` is unchecked by default because it identifies a case rather than describing it.

Each of the ten nucleus measurements appears three times, summarising all the nuclei on a slide: the **mean** (columns ending `1`), the **standard error** or spread (ending `2`), and the **"worst"** value, meaning the average of the three largest (ending `3`).

| Feature                                              | Type        | Role       | Selected by Default | Description & Notes                                                                              |
| ---------------------------------------------------- | ----------- | ---------- | ------------------- | ------------------------------------------------------------------------------------------------ |
| **Specimen ID** (`ID`)                               | Numeric     | Identifier | No                  | Unique case number assigned at the University of Wisconsin Hospitals. Has no biological meaning. |
| **Radius (Mean)** (`radius1`)                        | Numeric     | Feature    | Yes                 | Average distance from the centre of the nucleus to its edge, in µm.                              |
| **Texture (Mean)** (`texture1`)                      | Numeric     | Feature    | Yes                 | Variation in grey-scale brightness inside the nucleus.                                           |
| **Perimeter (Mean)** (`perimeter1`)                  | Numeric     | Feature    | Yes                 | Length of the nucleus outline, in µm.                                                            |
| **Area (Mean)** (`area1`)                            | Numeric     | Feature    | Yes                 | Area of the nucleus, in µm².                                                                     |
| **Smoothness (Mean)** (`smoothness1`)                | Numeric     | Feature    | Yes                 | How much the radius varies around the edge.                                                      |
| **Compactness (Mean)** (`compactness1`)              | Numeric     | Feature    | Yes                 | Shape index: perimeter² ÷ area − 1.0.                                                            |
| **Concavity (Mean)** (`concavity1`)                  | Numeric     | Feature    | Yes                 | How deep the inward dents in the outline are.                                                    |
| **Concave Points (Mean)** (`concave_points1`)        | Numeric     | Feature    | Yes                 | Number of inward dents in the outline.                                                           |
| **Symmetry (Mean)** (`symmetry1`)                    | Numeric     | Feature    | Yes                 | How symmetrical the nucleus is.                                                                  |
| **Fractal Dimension (Mean)** (`fractal_dimension1`)  | Numeric     | Feature    | Yes                 | How complex the outline is ("coastline approximation" − 1).                                      |
| **Radius (SE)** (`radius2`)                          | Numeric     | Feature    | Yes                 | Spread of the radius across nuclei, in µm.                                                       |
| **Texture (SE)** (`texture2`)                        | Numeric     | Feature    | Yes                 | Spread of the texture across nuclei.                                                             |
| **Perimeter (SE)** (`perimeter2`)                    | Numeric     | Feature    | Yes                 | Spread of the perimeter across nuclei, in µm.                                                    |
| **Area (SE)** (`area2`)                              | Numeric     | Feature    | Yes                 | Spread of the area across nuclei, in µm².                                                        |
| **Smoothness (SE)** (`smoothness2`)                  | Numeric     | Feature    | Yes                 | Spread of the smoothness across nuclei.                                                          |
| **Compactness (SE)** (`compactness2`)                | Numeric     | Feature    | Yes                 | Spread of the compactness across nuclei.                                                         |
| **Concavity (SE)** (`concavity2`)                    | Numeric     | Feature    | Yes                 | Spread of the concavity across nuclei.                                                           |
| **Concave Points (SE)** (`concave_points2`)          | Numeric     | Feature    | Yes                 | Spread of the number of concave points across nuclei.                                            |
| **Symmetry (SE)** (`symmetry2`)                      | Numeric     | Feature    | Yes                 | Spread of the symmetry across nuclei.                                                            |
| **Fractal Dimension (SE)** (`fractal_dimension2`)    | Numeric     | Feature    | Yes                 | Spread of the fractal dimension across nuclei. Its values are tiny (around 0.0009).              |
| **Radius (Worst)** (`radius3`)                       | Numeric     | Feature    | Yes                 | Average of the three largest radii on the slide, in µm.                                          |
| **Texture (Worst)** (`texture3`)                     | Numeric     | Feature    | Yes                 | Average of the three largest texture values.                                                     |
| **Perimeter (Worst)** (`perimeter3`)                 | Numeric     | Feature    | Yes                 | Average of the three largest perimeters, in µm.                                                  |
| **Area (Worst)** (`area3`)                           | Numeric     | Feature    | Yes                 | Average of the three largest areas, in µm². Its values are large (up to around 4,254).           |
| **Smoothness (Worst)** (`smoothness3`)               | Numeric     | Feature    | Yes                 | Average of the three largest smoothness values.                                                  |
| **Compactness (Worst)** (`compactness3`)             | Numeric     | Feature    | Yes                 | Average of the three largest compactness values.                                                 |
| **Concavity (Worst)** (`concavity3`)                 | Numeric     | Feature    | Yes                 | Average of the three largest concavity values.                                                   |
| **Concave Points (Worst)** (`concave_points3`)       | Numeric     | Feature    | Yes                 | Average of the three largest concave-point counts.                                               |
| **Symmetry (Worst)** (`symmetry3`)                   | Numeric     | Feature    | Yes                 | Average of the three largest symmetry values.                                                    |
| **Fractal Dimension (Worst)** (`fractal_dimension3`) | Numeric     | Feature    | Yes                 | Average of the three largest fractal dimension values.                                           |
| **Diagnosis** (`Diagnosis`)                          | Categorical | Target     | —                   | Outcome to predict: `B` = Benign, `M` = Malignant.                                               |

---

## Data Quirks & Common Traps

Before training a model, it helps to know four classic pitfalls built into this dataset:

1. **Identifiers are not features (`ID`):** Every row has a different `ID` (569 unique values). If you leave it checked, a Decision Tree can learn arbitrary ranges of hospital case numbers and simply memorise the training data.
2. **Wildly different scales:** `fractal_dimension2` is around `0.0009` while `area3` reaches around `4,254.0`—a difference of about six orders of magnitude. Without rescaling, models that rely on distances or penalties (k-Nearest Neighbours, Support Vector Machines and regularised Logistic Regression) perform much worse.
3. **Many columns say almost the same thing:** `radius`, `perimeter` and `area` are closely linked by geometry, and each appears as mean, standard error and worst value. This heavy overlap (called **multicollinearity**) makes techniques that shrink or combine features, such as L1/L2 penalties and **PCA**, especially instructive.
4. **Zeros are real values:** 13 benign slides have `0` in the `concavity` and `concave_points` columns. These are genuine measurements of perfectly rounded nuclei with no dents, **not** disguised missing values.

---

## Bias, Fairness & Ethical Considerations

### Missing demographics hide unequal performance

Because the data leaves out patient age, race and sex, it illustrates **demographic blindness** (also called documentation debt) in older medical AI datasets ([Alluhaibi, 2026](https://doi.org/10.3390/healthcare14193293); [Haider et al., 2024](https://doi.org/10.1007/s40615-024-02237-0)). A high overall score on patients from one Wisconsin hospital in the 1990s cannot guarantee that a model detects cancer equally well across racially diverse populations or with modern imaging equipment.

### Not all mistakes are equal

Standard models use a 50% probability cut-off, which treats a **missed cancer** (a false negative) as no worse than an **unnecessary follow-up biopsy** (a false positive). In practice the first is far more harmful, so the cut-off is an ethical choice, not just a technical one.

### Privacy & real-world limits

- **Privacy:** Names and Social Security numbers were never included. `ID` is an internal, de-identified specimen number and is excluded by default. After three decades, the risk of re-identifying a patient is negligible.
- **Never for clinical use:** This is an educational benchmark from a single 1990s microscope pipeline (`Xcyt`). It must **never** be used for self-diagnosis or in modern digital pathology.

---

## Suggested Experiments

Try these hands-on exercises to see how scaling, overlapping features and thresholds affect a medical model:

- **See why scaling matters:** Train **k-Nearest Neighbours**, **Support Vector Machines** (linear and RBF) and **Logistic Regression** with and without standardising the features, and compare the results.
- **Tame overlapping features:** Compare **Logistic Regression with an L1 penalty** against **an L2 penalty**, and try compressing the 30 measurements with **PCA**. How few components do you need?
- **Tune the threshold to save lives:** Lower the decision threshold from `0.50` to `0.25` and watch how **Recall (Sensitivity) for `M`**, the **False Negative Rate** and **ROC-AUC** respond. How many extra false alarms does it cost to catch each additional cancer?
- **Audit unequal error costs:** Since group fairness cannot be measured here, use the **confusion matrix** to count missed cancers versus unnecessary biopsies at different thresholds.
- **Test the identifier trap:** Check `ID`, retrain a **Decision Tree** and see whether it starts splitting on case numbers.

---

## Data Preparation & Licensing

- **Preparation:** Mirrored unchanged (125,031 bytes, 569 rows, 32 columns) from the official [UCI Machine Learning Repository CSV (ID 17)](https://archive.ics.uci.edu/static/public/17/data.csv). Upstream, the cell-level measurements on each slide were summarised into the mean, standard error and "worst" values. When blank cells, `NA` and `NaN` are parsed as missing, there are no missing cells and no disguised missing values.
- **License & Provenance:** Static archived UCI release (UCI ID `17`, DOI `10.24432/C5DW2B`), distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`), permitting open-source educational redistribution with attribution (including Apache 2.0 projects).

_The build obtains the pinned publisher source and verifies its digest before preparing and serving this sample. Attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Street, W. N., Wolberg, W. H., & Mangasarian, O. L. (1993).** [Nuclear Feature Extraction for Breast Tumor Diagnosis](https://doi.org/10.1117/12.148698). _Biomedical Image Processing and Biomedical Visualization_, SPIE Vol. 1905, 861–870. _(Describes how the nucleus measurements were made.)_
- **Mangasarian, O. L., Street, W. N., & Wolberg, W. H. (1995).** [Breast Cancer Diagnosis and Prognosis via Linear Programming](https://pubsonline.informs.org/doi/10.1287/opre.43.4.570). _Operations Research_, 43(4), 570–577. [doi:10.1287/opre.43.4.570](https://doi.org/10.1287/opre.43.4.570).
- **Alluhaibi, R. (2026).** [Algorithmic Bias in AI-Based Diagnostic Models: A Systematic Review and Lifecycle Framework for Fairness Auditing and Governance in Healthcare](https://doi.org/10.3390/healthcare14193293). _Healthcare_, 14(19), 3293.
- **Haider et al. (2024).** [doi:10.1007/s40615-024-02237-0](https://doi.org/10.1007/s40615-024-02237-0). _(Cited on missing demographic data in medical AI.)_

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Breast Cancer Wisconsin (Diagnostic)](https://archive.ics.uci.edu/dataset/17/breast+cancer+wisconsin+diagnostic) (Wolberg, Mangasarian & Street, 1995; [doi:10.24432/C5DW2B](https://doi.org/10.24432/C5DW2B)) and [Upstream Raw Data (`data.csv`)](https://archive.ics.uci.edu/static/public/17/data.csv)
- [scikit-learn User Guide: Breast Cancer Wisconsin Dataset](https://scikit-learn.org/stable/datasets/toy_dataset.html#breast-cancer-dataset)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
