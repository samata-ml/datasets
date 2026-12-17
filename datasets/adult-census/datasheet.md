---
pretty_name: 'Adult Census Income'
task_categories:
    - tabular-classification
task_ids:
    - 'binary-classification'
license: 'cc-by-4.0'
size_categories:
    - '10K<n<100K'
source_datasets:
    - 'uci/adult (id=2)'
tags:
    - 'social-science'
    - 'advanced'
    - 'binary'
    - 'missing-values'
    - 'intersectional-fairness'
    - 'census'
    - 'threshold-bias'
---

# Adult Census Income

**Records:** 32,561 | **Features:** 15 | **File Size:** ~3.6 MB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **Adult Census Income** dataset contains 32,561 records from the 1994 US Census. The goal is to predict whether a person earned **more than $50,000 a year** (`>50K`) or **$50,000 or less** (`<=50K`) based on demographic and employment details.

Because it has been used in more than 300 academic studies ([Ding et al., 2021](https://arxiv.org/abs/2108.04884); [Fabris et al., 2022](https://doi.org/10.1007/s10618-022-00854-z)), this dataset is the most famous benchmark in algorithmic fairness research. It is especially useful for learning how historical inequalities, hidden proxies, and seemingly neutral design choices can shape a machine learning model's predictions.

**What the model predicts (`income`):**

- **`<=50K` ($50,000 or less):** 24,720 people (75.92%)
- **`>50K` (More than $50,000):** 7,841 people (24.08%)

---

## Where the Data Came From

The underlying data was collected by US Census Bureau interviewers via telephone and in-person interviews for the **March 1994 Current Population Survey (CPS)**. In 1996, Barry Becker extracted this subset and Ronny Kohavi donated it to the UCI Machine Learning Repository to test new classification algorithms ([Kohavi, 1996](https://dl.acm.org/doi/10.5555/3001460.3001502)).

**Who is included—and who is left out:**

Each row represents one civilian US resident in 1994. However, Becker applied filters so that only people who were **aged 17 or older**, **worked at least some hours**, and **reported more than $100 in adjusted gross income** were included. As a result, unemployed workers, unpaid caregivers, and people with little or no reported income are missing from this dataset entirely.

---

## Features at a Glance

The table below lists all 15 columns in the dataset. Columns marked as **Sensitive** represent protected demographic attributes. Two columns (`fnlwgt` and `education-num`) are unchecked by default to avoid common modeling mistakes explained in the next section.

| Feature                                     | Type        | Role       | Selected by Default | Description & Notes                                                                                    |
| ------------------------------------------- | ----------- | ---------- | ------------------- | ------------------------------------------------------------------------------------------------------ |
| **Age** (`age`)                             | Numeric     | Sensitive  | Yes                 | Age in years (minimum 17; capped at 90 for privacy).                                                   |
| **Work Class** (`workclass`)                | Categorical | Feature    | Yes                 | Employment sector (e.g., Private, Self-employed, Government). **1,836 missing values (5.6%).**         |
| **Survey Weight** (`fnlwgt`)                | Numeric     | Identifier | No                  | Census estimate of how many US residents this record represents. Not a personal trait.                 |
| **Highest Education** (`education`)         | Categorical | Feature    | Yes                 | Highest level of education completed (16 levels, from Preschool to Doctorate).                         |
| **Education Years** (`education-num`)       | Numeric     | Feature    | No                  | Exact 1–16 numeric version of `education`. Unchecked by default to avoid duplicating information.      |
| **Marital Status** (`marital-status`)       | Categorical | Feature    | Yes                 | Civil and spousal marital status. Strongly linked to household role and gender.                        |
| **Occupation** (`occupation`)               | Categorical | Feature    | Yes                 | Broad US Census job category. **1,843 missing values (5.7%).**                                         |
| **Household Relationship** (`relationship`) | Categorical | Feature    | Yes                 | Role in the household (e.g., `Husband`, `Wife`, `Unmarried`). Acts as a strong proxy for `sex`.        |
| **Race** (`race`)                           | Categorical | Sensitive  | Yes                 | 1994 US Census racial category (5 groups).                                                             |
| **Sex** (`sex`)                             | Categorical | Sensitive  | Yes                 | Binary recorded sex (`Male` or `Female`).                                                              |
| **Capital Gains** (`capital-gain`)          | Numeric     | Feature    | Yes                 | Annual investment profits in 1994 USD (capped at $99,999).                                             |
| **Capital Losses** (`capital-loss`)         | Numeric     | Feature    | Yes                 | Annual investment losses in 1994 USD.                                                                  |
| **Hours per Week** (`hours-per-week`)       | Numeric     | Feature    | Yes                 | Usual weekly working hours (capped at 99).                                                             |
| **Native Country** (`native-country`)       | Categorical | Sensitive  | Yes                 | Country of birth across 41 countries/territories (89.6% United States). **583 missing values (1.8%).** |
| **Annual Income Tier** (`income`)           | Categorical | Target     | —                   | Outcome to predict: `<=50K` or `>50K`.                                                                 |

---

## Data Quirks & Common Traps

Before training a model, it helps to know four classic pitfalls built into this dataset:

1. **Survey weights are not personal traits (`fnlwgt`):** This number tells demographers how many people in the US population share similar characteristics to the respondent. Standard fairness guidelines recommend excluding it so models do not learn spurious Census sampling patterns ([Le Quy et al., 2022](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452)).
2. **Duplicate education columns (`education` vs. `education-num`):** These two columns contain the exact same information—one as text labels and one as numbers from 1 to 16. Choose one or the other rather than feeding both into a model.
3. **Missing values (`?`):** Across 2,399 incomplete rows, there are 4,262 missing entries concentrated in `workclass` (1,836), `occupation` (1,843), and `native-country` (583). How you handle these gaps can change your model's accuracy and fairness.
4. **Privacy caps ("top-coding"):** To stop anyone from identifying extreme outliers, the Census Bureau capped `age` at **90** (43 people), `capital-gain` at **$99,999** (159 people), and `hours-per-week` at **99**. These are real ceiling values, not missing data, so they are kept as numbers.

---

## Bias, Fairness & Ethical Considerations

### Historical disparities baked into the data

Models trained on this dataset learn from 1994 US wage gaps. Even before any algorithm runs, the share of people earning over $50,000 varies sharply across demographic groups:

- **By sex:** **30.6%** of men (6,662 of 21,790) earn `>50K`, compared to **10.9%** of women (1,179 of 10,771).
- **By race:** **26.6%** of Asian-Pacific Islander respondents and **25.6%** of White respondents earn `>50K`, compared to **12.4%** of Black, **11.6%** of American Indian/Eskimo, and **9.2%** of Other respondents.

### The arbitrary $50,000 cutoff

In a landmark critique titled _"Retiring Adult"_, [Ding et al. (2021)](https://arxiv.org/abs/2108.04884) showed that $50,000 was not a neutral dividing line in 1994. It sat at the **76th income percentile overall**, the **88th percentile for Black workers**, and the **89th percentile for women**. Setting the bar that high exaggerates apparent trade-offs between accuracy and fairness.

### Why collapsing groups hides disparities

Researchers often simplify `race` into a binary "White vs. Non-White" split. [Simson et al. (2024)](https://doi.org/10.1145/3630106.3658931) warn that this shortcut masks major differences—for example, lumping `Asian-Pac-Islander` (26.6% `>50K`) together with `Black` (12.4%) and `Amer-Indian-Eskimo` (11.6%) erases the distinct experiences of each group.

### Privacy & real-world limits

- **Privacy:** This is public-use Census microdata with top-coding and geographic suppression applied; it contains no personally identifiable information (PII).
- **Not for real-world decisions:** Because this dataset reflects 1994 US wages and an arbitrary income threshold, models trained on it must **never** be used for modern hiring, lending, pay, or eligibility decisions.

---

## Suggested Experiments

Try these hands-on exercises to see how bias and data leakage behave in practice:

- **Test "Fairness Through Unawareness" (proxy leakage):** Uncheck `sex` and `race`, then train a model. Check whether gender disparities still appear—notice how `relationship` (`Husband` / `Wife`) and `marital-status` allow the model to reconstruct gender indirectly.
- **Run an intersectional fairness audit:** Look beyond single attributes like `sex` or `race` on their own. Compare **Selection Rate**, **True Positive Rate**, and **False Positive Rate** across combined groups—such as `Black Female` vs. `White Male` ([Duong & Conrad, 2024](https://arxiv.org/abs/2405.19300))—and inspect all five racial categories separately.
- **Compare missing-data strategies:** Test whether filling missing values in `workclass` and `occupation` with the most common category produces different error rates than keeping "Missing" as its own category.
- **Compare models and metrics:** Train **Logistic Regression**, **Naive Bayes**, **Decision Trees**, and **Random Forests**. Evaluate them using **Accuracy**, **F1-score**, and **ROC-AUC** alongside fairness metrics like **Statistical Parity Difference** and **Equalized Odds** ([Raftopoulos et al., 2025](https://doi.org/10.3390/a18070435)).

---

## Data Preparation & Licensing

- **Preparation:** Packaged from the canonical UCI training file (`adult.data`, 32,561 rows, 3,551,168 bytes). Official hyphenated column headers were added, extra leading spaces around values were trimmed (so `' <=50K'` becomes `'<=50K'`), and UCI's `adult.test` file—which contains an infamous trailing-period bug (`'<=50K.'`)—was excluded. Blank cells, `NA`, and `?` are parsed as missing values.
- **License & Provenance:** Archival UCI benchmark (UCI ID `2`, DOI `10.24432/C5XW20`), derived from public-domain US Census microdata and distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`), compatible with open-source educational redistribution (including Apache 2.0 projects).

_The build obtains the pinned publisher source and verifies its digest before preparing and serving this sample. Attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Kohavi, R. (1996).** [Scaling Up the Accuracy of Naive-Bayes Classifiers: A Decision-Tree Hybrid](https://dl.acm.org/doi/10.5555/3001460.3001502). _Proceedings of KDD-96_, 202–207. _(Original paper introducing the dataset.)_
- **Ding, F., Hardt, M., Miller, J., & Schmidt, L. (2021).** [Retiring Adult: New Datasets for Fair Machine Learning](https://arxiv.org/abs/2108.04884). _NeurIPS_, 34, 6478–6490. _(Critique of the $50,000 threshold and external validity.)_
- **Fabris, A., Messina, S., Silvello, G., & Susto, G. A. (2022).** [Algorithmic Fairness Datasets: The Story So Far](https://doi.org/10.1007/s10618-022-00854-z). _Data Mining and Knowledge Discovery_.
- **Le Quy, T., Roy, A., Iosifidis, V., Zhang, W., & Ntoutsi, E. (2022).** [A Survey on Datasets for Fairness-Aware Machine Learning](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452). _WIREs Data Mining and Knowledge Discovery_.
- **Simson, J., Fabris, A., & Kern, C. (2024).** [Lazy Data Practices Harm Fairness Research](https://doi.org/10.1145/3630106.3658931). _ACM FAccT '24_, 642–666. _(Risks of collapsing demographic groups and unexamined preprocessing.)_
- **Duong, M. K., & Conrad, S. (2024).** [Measuring and Mitigating Bias for Tabular Datasets with Multiple Protected Attributes](https://arxiv.org/abs/2405.19300). _AEQUITAS 2024 (ECAI)_, CEUR Vol. 3808.
- **Raftopoulos, R., et al. (2025).** [Fairness Evaluation Study](https://doi.org/10.3390/a18070435). _Algorithms_, 18(7), 435.

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Adult (ID 2)](https://archive.ics.uci.edu/dataset/2/adult) and [Upstream Raw Data (`adult.data`)](https://archive.ics.uci.edu/ml/machine-learning-databases/adult/adult.data)
- [Hugging Face Hub: `scikit-learn/adult-census-income`](https://huggingface.co/datasets/scikit-learn/adult-census-income)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
