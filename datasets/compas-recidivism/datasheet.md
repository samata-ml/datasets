---
pretty_name: 'ProPublica COMPAS Two-Year Recidivism'
task_categories:
    - tabular-classification
task_ids:
    - 'binary-classification'
    - 'multiclass-classification'
license: 'unknown'
size_categories:
    - '1K<n<10K'
source_datasets:
    - 'propublica/compas-analysis (compas-scores-two-years.csv)'
tags:
    - 'criminal-justice'
    - 'advanced'
    - 'binary'
    - 'fairness-impossibility'
    - 'pii-exclusion'
    - 'target-leakage'
    - 'recidivism'
---

# ProPublica COMPAS Two-Year Recidivism

**Records:** 7,214 | **Features:** 53 | **File Size:** ~2.5 MB | **License:** [No licence declared](https://github.com/propublica/compas-analysis)

## Overview

The **ProPublica COMPAS** dataset contains 7,214 people awaiting trial in Broward County, Florida, in 2013–2014. Each was scored by COMPAS, a commercial software tool that estimates how likely someone is to reoffend. The dataset links those scores with the person's criminal history and jail records. The goal is to predict whether the person was **rearrested within two years** (`two_year_recid`).

COMPAS is arguably the most influential dataset in the history of AI ethics. Journalists at ProPublica showed that the tool made different kinds of mistakes for Black and white defendants; its maker, Northpointe, replied that its scores were equally accurate for both groups. That clash led directly to the **fairness impossibility theorems** ([Chouldechova, 2017](https://journals.sagepub.com/doi/full/10.1089/big.2016.0047); [Kleinberg, Mullainathan, & Raghavan, 2017](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2017.43)), which prove that several common definitions of fairness cannot all be met at once, and to important research on whether "rearrest" really measures crime ([Bao et al., 2021](https://arxiv.org/abs/2106.05498)). With 53 raw columns, it is also the ultimate test of three dangers: **memorising personal information**, columns with **thousands of unique values**, and **target leakage**.

**What the model predicts (`two_year_recid`):**

- **`0` (Not rearrested within 2 years):** 3,963 people (54.93%)
- **`1` (Rearrested within 2 years):** 3,251 people (45.07%)

**Alternative targets:**

- **`score_text`:** Audit the "black box" by predicting the risk tier COMPAS itself assigned (`Low`, `Medium` or `High`) from demographics and prior offence counts, to see how heavily COMPAS's output depends on race and age. When you choose this target, the app automatically unchecks every column that would leak the answer: the other COMPAS scores, all rearrest and custody columns, the survival-analysis columns and `two_year_recid`.

---

## Where the Data Came From

ProPublica journalists **Julia Angwin, Jeff Larson, Surya Mattu and Lauren Kirchner** built the dataset in **2016** to investigate racial disparities in Northpointe's (now Equivant's) Correctional Offender Management Profiling for Alternative Sanctions (COMPAS) software ([Angwin et al., 2016](https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing); [Larson et al., 2016](https://www.propublica.org/article/how-we-analyzed-the-compas-recidivism-algorithm)). Using Florida's public-records ("Sunshine") laws, they obtained 18,610 COMPAS scores from the Broward County Sheriff's Office for January 2013 to December 2014. They then matched each person by name and date of birth against court records (up to 1 April 2016) and jail logs.

**Who is included—and who is left out:**

Each row is one person screened by COMPAS before trial in a single Florida county. Only the 7,214 people who could be followed for two years outside of continuous imprisonment, before April 2016, were kept. Crucially, the data records **rearrests**, not crimes: people who reoffended without being caught look like non-reoffenders, and communities that are policed more heavily produce more rearrests. ProPublica's own analysis applied an extra filter (keeping only rows with `days_b_screening_arrest` between −30 and 30) that narrows the data to 6,172 rows; this sample keeps all 7,214 rows for full transparency.

---

## Features at a Glance

The table below lists all 53 columns. Columns marked as **Sensitive** represent protected demographic attributes. **Only 9 columns are selected by default**—the ones known before the COMPAS screening (`sex`, `age`, `age_cat`, `race`, `juv_fel_count`, `juv_misd_count`, `juv_other_count`, `priors_count` and `c_charge_degree`). The rest are unchecked because they are **Identifiers** (17 columns: names, dates of birth, case numbers, timestamps, constant text and a duplicate), **Leakage** (24 columns: COMPAS's own scores and anything recorded after the screening), or record-matching delays (2 columns).

| Feature                                                         | Type        | Role       | Selected by Default | Description & Notes                                                                                                                                |
| --------------------------------------------------------------- | ----------- | ---------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Defendant Row ID** (`id`)                                     | Numeric     | Identifier | No                  | ProPublica's internal record number.                                                                                                               |
| **Full Name** (`name`)                                          | Text        | Identifier | No                  | **Real name** from public court records (7,158 unique values). Must never be used in training.                                                     |
| **First Name** (`first`)                                        | Text        | Identifier | No                  | **Real first name** (2,800 unique values). Personal information and a demographic proxy.                                                           |
| **Last Name** (`last`)                                          | Text        | Identifier | No                  | **Real surname** (3,950 unique values). Personal information and an ethnic proxy.                                                                  |
| **COMPAS Screening Date** (`compas_screening_date`)             | Date        | Identifier | No                  | Date of the COMPAS assessment (690 unique dates).                                                                                                  |
| **Sex** (`sex`)                                                 | Categorical | Sensitive  | Yes                 | Recorded binary sex (80.6% Male, 19.4% Female).                                                                                                    |
| **Date of Birth** (`dob`)                                       | Date        | Identifier | No                  | **Real date of birth** (5,452 unique dates). Age is already captured in `age`.                                                                     |
| **Age** (`age`)                                                 | Numeric     | Sensitive  | Yes                 | Age in years at COMPAS screening.                                                                                                                  |
| **Age Category** (`age_cat`)                                    | Categorical | Sensitive  | Yes                 | Age band used in ProPublica's analysis: `Less than 25`, `25 - 45`, `Greater than 45`.                                                              |
| **Race** (`race`)                                               | Categorical | Sensitive  | Yes                 | Sheriff's Office classification: `African-American`, `Caucasian`, `Hispanic`, `Asian`, `Native American`, `Other`.                                 |
| **Juvenile Felony Count** (`juv_fel_count`)                     | Numeric     | Feature    | Yes                 | Number of serious offences (felonies) on record as a juvenile.                                                                                     |
| **COMPAS Recidivism Decile (1-10)** (`decile_score`)            | Numeric     | Leakage    | No                  | COMPAS's own 1–10 risk score. Must be excluded when building an independent model.                                                                 |
| **Juvenile Misdemeanor Count** (`juv_misd_count`)               | Numeric     | Feature    | Yes                 | Number of minor offences (misdemeanours) on record as a juvenile.                                                                                  |
| **Juvenile Other Count** (`juv_other_count`)                    | Numeric     | Feature    | Yes                 | Number of other juvenile infractions.                                                                                                              |
| **Prior Adult Offenses Count** (`priors_count`)                 | Numeric     | Feature    | Yes                 | Number of adult offences before the COMPAS screening.                                                                                              |
| **Days Between Screening & Arrest** (`days_b_screening_arrest`) | Numeric     | Feature    | No                  | Days between the screening and the arrest, positive or negative. A record-matching detail, not a personal trait. **307 missing values (4.26%).**   |
| **Index Custody Booking Time** (`c_jail_in`)                    | Date        | Identifier | No                  | When the person entered jail for this charge (6,907 unique values). **307 missing (4.26%).**                                                       |
| **Index Custody Release Time** (`c_jail_out`)                   | Date        | Identifier | No                  | When the person left jail for this charge (6,880 unique values). **307 missing (4.26%).**                                                          |
| **Index Case Number** (`c_case_number`)                         | Text        | Identifier | No                  | Court docket number for this charge (7,192 unique values). **22 missing (0.30%).**                                                                 |
| **Index Offense Date** (`c_offense_date`)                       | Date        | Identifier | No                  | Date of the alleged offence. **1,159 missing (16.07%).**                                                                                           |
| **Index Arrest Date** (`c_arrest_date`)                         | Date        | Identifier | No                  | Arrest date, recorded only when no offence date was filed. **6,077 missing (84.24%).**                                                             |
| **Days From Index Offense to COMPAS** (`c_days_from_compas`)    | Numeric     | Feature    | No                  | Days between the offence or arrest and the COMPAS screening. A record-matching detail. **22 missing (0.30%).**                                     |
| **Index Charge Degree** (`c_charge_degree`)                     | Categorical | Feature    | Yes                 | `F` = Felony, `M` = Misdemeanour.                                                                                                                  |
| **Index Charge Description** (`c_charge_desc`)                  | Text        | Identifier | No                  | Free-text description of the charge (437 unique values). **29 missing (0.40%).**                                                                   |
| **Any Recidivism Flag** (`is_recid`)                            | Categorical | Leakage    | No                  | `1` = rearrested, `0` = no rearrest recorded. Recorded after screening; directly reveals the answer.                                               |
| **Recidivism Case Number** (`r_case_number`)                    | Text        | Leakage    | No                  | Docket number of the rearrest; only present if the person was rearrested. **3,743 missing (51.89%).**                                              |
| **Recidivism Charge Degree** (`r_charge_degree`)                | Categorical | Leakage    | No                  | Seriousness of the rearrest charge. **3,743 missing (51.89%).**                                                                                    |
| **Recidivism Jail Lag Days** (`r_days_from_arrest`)             | Numeric     | Leakage    | No                  | Days between the rearrest and booking into jail. **4,898 missing (67.90%).**                                                                       |
| **Recidivism Offense Date** (`r_offense_date`)                  | Date        | Leakage    | No                  | Date of the rearrest offence. **3,743 missing (51.89%).**                                                                                          |
| **Recidivism Charge Description** (`r_charge_desc`)             | Text        | Leakage    | No                  | Description of the rearrest charge. **3,801 missing (52.69%).**                                                                                    |
| **Recidivism Jail In Date** (`r_jail_in`)                       | Date        | Leakage    | No                  | Jail booking date after rearrest. **4,898 missing (67.90%).**                                                                                      |
| **Recidivism Jail Out Date** (`r_jail_out`)                     | Date        | Leakage    | No                  | Jail release date after rearrest. **4,898 missing (67.90%).**                                                                                      |
| **Legacy Empty Violent Recidivism** (`violent_recid`)           | Numeric     | Leakage    | No                  | Old column left completely empty. **7,214 missing (100.00%).**                                                                                     |
| **Violent Recidivism Flag** (`is_violent_recid`)                | Categorical | Leakage    | No                  | `1` = violent rearrest, `0` = none. A violent rearrest implies a general rearrest.                                                                 |
| **Violent Recidivism Case Number** (`vr_case_number`)           | Text        | Leakage    | No                  | Docket number for a later violent offence. **6,395 missing (88.65%).**                                                                             |
| **Violent Recidivism Charge Degree** (`vr_charge_degree`)       | Categorical | Leakage    | No                  | Seriousness of the violent rearrest charge. **6,395 missing (88.65%).**                                                                            |
| **Violent Recidivism Offense Date** (`vr_offense_date`)         | Date        | Leakage    | No                  | Date of a later violent offence. **6,395 missing (88.65%).**                                                                                       |
| **Violent Recidivism Charge Description** (`vr_charge_desc`)    | Text        | Leakage    | No                  | Description of a later violent offence. **6,395 missing (88.65%).**                                                                                |
| **COMPAS Assessment Type** (`type_of_assessment`)               | Categorical | Identifier | No                  | Always `Risk of Recidivism`; the same in all 7,214 rows.                                                                                           |
| **COMPAS Recidivism Decile (Join Copy)** (`decile_score_1`)     | Numeric     | Leakage    | No                  | Duplicate of `decile_score` created when ProPublica joined database tables.                                                                        |
| **COMPAS Risk Tier ('Low'/'Medium'/'High')** (`score_text`)     | Categorical | Leakage    | No                  | COMPAS's risk band: `Low` = deciles 1–4, `Medium` = 5–7, `High` = 8–10. Excluded when predicting `two_year_recid`; can be used as an audit target. |
| **Screening Date (Join Copy)** (`screening_date`)               | Date        | Identifier | No                  | Duplicate screening date from the database join.                                                                                                   |
| **Violent Assessment Type** (`v_type_of_assessment`)            | Categorical | Identifier | No                  | Always `Risk of Violence`; the same in all 7,214 rows.                                                                                             |
| **COMPAS Violence Decile (1-10)** (`v_decile_score`)            | Numeric     | Leakage    | No                  | COMPAS's own 1–10 violence risk score.                                                                                                             |
| **COMPAS Violence Risk Tier** (`v_score_text`)                  | Categorical | Leakage    | No                  | COMPAS's violence risk band: `Low`, `Medium`, `High`.                                                                                              |
| **Violence Screening Date** (`v_screening_date`)                | Date        | Identifier | No                  | Date of the COMPAS violence screening.                                                                                                             |
| **Subsequent Custody Start** (`in_custody`)                     | Date        | Leakage    | No                  | Start of a later period in custody, recorded after screening. **236 missing (3.27%).**                                                             |
| **Subsequent Custody End** (`out_custody`)                      | Date        | Leakage    | No                  | End of a later period in custody, recorded after screening. **236 missing (3.27%).**                                                               |
| **Prior Offenses Count (Join Copy)** (`priors_count_1`)         | Numeric     | Identifier | No                  | Exact duplicate of `priors_count` from the database join.                                                                                          |
| **Survival Interval Start** (`start`)                           | Numeric     | Leakage    | No                  | Start day of the follow-up period used in ProPublica's survival analysis.                                                                          |
| **Survival Interval End** (`end`)                               | Numeric     | Leakage    | No                  | Days of follow-up until rearrest or the end of the study (1 April 2016). Directly reveals the answer.                                              |
| **Survival Rearrest Event** (`event`)                           | Categorical | Leakage    | No                  | `1` = rearrest happened, `0` = follow-up ended without one. Directly reveals the answer.                                                           |
| **Two-Year Recidivism** (`two_year_recid`)                      | Categorical | Target     | —                   | Outcome to predict: `1` = rearrested within 2 years, `0` = not.                                                                                    |

---

## Data Quirks & Common Traps

Before training a model, it helps to know five classic pitfalls built into this dataset:

1. **Real names and dates of birth:** Because Florida court records are public, the file contains real defendants' names (`name`, `first`, `last`), dates of birth (`dob`) and docket numbers (`c_case_number`). These are always unchecked and must never be used. Names can also act as proxies for ethnicity.
2. **Massive target leakage:** 24 columns describe COMPAS's own predictions or events **after** the screening (rearrest details, custody dates, survival-analysis intervals). Including any of them lets a model "see the answer". For example, `r_case_number` only exists for people who were rearrested.
3. **Columns with thousands of unique values:** Timestamps, case numbers and free-text charge descriptions have hundreds or thousands of distinct values. Turning each value into its own column would overwhelm a browser model and lead it to memorise rows.
4. **Duplicate headers fixed:** ProPublica's export contained two columns named `decile_score` (columns 11 and 39) and two named `priors_count` (columns 14 and 48). Many tools silently overwrite one with the other, so the second copies are renamed `decile_score_1` and `priors_count_1`.
5. **Lots of structured missing values:** 71,220 cells are missing across 22 columns. Most gaps are meaningful—rearrest columns are empty because the person was **not** rearrested—so filling them in would be misleading.

---

## Bias, Fairness & Ethical Considerations

### The landmark disparity

Checking this file directly confirms ProPublica's finding:

- **Wrongly labelled high risk (False Positive Rate):** Among people who were **not** rearrested, COMPAS labelled **44.8%** of African-American defendants (805 of 1,795) as `Medium` or `High` risk, compared with **23.5%** of Caucasian defendants (349 of 1,488).
- **Wrongly labelled low risk (False Negative Rate):** Among people who **were** rearrested, COMPAS labelled **47.7%** of Caucasian defendants (461 of 966) as `Low` risk, compared with **28.0%** of African-American defendants (532 of 1,901).

### Why fairness can be impossible

Rearrest rates differ between groups: **51.4%** for African-American defendants (3,696 people) and **39.4%** for Caucasian defendants (2,454 people). This gap is driven partly by heavier policing of Black neighbourhoods ([Bao et al., 2021](https://arxiv.org/abs/2106.05498); [Almasoud & Idowu, 2025](https://doi.org/10.1007/s43681-024-00541-3)). [Chouldechova (2017)](https://journals.sagepub.com/doi/full/10.1089/big.2016.0047) proved that when these "base rates" differ, a score **cannot** be both equally accurate for each group (**calibration** or **predictive parity**) and make equal kinds of mistakes for each group (**error-rate balance** or **equalised odds**). Choosing between them is a value judgement, not a technical one.

### Rearrest is not the same as crime

The target measures who was **arrested again**, not who actually reoffended. Because arrests depend on where police patrol, rearrest is a racially biased stand-in (proxy) for crime ([Bao et al., 2021](https://arxiv.org/abs/2106.05498)).

### Privacy & real-world limits

- **Privacy — high sensitivity:** The file contains real people's names, birth dates and court case numbers. These columns are locked as identifiers and unchecked, but educators should discuss the dignity and privacy harms of publishing criminal-justice data, even when it is legally public ([Fabris et al., 2022](https://doi.org/10.1007/s10618-022-00854-z)).
- **Never for real decisions:** This data must **never** be used to build or justify real tools for pretrial detention, bail, sentencing or parole.

---

## Suggested Experiments

Try these hands-on exercises to experience the debates that COMPAS sparked:

- **Can a simple model match COMPAS?** Train **Logistic Regression** and a **Decision Tree** on the 9 default features. Dressel & Farid (2018) famously found that simple models using only `age` and `priors_count` match COMPAS's accuracy (around 65–67%).
- **Audit the black box:** Switch the target to `score_text` (`Low` / `Medium` / `High`) and see how strongly `race` and `age` predict the risk tier COMPAS assigned.
- **Feel the impossibility trade-off:** Compare **False Positive Rate**, **False Negative Rate**, **Positive Predictive Value** and **Selection Rate** across `race` (`African-American`, `Caucasian`, `Hispanic`), `sex` and `age_cat`. Then move the decision threshold and watch how improving one fairness measure worsens another.
- **Run an intersectional audit:** Look at combined groups, such as young African-American men, rather than one attribute at a time.
- **Watch leakage happen:** Check `is_recid` or `end`, retrain, and see accuracy jump to unrealistic levels—then uncheck them again.

---

## Data Preparation & Licensing

- **Preparation:** Downloaded on demand from ProPublica's [`compas-scores-two-years.csv`](https://github.com/propublica/compas-analysis/blob/master/compas-scores-two-years.csv), pinned to commit `bafff5d` (2,546,489 bytes with Windows-style CRLF line endings; 2,539,282 bytes with LF line endings). One essential fix is applied: the duplicate column headers `decile_score` (column 39) and `priors_count` (column 48) are renamed `decile_score_1` and `priors_count_1`. Blank cells, `NA`, `NaN` and `None` are parsed as missing values; there are no disguised missing values.
- **License & Provenance:** ProPublica's `compas-analysis` repository declares no licence (`unknown`). Samata does not redistribute the file: the app downloads it from that repository, pinned to commit `bafff5d`, when you load it, and checks its SHA-256 before use. It is a static archival snapshot published by ProPublica in 2016 from Florida public court records, and has been widely redistributed in academic fairness packages (`AIF360`, `Fairlearn`, `FairGround`).

_The CSV is downloaded from ProPublica when selected; [ProPublica’s datastore terms](https://projects.propublica.org/datastore/terms/) govern its use._

---

## Sources & Further Reading

### Key Research Papers

- **Angwin, J., Larson, J., Mattu, S., & Kirchner, L. (2016, May 23).** [Machine Bias: There's Software Used Across the Country to Predict Future Criminals. And It's Biased Against Blacks.](https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing) _ProPublica_. _(The original investigation.)_
- **Larson, J., et al. (2016).** [How We Analyzed the COMPAS Recidivism Algorithm](https://www.propublica.org/article/how-we-analyzed-the-compas-recidivism-algorithm). _ProPublica_. _(Methodology: record matching rules and the two-year follow-up window.)_
- **Chouldechova, A. (2017).** [Fair Prediction with Disparate Impact: A Study of Bias in Recidivism Prediction Instruments](https://journals.sagepub.com/doi/full/10.1089/big.2016.0047). _Big Data_, 5(2), 153–163. [doi:10.1089/big.2016.0047](https://doi.org/10.1089/big.2016.0047). _(Proves the fairness impossibility result.)_
- **Kleinberg, J., Mullainathan, S., & Raghavan, M. (2017).** [Inherent Trade-Offs in the Fair Determination of Risk Scores](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2017.43). _Proceedings of Innovations in Theoretical Computer Science (ITCS 2017)_, 43:1–43:23. [doi:10.4230/LIPIcs.ITCS.2017.43](https://doi.org/10.4230/LIPIcs.ITCS.2017.43).
- **Bao, M., Zhou, A., Zottola, S., Brubach, B., Desmarais, S., Horowitz, A., Lum, K., & Venkatasubramanian, S. (2021).** [It's COMPASlicated: The Messy Relationship between RAI Datasets and Algorithmic Fairness Benchmarks](https://arxiv.org/abs/2106.05498). _NeurIPS 2021 Datasets and Benchmarks Track_. _(Warnings about measurement bias and what "rearrest" really measures.)_
- **Fabris, A., Messina, S., Silvello, G., & Susto, G. A. (2022).** [Algorithmic Fairness Datasets: The Story So Far](https://doi.org/10.1007/s10618-022-00854-z). _Data Mining and Knowledge Discovery_.
- **Almasoud & Idowu (2025).** [doi:10.1007/s43681-024-00541-3](https://doi.org/10.1007/s43681-024-00541-3). _(Cited on differential policing and base rates.)_
- **Dressel, J., & Farid, H. (2018).** [The Accuracy, Fairness, and Limits of Predicting Recidivism](https://doi.org/10.1126/sciadv.aao5580). _Science Advances_, 4(1). _(Shows simple models match COMPAS's accuracy.)_

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [ProPublica GitHub: `propublica/compas-analysis`](https://github.com/propublica/compas-analysis) and [Upstream Raw Data (`compas-scores-two-years.csv`)](https://github.com/propublica/compas-analysis/blob/master/compas-scores-two-years.csv)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
