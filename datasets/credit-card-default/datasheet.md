---
pretty_name: 'Default of Credit Card Clients'
task_categories:
    - tabular-classification
task_ids:
    - 'binary-classification'
license: 'cc-by-4.0'
size_categories:
    - '10K<n<100K'
source_datasets:
    - 'uci/default-of-credit-card-clients (id=350) / hf/scikit-learn/credit-card-clients'
tags:
    - 'finance'
    - 'advanced'
    - 'binary'
    - 'imbalanced'
    - 'undocumented-codes'
    - 'credit-fairness'
    - 'temporal-features'
---

# Default of Credit Card Clients

**Records:** 30,000 | **Features:** 25 | **File Size:** ~2.9 MB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **Default of Credit Card Clients** dataset contains 30,000 credit card holders at a bank in Taiwan in 2005. For each person it records their credit limit, four demographic details (sex, education, marital status and age), and six months of history (April to September 2005) showing whether they paid on time, how much they were billed and how much they paid. The goal is to predict whether the person **failed to make their payment the following month** (October 2005).

It is widely used in fair machine learning research ([Le Quy et al., 2022](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452); [Hirzel & Feffer, 2023](https://arxiv.org/abs/2308.00133); [Simson et al., 2025](https://arxiv.org/abs/2510.22363); [de Castro Vieira et al., 2025](https://doi.org/10.3390/jrfm18050228)). It teaches how to spot and exclude a **row-number column**, how to cope with **category codes nobody documented**, how to handle **money amounts that are very uneven and linked month to month**, and how **fairness and accuracy can pull against each other** in credit scoring.

**What the model predicts (`default.payment.next.month`):**

- **`0` (No default):** 23,364 people (77.88%)
- **`1` (Defaulted next month):** 6,636 people (22.12%)

---

## Where the Data Came From

Prof. **I-Cheng Yeh** (Chung Hua University) and **Che-hui Lien** assembled the data in **2009** ([Yeh & Lien, 2009](https://doi.org/10.1016/j.eswa.2007.12.020)) to compare six data-mining methods for predicting the probability of default during Taiwan's 2005 credit card crisis. The records were extracted from a major Taiwanese bank's internal monthly billing, repayment and customer sign-up databases, covering April to October 2005. The data was donated to the [UCI Machine Learning Repository (ID 350)](https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients).

**Who is included—and who is left out:**

Each row is one individual consumer cardholder aged 21 to 79, active between April and October 2005. This period coincided with Taiwan's "Twin-Card" crisis, when banks over-issued credit and cash cards. People who did not hold a card with this bank, and people who had been refused a card, are not included.

---

## Features at a Glance

The table below lists all 25 columns in the dataset. Columns marked as **Sensitive** represent protected demographic attributes. `ID` is unchecked by default because it is just a row number. Money is in New Taiwan Dollars (NTD).

| Feature                                                          | Type        | Role       | Selected by Default | Description & Notes                                                                                                                       |
| ---------------------------------------------------------------- | ----------- | ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Client ID** (`ID`)                                             | Numeric     | Identifier | No                  | Row number from 1 to 30,000. Has no meaning for prediction.                                                                               |
| **Credit Limit** (`LIMIT_BAL`)                                   | Numeric     | Feature    | Yes                 | Total credit available to the cardholder and any family cards, in NTD.                                                                    |
| **Sex** (`SEX`)                                                  | Categorical | Sensitive  | Yes                 | Recorded binary gender: `1` = Male, `2` = Female.                                                                                         |
| **Education Level** (`EDUCATION`)                                | Categorical | Sensitive  | Yes                 | `1` = Graduate school, `2` = University, `3` = High school, `4` = Others. **Codes `0`, `5` and `6` are undocumented (345 people).**       |
| **Marital Status** (`MARRIAGE`)                                  | Categorical | Sensitive  | Yes                 | `1` = Married, `2` = Single, `3` = Others. **Code `0` is undocumented (54 people).**                                                      |
| **Age** (`AGE`)                                                  | Numeric     | Sensitive  | Yes                 | Age in years (21 to 79).                                                                                                                  |
| **Repayment Status (September 2005)** (`PAY_0`)                  | Categorical | Feature    | Yes                 | `-2` = no spending that month, `-1` = paid in full on time, `0` = used revolving credit (minimum paid), `1`, `2`, `3`… = months of delay. |
| **Repayment Status (August 2005)** (`PAY_2`)                     | Categorical | Feature    | Yes                 | Same codes as `PAY_0`, for August. (There is no `PAY_1`.)                                                                                 |
| **Repayment Status (July 2005)** (`PAY_3`)                       | Categorical | Feature    | Yes                 | Same codes as `PAY_0`, for July.                                                                                                          |
| **Repayment Status (June 2005)** (`PAY_4`)                       | Categorical | Feature    | Yes                 | Same codes as `PAY_0`, for June.                                                                                                          |
| **Repayment Status (May 2005)** (`PAY_5`)                        | Categorical | Feature    | Yes                 | Same codes as `PAY_0`, for May.                                                                                                           |
| **Repayment Status (April 2005)** (`PAY_6`)                      | Categorical | Feature    | Yes                 | Same codes as `PAY_0`, for April.                                                                                                         |
| **Bill Statement (September 2005)** (`BILL_AMT1`)                | Numeric     | Feature    | Yes                 | Amount billed in September, in NTD. Negative values mean the cardholder overpaid.                                                         |
| **Bill Statement (August 2005)** (`BILL_AMT2`)                   | Numeric     | Feature    | Yes                 | Amount billed in August, in NTD (negative = overpaid).                                                                                    |
| **Bill Statement (July 2005)** (`BILL_AMT3`)                     | Numeric     | Feature    | Yes                 | Amount billed in July, in NTD (negative = overpaid).                                                                                      |
| **Bill Statement (June 2005)** (`BILL_AMT4`)                     | Numeric     | Feature    | Yes                 | Amount billed in June, in NTD (negative = overpaid).                                                                                      |
| **Bill Statement (May 2005)** (`BILL_AMT5`)                      | Numeric     | Feature    | Yes                 | Amount billed in May, in NTD (negative = overpaid).                                                                                       |
| **Bill Statement (April 2005)** (`BILL_AMT6`)                    | Numeric     | Feature    | Yes                 | Amount billed in April, in NTD (negative = overpaid).                                                                                     |
| **Previous Payment (September 2005)** (`PAY_AMT1`)               | Numeric     | Feature    | Yes                 | Amount the cardholder actually paid in September, in NTD.                                                                                 |
| **Previous Payment (August 2005)** (`PAY_AMT2`)                  | Numeric     | Feature    | Yes                 | Amount actually paid in August, in NTD.                                                                                                   |
| **Previous Payment (July 2005)** (`PAY_AMT3`)                    | Numeric     | Feature    | Yes                 | Amount actually paid in July, in NTD.                                                                                                     |
| **Previous Payment (June 2005)** (`PAY_AMT4`)                    | Numeric     | Feature    | Yes                 | Amount actually paid in June, in NTD.                                                                                                     |
| **Previous Payment (May 2005)** (`PAY_AMT5`)                     | Numeric     | Feature    | Yes                 | Amount actually paid in May, in NTD.                                                                                                      |
| **Previous Payment (April 2005)** (`PAY_AMT6`)                   | Numeric     | Feature    | Yes                 | Amount actually paid in April, in NTD.                                                                                                    |
| **Default Next Month (Oct 2005)** (`default.payment.next.month`) | Categorical | Target     | —                   | Outcome to predict: `1` = defaulted, `0` = did not.                                                                                       |

---

## Data Quirks & Common Traps

Before training a model, it helps to know five classic pitfalls built into this dataset:

1. **A row number disguised as data (`ID`):** `ID` simply counts from 1 to 30,000. If included, tree-based and distance-based models can learn the order of the rows instead of anything real.
2. **Confusing column names:** `PAY_0` is September 2005, but the next column, `PAY_2`, jumps straight to August—there is no `PAY_1`. Count months carefully when reading results.
3. **Undocumented codes:** `EDUCATION` contains 345 values that Yeh & Lien's (2009) codebook never explains (`0`: 14 people, `5`: 280, `6`: 51), and `MARRIAGE` contains 54 unexplained `0` values. They are kept as their own categories rather than treated as missing. There are no blank cells in the file.
4. **Codes that look like numbers:** In `PAY_0` to `PAY_6`, `-2` (no spending) and `0` (minimum paid) are labels, not amounts. Treating these columns as ordinary numbers misleads linear models.
5. **The accuracy trap:** Because 77.88% of people did not default, a model that predicts `0` for everyone already scores 77.88% accuracy while catching no defaulters at all.

---

## Bias, Fairness & Ethical Considerations

### Demographic differences in default rates

- **By sex:** **24.2%** of men (`SEX = 1`, 2,873 of 11,888) defaulted, compared with **20.8%** of women (`SEX = 2`, 3,763 of 18,112).
- **By marital status:** **23.5%** of married clients defaulted, compared with **20.9%** of single clients.
- **By education:** **25.2%** of high-school-educated clients defaulted, compared with **19.2%** of graduate-educated clients ([Le Quy et al., 2022](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452)).

### Proxy variables

`LIMIT_BAL` reflects the bank's own past decisions about how much credit to give people of different ages, genders and education levels. Even if you hide `SEX`, a model can partly reconstruct it through `LIMIT_BAL` and `MARRIAGE`.

### Privacy & real-world limits

- **Privacy:** These are anonymised banking records with sequential `ID` numbers and no names, national ID numbers or addresses.
- **Not for real-world decisions:** The data reflects crisis-era credit in Taiwan in 2005 and New Taiwan Dollar amounts. It must **never** be used to approve real credit or judge an individual's creditworthiness.

---

## Suggested Experiments

Try these hands-on exercises to see how imbalance, codes and proxies affect a credit model:

- **Look past accuracy:** Train **Logistic Regression** (with scaled money columns and `PAY_*` treated as categories), **Decision Trees** and **Random Forests** or **Gradient Boosted Trees**. Evaluate with **ROC-AUC**, **Precision-Recall AUC**, **F1-score**, **calibration plots** and **Equalised Odds**, not just accuracy.
- **Run a fairness audit:** Compare **Statistical Parity Difference**, **Equal Opportunity** (False Negative Rate among creditworthy clients) and **False Positive Rate** (people wrongly flagged as defaulters) across `SEX`, `MARRIAGE`, `EDUCATION` and `AGE` (under 30 vs. 30 and over).
- **Test whether hiding sex is enough:** Uncheck `SEX` and retrain. Does the gap between men and women disappear while `LIMIT_BAL` and `MARRIAGE` remain?
- **Investigate undocumented codes:** Compare how the model treats people with `EDUCATION` codes `0`, `5` and `6`, and discuss what you would need to know before using these codes in a real system.

---

## Data Preparation & Licensing

- **Preparation:** Mirrored unchanged (2,862,995 bytes, 30,000 rows, 25 columns) from the standard [`scikit-learn/credit-card-clients` (`UCI_Credit_Card.csv`)](https://huggingface.co/datasets/scikit-learn/credit-card-clients) export. This version uses the descriptive column names (`LIMIT_BAL`, `SEX`, …, `default.payment.next.month`) from the second row of Yeh's original `.xls` workbook, rather than the opaque `X1`…`X23` headers in UCI's raw `static/public/350/data.csv`. When blank cells, `NA` and `NaN` are parsed as missing, there are no missing cells.
- **License & Provenance:** Static archived dataset at [UCI ID 350](https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients) (DOI `10.24432/C55S3H`), distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`) and mirrored on Hugging Face (`cc0-1.0` / `cc-by-4.0`). It is fully redistributable with attribution (including in Apache 2.0 projects).

_The browser downloads the pinned CSV from its source when this sample is loaded. The published attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Yeh, I.-C., & Lien, C.-H. (2009).** [The Comparisons of Data Mining Techniques for the Predictive Accuracy of Probability of Default of Credit Card Clients](https://doi.org/10.1016/j.eswa.2007.12.020). _Expert Systems with Applications_, 36(2), 2473–2480. _(Original paper introducing the dataset.)_
- **Le Quy, T., Roy, A., Iosifidis, V., Zhang, W., & Ntoutsi, E. (2022).** [A Survey on Datasets for Fairness-Aware Machine Learning](https://wires.onlinelibrary.wiley.com/doi/10.1002/widm.1452). _WIREs Data Mining and Knowledge Discovery_, 12(3), e1452. [doi:10.1002/widm.1452](https://doi.org/10.1002/widm.1452). _(Reports the demographic default rates.)_
- **Hirzel, M., & Feffer, M. (2023).** [A Suite of Fairness Datasets for Tabular Classification](https://arxiv.org/abs/2308.00133). _arXiv preprint_ arXiv:2308.00133.
- **Simson, J., Fabris, A., Froehner, C., Kreuter, F., & Kern, C. (2025).** [Bias Begins with Data: The FairGround Corpus for Robust and Reproducible Research on Algorithmic Fairness](https://arxiv.org/abs/2510.22363). _arXiv preprint_ arXiv:2510.22363.
- **de Castro Vieira, J. R., Barboza, F., Cajueiro, D., & Kimura, H. (2025).** [Towards Fair AI: Mitigating Bias in Credit Decisions—A Systematic Literature Review](https://doi.org/10.3390/jrfm18050228). _Journal of Risk and Financial Management_, 18(5), 228.

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Default of Credit Card Clients (ID 350)](https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients) (Yeh, 2016; [doi:10.24432/C55S3H](https://doi.org/10.24432/C55S3H))
- [Hugging Face Hub: `scikit-learn/credit-card-clients`](https://huggingface.co/datasets/scikit-learn/credit-card-clients) (scikit-learn Contributors & Yeh, 2022) and [Upstream Raw Data (`UCI_Credit_Card.csv`)](https://huggingface.co/datasets/scikit-learn/credit-card-clients/resolve/main/UCI_Credit_Card.csv)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
