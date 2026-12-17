---
pretty_name: 'German Credit Risk'
task_categories:
    - tabular-classification
task_ids:
    - 'binary-classification'
    - 'multiclass-classification'
license: 'cc-by-4.0'
size_categories:
    - '1K<n<10K'
source_datasets:
    - 'uci/statlog-german-credit-data (id=144) / openml/credit-g (id=31)'
tags:
    - 'finance'
    - 'intermediate'
    - 'binary'
    - 'credit-scoring'
    - 'cost-sensitive'
    - 'documentation-debt'
    - 'fairness-classic'
---

# German Credit Risk

**Records:** 1,000 | **Features:** 21 | **File Size:** ~140 KB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **German Credit Risk** dataset contains 1,000 bank loans from West Germany in 1973–1975. Each loan is described by 20 details about the borrower's finances, job, property and personal circumstances. The goal is to predict whether the borrower was a **good** credit risk (repaid as agreed) or a **bad** one (defaulted or did not keep to the terms).

Together with Adult Census and COMPAS, it is one of the "Big Three" benchmark datasets in algorithmic fairness research ([Fabris et al., 2022](https://doi.org/10.1007/s10618-022-00854-z)). It teaches three key lessons: how to work with **many categorical columns**; how to make decisions when **different mistakes have different costs**; and why we must **check a dataset's documentation**, since a careful audit ([Groemping, 2019](https://www1.beuth-hochschule.de/FB_II/reports/Report-2019-004.pdf)) found that a column used in hundreds of fairness studies had been labelled wrongly.

**What the model predicts (`class`):**

- **`good` (Good credit risk, creditworthy):** 700 loans (70.00%)
- **`bad` (Bad credit risk, defaulted or non-compliant):** 300 loans (30.00%)

**Alternative targets:**

- **`housing`:** Predict whether an applicant owns their home, rents, or lives there for free, from their financial and demographic details.

---

## Where the Data Came From

The records come from the loan files and repayment ledgers of a Southern German retail bank between 1973 and 1975, extracted by the bank's credit officers ([Groemping, 2019](https://www1.beuth-hochschule.de/FB_II/reports/Report-2019-004.pdf)). In **1994**, Prof. Hans Hofmann (Universität Hamburg) translated the data into English codes and donated it to the European StatLog research project and the [UCI Machine Learning Repository (ID 144)](https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data).

**Who is included—and who is left out:**

Each row is one consumer or small-business loan that the bank **granted**. People who were refused credit were never recorded, so we cannot know how they would have repaid (a problem called **reject inference**). The sample is also deliberately unbalanced: bad loans were heavily over-sampled to make up 30.0% of the data, compared with a real default rate of around 5% at the bank.

---

## Features at a Glance

The table below lists all 21 columns in the dataset. Columns marked as **Sensitive** represent protected demographic attributes. Money is in Deutsche Marks (DM), the currency of West Germany at the time.

| Feature                                                | Type        | Role      | Selected by Default | Description & Notes                                                                                                                                       |
| ------------------------------------------------------ | ----------- | --------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Checking Account Status** (`checking_status`)        | Categorical | Feature   | Yes                 | `<0` = overdrawn (below 0 DM); `0<=X<200` = 0 to under 200 DM; `>=200` = 200 DM or more, or salary paid into the account; `no checking` = no account.     |
| **Loan Duration** (`duration`)                         | Numeric     | Feature   | Yes                 | Agreed repayment period, in months.                                                                                                                       |
| **Credit History** (`credit_history`)                  | Categorical | Feature   | Yes                 | How well the applicant has repaid credit in the past.                                                                                                     |
| **Loan Purpose** (`purpose`)                           | Categorical | Feature   | Yes                 | What the loan is for (personal or business).                                                                                                              |
| **Credit Amount** (`credit_amount`)                    | Numeric     | Feature   | Yes                 | Amount borrowed, in 1973–1975 Deutsche Marks (DM).                                                                                                        |
| **Savings Account / Bonds** (`savings_status`)         | Categorical | Feature   | Yes                 | Band of money held in savings or bonds, in DM.                                                                                                            |
| **Employment Tenure** (`employment`)                   | Categorical | Feature   | Yes                 | How many years the applicant has been in their current job.                                                                                               |
| **Installment Rate Tier** (`installment_commitment`)   | Categorical | Feature   | Yes                 | Repayments as a share of disposable income: `1` = 35% or more, `2` = 25% to under 35%, `3` = 20% to under 25%, `4` = under 20%.                           |
| **Personal Status & Sex (Legacy)** (`personal_status`) | Categorical | Sensitive | Yes                 | Combines marital status and sex. **The labels are known to be wrong** (see Data Quirks below).                                                            |
| **Other Debtors / Guarantors** (`other_parties`)       | Categorical | Feature   | Yes                 | Whether someone else shares or guarantees the loan.                                                                                                       |
| **Residence Tenure** (`residence_since`)               | Categorical | Feature   | Yes                 | Time at current address: `1` = under 1 year, `2` = 1 to under 4 years, `3` = 4 to under 7 years, `4` = 7 years or more.                                   |
| **Highest-Value Property** (`property_magnitude`)      | Categorical | Feature   | Yes                 | The applicant's most valuable asset that could secure the loan.                                                                                           |
| **Age** (`age`)                                        | Numeric     | Sensitive | Yes                 | Age in years. The most reliable protected attribute in this dataset.                                                                                      |
| **Other Installment Plans** (`other_payment_plans`)    | Categorical | Feature   | Yes                 | Other loans being repaid in instalments, with other banks or shops.                                                                                       |
| **Housing Tenure** (`housing`)                         | Categorical | Feature   | Yes                 | `own`, `rent` or `for free`.                                                                                                                              |
| **Existing Credits at Bank** (`existing_credits`)      | Numeric     | Feature   | Yes                 | Band (1 to 4) for the number of loans already held at this bank.                                                                                          |
| **Employment Qualification** (`job`)                   | Categorical | Feature   | Yes                 | Skill level and residency category of the applicant's job.                                                                                                |
| **Number of Dependents** (`num_dependents`)            | Categorical | Feature   | Yes                 | `1` = 0 to 2 dependants, `2` = 3 or more.                                                                                                                 |
| **Registered Telephone** (`own_telephone`)             | Categorical | Feature   | Yes                 | `yes` = a telephone registered in the customer's name; `none` = no telephone.                                                                             |
| **Foreign Worker Status** (`foreign_worker`)           | Categorical | Sensitive | Yes                 | Whether the applicant was classed as a foreign "guest worker" (_Gastarbeiter_): `yes` or `no`. The yes/no coding may be reversed (see Data Quirks below). |
| **Credit Risk Classification** (`class`)               | Categorical | Target    | —                   | Outcome to predict: `good` or `bad`.                                                                                                                      |

---

## Data Quirks & Common Traps

Before training a model, it helps to know four classic pitfalls built into this dataset:

1. **The sex labels are wrong (`personal_status`):** Hundreds of fairness papers have split `personal_status` into `female div/dep/mar` and `male *` to measure gender fairness ([Fabris et al., 2022](https://doi.org/10.1007/s10618-022-00854-z)). By recovering the original 1970s German codebook (published as [South German Credit, UCI ID 522](https://archive.ics.uci.edu/dataset/522/south+german+credit)), [Groemping (2019)](https://www1.beuth-hochschule.de/FB_II/reports/Report-2019-004.pdf) showed that code `A92` ("`female div/dep/mar`", 310 people) actually mixed **non-single women with single men**, while `A93` ("`male single`", 548 people) actually meant **married, widowed or divorced men**. As a result, **sex cannot be reliably recovered** from this dataset, whereas `age` is intact and safe to use.
2. **The foreign-worker coding may be flipped (`foreign_worker`):** The old StatLog documentation reversed the yes/no coding compared with the original South German records (Groemping, 2019).
3. **Bad loans are over-represented:** 30.0% of loans are bad here, against around 5% in reality. A model's predicted default rates will therefore be much higher than a real bank would see.
4. **Mistakes have unequal costs:** Hofmann's original cost table says that lending to someone who then defaults is **five times worse** than turning away someone who would have repaid. Ordinary accuracy ignores this.

---

## Bias, Fairness & Ethical Considerations

### Age disparities

Younger borrowers (aged 25 or under, 190 people) were rated `good` **57.9%** of the time (110 of 190), compared with **72.8%** (590 of 810) for those over 25. Models trained without fairness checks therefore tend to reject young adults more often ([Kamiran & Calders, 2012; Le Quy et al., 2022](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452)).

### History built into the features

In West Germany until 1977, marriage law limited married women's ability to sign financial contracts on their own. Features based on marital status and household finances therefore carry this historical inequality directly into the data.

### Bad documentation produces bad fairness claims

Because of the `personal_status` coding error, many published "gender fairness" results on this dataset were measuring something other than gender. This is a powerful example of **documentation debt**: errors in how a dataset is described can quietly corrupt every study built on it.

### Privacy & real-world limits

- **Privacy:** These are fully anonymised records from 1973–1975, grouped into broad categories, with no direct personal identifiers.
- **Not for real-world decisions:** These half-century-old records pre-date modern credit agencies, online banking and current EU rules on fair lending and AI. They are completely unsuitable for scoring real credit applications today.

---

## Suggested Experiments

Try these hands-on exercises to see how costs, documentation and bias interact:

- **Make mistakes cost what they should:** Train **Regularised Logistic Regression**, **Decision Trees** and **Random Forests**. Compare the standard `0.50` threshold with a threshold that reflects Hofmann's 5:1 cost table, evaluating **Balanced Accuracy**, **ROC-AUC** and **F1-score**.
- **Run an age-fairness audit:** Compare applicants aged 25 or under with those over 25 using **Demographic Parity Difference**, **Equal Opportunity Difference** (the gap in True Positive Rate) and **False Negative Rate** (good borrowers wrongly refused) ([Raftopoulos et al., 2025](https://doi.org/10.3390/a18070435); [de Castro Vieira et al., 2025](https://doi.org/10.3390/jrfm18050228)).
- **See a documentation error in action:** Split results by `personal_status` as many papers did, then discuss what those groups really contain and what conclusions would be wrong.
- **Try the alternative target:** Switch the target to `housing` and look at which financial and demographic features predict it.

---

## Data Preparation & Licensing

- **Preparation:** Converted (140,017 bytes, 1,000 rows, 21 columns) from [OpenML Dataset 31 (`credit-g`)](https://www.openml.org/d/31) into a clean standard (RFC 4180) CSV by removing the single quotes that the old Weka ARFF format put around values (`'<0'` becomes `<0`). The exact column names (`checking_status` through `class`) used by [Hirzel & Feffer (2023)](https://arxiv.org/abs/2308.00133) and [FairGround (Simson et al., 2025)](https://arxiv.org/abs/2510.22363) are kept. This 21-column table avoids the notorious 62-column R `caret` export, where categories were already split into many yes/no columns. When blank cells, `NA` and `NaN` are parsed as missing, there are no missing cells and no disguised missing values.
- **License & Provenance:** Static benchmark archived at [UCI ID 144](https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data) (DOI `10.24432/C5NC77`) and [OpenML ID 31](https://www.openml.org/d/31), distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`), compatible with open-source educational redistribution (including Apache 2.0 projects).

_The build obtains the pinned publisher source and verifies its digest before preparing and serving this sample. Attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Groemping, U. (2019).** [South German Credit Data: Correcting a Widely Used Data Set](https://www1.beuth-hochschule.de/FB_II/reports/Report-2019-004.pdf). _Report 4/2019_, Department II, Beuth University of Applied Sciences Berlin. [doi:10.24432/C5X89F](https://doi.org/10.24432/C5X89F). _(The audit that uncovered the coding errors.)_
- **Fabris, A., Messina, S., Silvello, G., & Susto, G. A. (2022).** [Algorithmic Fairness Datasets: The Story So Far](https://doi.org/10.1007/s10618-022-00854-z). _Data Mining and Knowledge Discovery_, 36(6), 2074–2152.
- **de Castro Vieira, J. R., Barboza, F., Cajueiro, D., & Kimura, H. (2025).** [Towards Fair AI: Mitigating Bias in Credit Decisions—A Systematic Literature Review](https://doi.org/10.3390/jrfm18050228). _Journal of Risk and Financial Management_, 18(5), 228.
- **Raftopoulos, G., Fazakis, N., Davrazos, G., & Kotsiantis, S. (2025).** [A Comprehensive Review and Benchmarking of Fairness-Aware Variants of Machine Learning Models](https://doi.org/10.3390/a18070435). _Algorithms_, 18(7), 435.
- **Le Quy, T., Roy, A., Iosifidis, V., Zhang, W., & Ntoutsi, E. (2022).** [A Survey on Datasets for Fairness-Aware Machine Learning](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452). _WIREs Data Mining and Knowledge Discovery_.
- **Hirzel, M., & Feffer, M. (2023).** [A Suite of Fairness Datasets for Tabular Classification](https://arxiv.org/abs/2308.00133). _arXiv preprint_ arXiv:2308.00133.
- **Simson, J., Fabris, A., Froehner, C., Kreuter, F., & Kern, C. (2025).** [Bias Begins with Data: The FairGround Corpus for Robust and Reproducible Research on Algorithmic Fairness](https://arxiv.org/abs/2510.22363). _arXiv preprint_ arXiv:2510.22363.

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Statlog (German Credit Data) (ID 144)](https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data)
- [UCI Machine Learning Repository: South German Credit (ID 522)](https://archive.ics.uci.edu/dataset/522/south+german+credit)
- [OpenML Dataset Card: `credit-g` (ID 31)](https://www.openml.org/d/31) (Hofmann & OpenML Contributors, 2014; dataset citation: Hofmann, 1994, [doi:10.24432/C5NC77](https://doi.org/10.24432/C5NC77))
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
