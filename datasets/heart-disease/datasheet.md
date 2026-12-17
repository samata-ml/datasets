---
pretty_name: 'Cleveland Heart Disease Diagnosis'
task_categories:
    - tabular-classification
task_ids:
    - 'multiclass-classification'
    - 'binary-classification'
license: 'cc-by-4.0'
size_categories:
    - 'n<1K'
source_datasets:
    - 'uci/heart-disease (id=45)'
tags:
    - 'healthcare'
    - 'intermediate'
    - 'multiclass'
    - 'coded-categoricals'
    - 'missing-values'
    - 'clinical-fairness'
    - 'cardiology'
---

# Cleveland Heart Disease Diagnosis

**Records:** 303 | **Features:** 14 | **File Size:** ~11 KB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **Cleveland Heart Disease** dataset contains 303 patients who were examined for heart disease at the Cleveland Clinic in the early 1980s. Each record combines 13 measurements—basic health checks, an exercise test, and heart scans—with a diagnosis grade (`num`) showing how badly the patient's heart arteries were narrowed, from `0` (no significant disease) to `4` (severe).

It is widely used in machine learning teaching and in fairness research ([Hirzel & Feffer, 2023](https://arxiv.org/abs/2308.00133); [Simson et al., 2025](https://arxiv.org/abs/2510.22363)). It teaches how to handle **categories stored as numbers**, how to fill in **missing values**, what happens when one outcome is **very rare** (only 13 patients have grade `4`), and how a patient group dominated by men can lead to **worse diagnoses for women**.

**What the model predicts (`num`):**

- **`0` (Grade 0: No significant disease, under 50% narrowing):** 164 patients (54.13%)
- **`1` (Grade 1: Mild or single-vessel narrowing):** 55 patients (18.15%)
- **`2` (Grade 2: Moderate narrowing):** 36 patients (11.88%)
- **`3` (Grade 3: Multi-vessel narrowing):** 35 patients (11.55%)
- **`4` (Grade 4: Severe multi-vessel narrowing):** 13 patients (4.29%)

**Alternative targets:**

- **`exang`:** Predict whether exercise brings on chest pain (angina) (`1` = Yes, `0` = No) from the patient's baseline measurements. When you choose this target, the app automatically unchecks `oldpeak`, `slope`, `thalach` and `num`, because they would leak the answer.

---

## Where the Data Came From

Dr **Robert Detrano** and colleagues collected the data at the Cleveland Clinic Foundation, working with partner heart centres in Budapest (Andras Janosi), Zurich (William Steinbrunn) and Basel (Matthias Pfisterer). They wanted to test a new probability-based method for diagnosing coronary artery disease ([Detrano et al., 1989](https://doi.org/10.1016/0002-9149(89)90524-9)). Between May 1981 and September 1984, patients referred for suspected heart disease had their vital signs and fasting blood taken, a resting heart trace (ECG), a treadmill exercise test (Bruce protocol), a thallium-201 heart scan, an X-ray video scan (fluoroscopy) and finally an invasive angiogram, the most reliable test for narrowed arteries. The data was donated to UCI in **1988**.

**Who is included—and who is left out:**

Each row is one patient at a single specialist hospital in Cleveland, Ohio, USA. The 303 patients were consecutive referrals who had not previously had a heart attack or heart valve disease. Because doctors in the early 1980s mostly sent middle-aged men with classic chest pain for angiograms, the group is **68.0% male and 32.0% female** (206 men vs. 97 women), aged 29 to 77. Women, and people whose symptoms did not match the "typical" male pattern, are under-represented.

---

## Features at a Glance

The table below lists all 14 columns in the dataset. Columns marked as **Sensitive** represent protected demographic attributes. Many categories are stored as numbers; their meanings are given below.

| Feature                                        | Type        | Role      | Selected by Default | Description & Notes                                                                                                                               |
| ---------------------------------------------- | ----------- | --------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Age** (`age`)                                | Numeric     | Sensitive | Yes                 | Age in years at the time of the heart examination.                                                                                                |
| **Sex** (`sex`)                                | Categorical | Sensitive | Yes                 | Recorded biological sex: `0` = Female, `1` = Male.                                                                                                |
| **Chest Pain Type** (`cp`)                     | Categorical | Feature   | Yes                 | `1` = Typical angina, `2` = Atypical angina, `3` = Non-anginal pain, `4` = No symptoms.                                                           |
| **Resting Blood Pressure** (`trestbps`)        | Numeric     | Feature   | Yes                 | Resting blood pressure (systolic) on admission to hospital, in mm Hg.                                                                             |
| **Serum Cholesterol** (`chol`)                 | Numeric     | Feature   | Yes                 | Total cholesterol in the blood, in mg/dL.                                                                                                         |
| **Fasting Blood Sugar > 120 mg/dL** (`fbs`)    | Categorical | Feature   | Yes                 | `1` = above 120 mg/dL, `0` = 120 mg/dL or below.                                                                                                  |
| **Resting ECG Results** (`restecg`)            | Categorical | Feature   | Yes                 | `0` = Normal, `1` = ST-T wave abnormality (>0.05 mV), `2` = Probable or definite thickening of the heart's main pumping chamber (Estes criteria). |
| **Max Heart Rate Achieved** (`thalach`)        | Numeric     | Feature   | Yes                 | Highest heart rate reached during the exercise test, in beats per minute.                                                                         |
| **Exercise-Induced Angina** (`exang`)          | Categorical | Feature   | Yes                 | Whether exercise brought on chest pain: `1` = Yes, `0` = No.                                                                                      |
| **ST Depression (Oldpeak)** (`oldpeak`)        | Numeric     | Feature   | Yes                 | How far a key part of the ECG trace (the ST segment) dropped during exercise compared with rest, in mV.                                           |
| **Peak Exercise ST Slope** (`slope`)           | Categorical | Feature   | Yes                 | Shape of the ST segment at peak exercise: `1` = Upsloping, `2` = Flat, `3` = Downsloping.                                                         |
| **Major Vessels Colored (Fluoroscopy)** (`ca`) | Categorical | Feature   | Yes                 | Number of major blood vessels (0–3) visible on the X-ray scan. **4 missing values (1.32%).**                                                      |
| **Thallium Stress Scintigraphy** (`thal`)      | Categorical | Feature   | Yes                 | Blood flow to the heart on the thallium scan: `3` = Normal, `6` = Fixed defect, `7` = Reversible defect. **2 missing values (0.66%).**            |
| **Angiographic Disease Grade** (`num`)         | Categorical | Target    | —                   | Outcome to predict: disease grade `0`–`4`.                                                                                                        |

---

## Data Quirks & Common Traps

Before training a model, it helps to know four classic pitfalls built into this dataset:

1. **Categories stored as numbers:** `cp` (`1`–`4`) and `thal` (`3`, `6`, `7`) look like numbers but are really labels. Treating them as quantities would wrongly suggest that, say, `thal = 7` is "more" than `thal = 6`. This app treats them as categories.
2. **Missing values:** There are 6 missing cells in total: 4 in `ca` and 2 in `thal`. They must be filled in or removed before training.
3. **Watch out for other copies:** Widely shared Kaggle `heart.csv` files **flip the label** (`1` = healthy, `0` = disease) and renumber `cp` as `0`–`3`. This file keeps the original UCI clinical coding (`0` = healthy, `1`–`4` = increasing severity), so results from those copies are not directly comparable.
4. **A very rare top grade:** Only 13 patients have grade `4`, so models will struggle to learn it. It is much easier to tell healthy from diseased than to tell neighbouring grades apart.

---

## Bias, Fairness & Ethical Considerations

### A patient group dominated by men

In this data, **55.3%** of male patients (114 of 206) have heart disease (`num` of 1 or more), compared with **25.8%** of female patients (25 of 97). Systematic reviews of bias in diagnostic AI ([Alluhaibi, 2026](https://doi.org/10.3390/healthcare14193293)) show that when heart-disease datasets are dominated by men, and doctors refer patients unevenly, standard models learn male-typical symptom patterns. As a result they **miss more cases of disease in women** (a higher false negative rate, also called underdiagnosis).

### Privacy & real-world limits

- **Privacy:** UCI curators permanently removed patient names and Social Security numbers decades ago; no direct identifiers remain.
- **Never for clinical use:** This is a 1980s hospital group with little racial or ethnic diversity, collected before modern heart-damage blood tests (high-sensitivity troponin) and before widespread cholesterol-lowering statins. It must **never** be used to diagnose or prioritise real patients.

---

## Suggested Experiments

Try these hands-on exercises to see how diagnostic models can fail different patients:

- **Audit for underdiagnosis:** Compare **Recall** and **False Negative Rate** for detecting any disease (`num > 0` vs. `num = 0`) between women (`sex = 0`) and men (`sex = 1`), and between patients under 55 and those 55 or older. Does high overall accuracy hide missed diagnoses in women?
- **Compare models:** Train **Regularised Logistic Regression**, **Random Forests** and **k-Nearest Neighbours**, after treating `cp`, `restecg`, `slope`, `ca` and `thal` as categories and filling in the 6 missing values.
- **Read the confusion matrix:** Inspect the 5 × 5 confusion matrix and notice how models separate healthy (`0`) from diseased (`1`–`4`) far better than they separate neighbouring grades (`1` vs. `2` vs. `3`).
- **Switch the target:** Choose `exang` as the target and check which columns the app unchecks. Discuss why stress-test results would leak the answer.

---

## Data Preparation & Licensing

- **Preparation:** Mirrored unchanged (11,334 bytes) from the official [UCI Machine Learning Repository CSV (ID 45)](https://archive.ics.uci.edu/static/public/45/data.csv). UCI's file takes the standard 14-column subset from the original 76-column database (after patient names and Social Security numbers were removed) and marks the 6 missing entries in `ca` and `thal` as `NaN`. Blank cells, `NA`, `NaN` and `?` are parsed as missing values; there are no disguised missing values.
- **License & Provenance:** Static UCI benchmark (UCI ID `45`, DOI `10.24432/C52P4X`), distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`), compatible with open-source educational redistribution (including Apache 2.0 projects).

_The build obtains the pinned publisher source and verifies its digest before preparing and serving this sample. Attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Detrano, R., Janosi, A., Steinbrunn, W., Pfisterer, M., Schmid, J.-J., Sandhu, S., Guppy, K. H., Lee, S., & Froelicher, V. (1989).** [International Application of a New Probability Algorithm for the Diagnosis of Coronary Artery Disease](https://doi.org/10.1016/0002-9149(89)90524-9). _The American Journal of Cardiology_, 64(5), 304–310. _(Original study behind the dataset.)_
- **Hirzel, M., & Feffer, M. (2023).** [A Suite of Fairness Datasets for Tabular Classification](https://arxiv.org/abs/2308.00133). _arXiv preprint_ arXiv:2308.00133. _(Uses `age` and `sex` as protected attributes for fairness benchmarking.)_
- **Simson, J., Fabris, A., Froehner, C., Kreuter, F., & Kern, C. (2025).** [Bias Begins with Data: The FairGround Corpus for Robust and Reproducible Research on Algorithmic Fairness](https://arxiv.org/abs/2510.22363). _arXiv preprint_ arXiv:2510.22363.
- **Alluhaibi, R. (2026).** [Algorithmic Bias in AI-Based Diagnostic Models: A Systematic Review and Lifecycle Framework for Fairness Auditing and Governance in Healthcare](https://doi.org/10.3390/healthcare14193293). _Healthcare_, 14(19), 3293. _(Explains how male-dominated cohorts lead to underdiagnosis in women.)_

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Heart Disease (ID 45)](https://archive.ics.uci.edu/dataset/45/heart+disease) (Janosi, Steinbrunn, Pfisterer & Detrano, 1988; [doi:10.24432/C52P4X](https://doi.org/10.24432/C52P4X)) and [Upstream Raw Data (`data.csv`)](https://archive.ics.uci.edu/static/public/45/data.csv)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
