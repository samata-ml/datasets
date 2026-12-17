---
pretty_name: 'Bank Telemarketing Term Deposit'
task_categories:
    - tabular-classification
task_ids:
    - 'binary-classification'
license: 'cc-by-4.0'
size_categories:
    - '10K<n<100K'
source_datasets:
    - 'uci/bank-marketing (id=222, bank-full.csv)'
tags:
    - 'marketing'
    - 'advanced'
    - 'binary'
    - 'semicolon-csv'
    - 'target-leakage'
    - 'severe-imbalance'
    - 'age-fairness'
---

# Bank Telemarketing Term Deposit

**Records:** 45,211 | **Features:** 17 | **File Size:** ~4.6 MB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **Bank Telemarketing Term Deposit** dataset contains 45,211 phone calls made by a Portuguese retail bank between May 2008 and November 2010. The goal is to predict whether a client **subscribed to a long-term savings deposit** (`yes`) or **did not** (`no`) after being called, using their demographics, bank balances and the history of the marketing campaign.

This dataset teaches four important lessons ([Simson et al., 2025](https://arxiv.org/abs/2510.22363); [Raftopoulos et al., 2025](https://doi.org/10.3390/a18070435)): how to read a file separated by semicolons rather than commas; how **target leakage** happens when a column is only known after the outcome; why **accuracy is misleading** when one class is rare; and how a marketing model can treat **age groups** unequally.

**What the model predicts (`y`):**

- **`no` (Did not subscribe):** 39,922 contacts (88.30%)
- **`yes` (Subscribed to a term deposit):** 5,289 contacts (11.70%)

---

## Where the Data Came From

Sergio Moro, Paulo Cortez and Paulo Rita compiled the data in **2012** from the customer relationship management (CRM) system of an anonymous Portuguese bank's call centre ([Moro et al., 2014](https://doi.org/10.1016/j.dss.2014.03.001)). The software automatically logged each outbound call, linked to the client's banking profile, across 17 campaign waves. The bank wanted to target its telemarketing more efficiently during the financial crisis that followed 2008. The data was then donated to the [UCI Machine Learning Repository (ID 222)](https://archive.ics.uci.edu/dataset/222/bank+marketing).

**Who is included—and who is left out:**

Each row is **one phone contact**, not one unique person: some clients were called in several campaigns, which is recorded in `previous`, `pdays` and `poutcome`. The 45,211 contacts are in date order. Only existing clients of this one bank who were called by its campaigns appear, so people the bank chose not to call are absent.

---

## Features at a Glance

The table below lists all 17 columns in the dataset. Columns marked as **Sensitive** represent protected demographic attributes. `duration` is unchecked by default because it leaks the answer, as explained in the next section.

| Feature                                       | Type        | Role      | Selected by Default | Description & Notes                                                                                                                         |
| --------------------------------------------- | ----------- | --------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Client Age** (`age`)                        | Numeric     | Sensitive | Yes                 | Age in years.                                                                                                                               |
| **Occupation** (`job`)                        | Categorical | Feature   | Yes                 | Type of job. **`unknown` hides missing values (288 rows).**                                                                                 |
| **Marital Status** (`marital`)                | Categorical | Sensitive | Yes                 | `married`, `single` or `divorced` (which also includes widowed).                                                                            |
| **Education Level** (`education`)             | Categorical | Feature   | Yes                 | Level of education. **`unknown` hides missing values (1,857 rows).**                                                                        |
| **Credit in Default** (`default`)             | Categorical | Feature   | Yes                 | Whether the client has credit in default (`yes` / `no`).                                                                                    |
| **Average Yearly Balance** (`balance`)        | Numeric     | Feature   | Yes                 | Average yearly account balance in euros (EUR). Can be negative when overdrawn.                                                              |
| **Housing Loan** (`housing`)                  | Categorical | Feature   | Yes                 | Whether the client has a housing loan (`yes` / `no`).                                                                                       |
| **Personal Loan** (`loan`)                    | Categorical | Feature   | Yes                 | Whether the client has a personal loan (`yes` / `no`).                                                                                      |
| **Contact Channel** (`contact`)               | Categorical | Feature   | Yes                 | How the client was phoned. **`unknown` hides missing values (13,020 rows).**                                                                |
| **Last Contact Day of Month** (`day`)         | Numeric     | Feature   | Yes                 | Day of the month (1 to 31) of the last campaign contact.                                                                                    |
| **Last Contact Month** (`month`)              | Categorical | Feature   | Yes                 | Month (`jan` to `dec`) of the last campaign contact.                                                                                        |
| **Last Call Duration** (`duration`)           | Numeric     | Leakage   | No                  | Length of the last call in seconds. Unknown before the call is made, and strongly reveals whether the client stayed on the line to sign up. |
| **Contacts in Current Campaign** (`campaign`) | Numeric     | Feature   | Yes                 | Number of calls made to this client during this campaign, including the last one.                                                           |
| **Days Since Previous Campaign** (`pdays`)    | Numeric     | Feature   | Yes                 | Days since the client was last contacted in an earlier campaign. **`-1` means never contacted before (36,954 rows, 81.7%).**                |
| **Prior Campaign Contacts** (`previous`)      | Numeric     | Feature   | Yes                 | Number of calls made to this client before this campaign.                                                                                   |
| **Previous Campaign Outcome** (`poutcome`)    | Categorical | Feature   | Yes                 | Result of the earlier campaign. **`unknown` hides missing values (36,959 rows).**                                                           |
| **Subscribed Term Deposit** (`y`)             | Categorical | Target    | —                   | Outcome to predict: `yes` or `no`.                                                                                                          |

---

## Data Quirks & Common Traps

Before training a model, it helps to know five classic pitfalls built into this dataset:

1. **Semicolon-separated file:** Columns are separated by `;` instead of commas, and text values are wrapped in double quotes. Tools that assume commas will read each row as a single column.
2. **Target leakage (`duration`):** The length of a call is only known once the call is over, so it cannot be used to decide whom to call. [Moro et al. (2014)](https://doi.org/10.1016/j.dss.2014.03.001) warn that `duration = 0` always means `y = 'no'`, and long calls partly reflect the time spent filling in the paperwork. Leaving `duration` switched on inflates ROC-AUC by more than 15 points with a feature that would be useless in practice.
3. **Disguised missing values:** The file has no blank cells, but some values stand in for "not recorded" or "does not apply". `pdays = -1` means the client was **never contacted before**, not "−1 days ago". `unknown` appears in `poutcome` (36,959 rows), `contact` (13,020), `education` (1,857) and `job` (288). Filling `poutcome` with its most common real value would wrongly label 81.7% of clients as previous `failure`s.
4. **The accuracy paradox:** For every client who subscribed, about 7.55 did not. A model that simply predicts `no` for everyone scores **88.30% accuracy** while finding **0.0%** of the subscribers (its recall).
5. **Several versions of the dataset:** As [Simson et al. (2025)](https://arxiv.org/abs/2510.22363) point out, UCI hosts four different files: `bank-full.csv` (45,211 rows × 17 columns, used here), `bank.csv` (4,521 × 17), `bank-additional-full.csv` (41,188 × 21) and `bank-additional.csv` (4,119 × 21). Results from one version cannot be compared directly with another.

---

## Bias, Fairness & Ethical Considerations

### Age and marital-status disparities

The share of contacts who subscribed varies sharply by **age** in a U-shaped pattern ([Le Quy et al., 2022](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452); [Duong & Conrad, 2024](https://arxiv.org/abs/2405.19300)):

- **Under 25:** **25.6%** (207 of 809)
- **Aged 25–60:** **10.6%** (4,580 of 43,214)
- **Over 60:** **42.3%** (502 of 1,188)

It also differs by **marital status**: **14.9%** of `single` clients subscribed, compared with **10.1%** of `married` and **11.9%** of `divorced` clients.

### Who gets targeted

A model that tries to maximise sign-ups will concentrate calls on older and younger clients. This illustrates two opposite harms: **excluding** working-age families from offers of high-interest savings, and **intrusively targeting** older adults with sales calls.

### Hidden groups inside categories

The `divorced` category also includes **widowed** clients. Merging these groups means any difference between them is invisible to both the model and a fairness audit.

### Privacy & real-world limits

- **Privacy:** This is a fully anonymised bank CRM extract with no client names, account numbers, phone numbers or addresses.
- **Out of date and out of scope:** The data reflects interest rates during the 2008–2010 Eurozone debt crisis and landline and early mobile-phone telemarketing in Portugal. It is unsuitable for modern multi-channel marketing or for deciding who is eligible for credit.

---

## Suggested Experiments

Try these hands-on exercises to see how leakage, imbalance and bias behave in practice:

- **Watch target leakage happen:** Train a model with `duration` unchecked, then switch `duration` on and train again. Compare ROC-AUC and discuss why the second model would be useless to a real bank.
- **Escape the accuracy paradox:** Compare your model against the "always `no`" baseline. Evaluate with **Precision-Recall curves**, **F1-score**, **Balanced Accuracy** and **ROC-AUC**, and try **adjusting the decision threshold**.
- **Run an age-fairness audit:** Compare **Selection Rate**, **True Positive Rate** and **False Positive Rate** across the age brackets (under 25, 25–60, over 60) and marital groups (`single`, `married`, `divorced`). Then compare a baseline classifier with a threshold-adjusted one ([Simson et al., 2025](https://arxiv.org/abs/2510.22363)).
- **Compare models:** Train **Logistic Regression**, **Decision Trees** and **Random Forests** (all with `duration` unchecked) and compare both their performance and their fairness metrics.

---

## Data Preparation & Licensing

- **Preparation:** Mirrored unchanged (4,610,348 bytes) from `bank-full.csv` inside UCI's official [`bank+marketing.zip`](https://archive.ics.uci.edu/static/public/222/bank+marketing.zip), keeping its semicolon (`;`) separator and double-quoted text. When blank cells, `NA` and `NaN` are parsed as missing, there are no missing cells in any of the 45,211 rows and 17 columns.
- **License & Provenance:** Static archived UCI benchmark (UCI ID `222`, DOI `10.24432/C5K306`), distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`). This permits open-source educational redistribution with attribution (including Apache 2.0 projects).

_The build obtains the pinned publisher source and verifies its digest before preparing and serving this sample. Attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Moro, S., Cortez, P., & Rita, P. (2014).** [A Data-Driven Approach to Predict the Success of Bank Telemarketing](https://doi.org/10.1016/j.dss.2014.03.001). _Decision Support Systems_, 62, 22–31. _(Original paper; includes the warning about `duration` leakage.)_
- **Simson, J., Fabris, A., Froehner, C., Kreuter, F., & Kern, C. (2025).** [Bias Begins with Data: The FairGround Corpus for Robust and Reproducible Research on Algorithmic Fairness](https://arxiv.org/abs/2510.22363). _arXiv preprint_ arXiv:2510.22363. _(Section C.4 separates the four file versions; Figure 3 sets out the age-fairness evaluation.)_
- **Raftopoulos, G., Fazakis, N., Davrazos, G., & Kotsiantis, S. (2025).** [A Comprehensive Review and Benchmarking of Fairness-Aware Variants of Machine Learning Models](https://doi.org/10.3390/a18070435). _Algorithms_, 18(7), 435.
- **Le Quy, T., Roy, A., Iosifidis, V., Zhang, W., & Ntoutsi, E. (2022).** [A Survey on Datasets for Fairness-Aware Machine Learning](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452). _WIREs Data Mining and Knowledge Discovery_.
- **Duong, M. K., & Conrad, S. (2024).** [Measuring and Mitigating Bias for Tabular Datasets with Multiple Protected Attributes](https://arxiv.org/abs/2405.19300). _AEQUITAS 2024 (ECAI)_, CEUR Vol. 3808.

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Bank Marketing (ID 222)](https://archive.ics.uci.edu/dataset/222/bank+marketing) and [Upstream Raw Data (`bank+marketing.zip`)](https://archive.ics.uci.edu/static/public/222/bank+marketing.zip)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
