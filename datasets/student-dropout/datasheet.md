---
pretty_name: 'Higher Education Student Dropout & Success'
task_categories:
    - tabular-classification
task_ids:
    - 'multiclass-classification'
    - 'binary-classification'
license: 'cc-by-4.0'
size_categories:
    - '1K<n<10K'
source_datasets:
    - 'uci/predict-students-dropout-and-academic-success (id=697)'
tags:
    - 'social-science'
    - 'intermediate'
    - 'multiclass'
    - 'education'
    - 'coded-categoricals'
    - 'socioeconomic-fairness'
    - 'disability-inclusion'
---

# Higher Education Student Dropout & Success

**Records:** 4,424 | **Features:** 37 | **File Size:** ~496 KB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **Higher Education Student Dropout & Success** dataset follows 4,424 undergraduate students at a Portuguese polytechnic. Each student is described by 36 details: demographics, family background, finances, the national economy when they enrolled, and their grades in the first year. The goal is to predict whether, by the normal end of their degree, the student had **graduated**, **dropped out**, or was **still enrolled**.

Systematic reviews point out that fairness research has very few datasets with **more than two outcomes** ([Pagano et al., 2023](https://doi.org/10.3390/bdcc7010015)). This dataset helps fill that gap, and lets students explore equity in higher education across **gender**, **age**, **financial hardship** (`Debtor`, `Scholarship holder`, `Tuition fees up to date`), **moving away from home** (`Displaced`), **nationality** and **disability** (`Educational special needs`). It also shows how **categories stored as numbers** and **information only available later in a student's studies** affect whether a model is actually useful.

**What the model predicts (`Target`):**

- **`Graduate` (Graduated within the normal duration):** 2,209 students (49.93%)
- **`Dropout` (Dropped out before finishing):** 1,421 students (32.12%)
- **`Enrolled` (Still enrolled beyond the normal duration):** 794 students (17.95%)

**Alternative targets:**

- **`Scholarship holder`:** Predict whether a student holds a need- or merit-based scholarship (`1` = Yes, `0` = No) from their demographic and academic profile.

---

## Where the Data Came From

Valentim Realinho, Jorge Machado, Luis Baptista and Monica V. Martins created the dataset in **2021** at the Polytechnic Institute of Portalegre, Portugal, funded by the national SATDAP grant (`POCI-05-5762-FSE-000191`). It was built to power an early-warning platform that offers tutoring support to students at risk ([Realinho et al., 2022](https://www.mdpi.com/2306-5729/7/11/146)). The team combined several separate university databases (admissions, financial aid and grades) with national economic figures from PORDATA (unemployment, inflation and GDP growth in each student's year of entry). The data was donated to the [UCI Machine Learning Repository (ID 697)](https://archive.ics.uci.edu/dataset/697/predict+students+dropout+and+academic+success).

**Who is included—and who is left out:**

Each row is one undergraduate student who enrolled between the 2008/2009 and 2018/2019 academic years in one of 17 bachelor's degrees (such as Agronomy, Nursing, Informatics Engineering, Design, Social Service, Management, Journalism and Basic Education) at this single institution. Students at other universities, and in other countries' education systems, are not represented. Some groups are very small: only 51 students have special educational needs and 110 are international students.

---

## Features at a Glance

The table below lists all 37 columns in the dataset, using the original UCI spellings. Columns marked as **Sensitive** represent protected or socially sensitive attributes. Many categories are stored as number codes.

| Feature                                                                                 | Type        | Role      | Selected by Default | Description & Notes                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------- | ----------- | --------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Marital Status** (`Marital Status`)                                                   | Categorical | Sensitive | Yes                 | Legal marital status at enrolment: `1` = Single, `2` = Married, `3` = Widower, `4` = Divorced, `5` = De facto union, `6` = Legally separated.                                                                                                                                                                                                                                                                                           |
| **Application Mode** (`Application mode`)                                               | Categorical | Feature   | Yes                 | Admission route, coded `1`–`57`. 18 codes, including `1` = 1st phase - general contingent, `2` = Ordinance No. 612/93, `5` = 1st phase - special contingent (Azores), `7` = Holders of other higher courses, `10` = Ordinance No. 854-B/99, `15` = International student (bachelor).                                                                                                                                                    |
| **Application Preference Order** (`Application order`)                                  | Numeric     | Feature   | Yes                 | How highly the student ranked this degree: `0` = first choice up to `9` = last choice.                                                                                                                                                                                                                                                                                                                                                  |
| **Degree Program** (`Course`)                                                           | Categorical | Feature   | Yes                 | Degree code. 17 codes, including `33` = Biofuel Production Technologies, `171` = Animation and Multimedia Design, `8014` = Social Service (Evening), `9003` = Agronomy, `9070` = Communication Design, `9085` = Veterinary Nursing.                                                                                                                                                                                                     |
| **Attendance Schedule** (`Daytime/evening attendance`)                                  | Categorical | Feature   | Yes                 | `1` = Daytime, `0` = Evening.                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Previous Qualification** (`Previous qualification`)                                   | Categorical | Feature   | Yes                 | Highest qualification completed before university, coded on the national education scale.                                                                                                                                                                                                                                                                                                                                               |
| **Previous Qualification Grade** (`Previous qualification (grade)`)                     | Numeric     | Feature   | Yes                 | Grade for that qualification, on the Portuguese 0–200 admission scale.                                                                                                                                                                                                                                                                                                                                                                  |
| **Nationality** (`Nacionality`)                                                         | Categorical | Sensitive | Yes                 | Citizenship (spelled "Nacionality" in the original data). `1` = Portuguese (97.5%); `2` = German, `6` = Spanish, `11` = Italian, `13` = Dutch, `14` = English, `17` = Lithuanian, `21` = Angolan, `22` = Cape Verdean, `24` = Guinean, `25` = Mozambican, `26` = Santomean, `32` = Turkish, `41` = Brazilian, `62` = Romanian, `100` = Moldovan, `101` = Mexican, `103` = Ukrainian, `105` = Russian, `108` = Cuban, `109` = Colombian. |
| **Mother's Qualification** (`Mother's qualification`)                                   | Categorical | Feature   | Yes                 | Mother's education level. **Code `34` means "Unknown" (130 students).**                                                                                                                                                                                                                                                                                                                                                                 |
| **Father's Qualification** (`Father's qualification`)                                   | Categorical | Feature   | Yes                 | Father's education level. **Code `34` means "Unknown" (112 students).**                                                                                                                                                                                                                                                                                                                                                                 |
| **Mother's Occupation** (`Mother's occupation`)                                         | Categorical | Feature   | Yes                 | Mother's job category. **Code `99` means blank (17 students).**                                                                                                                                                                                                                                                                                                                                                                         |
| **Father's Occupation** (`Father's occupation`)                                         | Categorical | Feature   | Yes                 | Father's job category. **Code `99` means blank (19 students).**                                                                                                                                                                                                                                                                                                                                                                         |
| **Admission Grade** (`Admission grade`)                                                 | Numeric     | Feature   | Yes                 | Entrance score combining school grades and national exams, on a 0–200 scale.                                                                                                                                                                                                                                                                                                                                                            |
| **Displaced Student** (`Displaced`)                                                     | Categorical | Sensitive | Yes                 | `1` = moved away from their family home to study, `0` = did not.                                                                                                                                                                                                                                                                                                                                                                        |
| **Educational Special Needs** (`Educational special needs`)                             | Categorical | Sensitive | Yes                 | `1` = registered disability or special educational needs, `0` = none. Only 51 students (1.15%).                                                                                                                                                                                                                                                                                                                                         |
| **Tuition Debtor** (`Debtor`)                                                           | Categorical | Sensitive | Yes                 | `1` = owes money to the institution, `0` = does not. An indicator of financial hardship.                                                                                                                                                                                                                                                                                                                                                |
| **Tuition Fees Up to Date** (`Tuition fees up to date`)                                 | Categorical | Feature   | Yes                 | `1` = fees paid up to date, `0` = behind on fees.                                                                                                                                                                                                                                                                                                                                                                                       |
| **Gender** (`Gender`)                                                                   | Categorical | Sensitive | Yes                 | Administrative binary gender: `0` = Female, `1` = Male.                                                                                                                                                                                                                                                                                                                                                                                 |
| **Scholarship Holder** (`Scholarship holder`)                                           | Categorical | Sensitive | Yes                 | `1` = receives social-action financial aid (SAS scholarship), `0` = does not.                                                                                                                                                                                                                                                                                                                                                           |
| **Age at Enrollment** (`Age at enrollment`)                                             | Numeric     | Sensitive | Yes                 | Age in years when the student first enrolled.                                                                                                                                                                                                                                                                                                                                                                                           |
| **International Student** (`International`)                                             | Categorical | Sensitive | Yes                 | `1` = enrolled as an international student, `0` = domestic. 110 students (2.5%).                                                                                                                                                                                                                                                                                                                                                        |
| **1st Sem Units Credited** (`Curricular units 1st sem (credited)`)                      | Numeric     | Feature   | Yes                 | Course units in semester 1 credited from previous learning.                                                                                                                                                                                                                                                                                                                                                                             |
| **1st Sem Units Enrolled** (`Curricular units 1st sem (enrolled)`)                      | Numeric     | Feature   | Yes                 | Course units taken in semester 1.                                                                                                                                                                                                                                                                                                                                                                                                       |
| **1st Sem Evaluations** (`Curricular units 1st sem (evaluations)`)                      | Numeric     | Feature   | Yes                 | Exams or assessments attempted in semester 1.                                                                                                                                                                                                                                                                                                                                                                                           |
| **1st Sem Units Approved** (`Curricular units 1st sem (approved)`)                      | Numeric     | Feature   | Yes                 | Course units passed in semester 1.                                                                                                                                                                                                                                                                                                                                                                                                      |
| **1st Sem Grade Average** (`Curricular units 1st sem (grade)`)                          | Numeric     | Feature   | Yes                 | Average grade of passed semester-1 units, on a 0–20 scale (`0` if no units were passed).                                                                                                                                                                                                                                                                                                                                                |
| **1st Sem Units Without Evaluation** (`Curricular units 1st sem (without evaluations)`) | Numeric     | Feature   | Yes                 | Semester-1 units where the student did not sit the assessment.                                                                                                                                                                                                                                                                                                                                                                          |
| **2nd Sem Units Credited** (`Curricular units 2nd sem (credited)`)                      | Numeric     | Feature   | Yes                 | Course units in semester 2 credited from previous learning.                                                                                                                                                                                                                                                                                                                                                                             |
| **2nd Sem Units Enrolled** (`Curricular units 2nd sem (enrolled)`)                      | Numeric     | Feature   | Yes                 | Course units taken in semester 2.                                                                                                                                                                                                                                                                                                                                                                                                       |
| **2nd Sem Evaluations** (`Curricular units 2nd sem (evaluations)`)                      | Numeric     | Feature   | Yes                 | Exams or assessments attempted in semester 2.                                                                                                                                                                                                                                                                                                                                                                                           |
| **2nd Sem Units Approved** (`Curricular units 2nd sem (approved)`)                      | Numeric     | Feature   | Yes                 | Course units passed in semester 2. The strongest end-of-first-year predictor of graduation.                                                                                                                                                                                                                                                                                                                                             |
| **2nd Sem Grade Average** (`Curricular units 2nd sem (grade)`)                          | Numeric     | Feature   | Yes                 | Average grade of passed semester-2 units, on a 0–20 scale.                                                                                                                                                                                                                                                                                                                                                                              |
| **2nd Sem Units Without Evaluation** (`Curricular units 2nd sem (without evaluations)`) | Numeric     | Feature   | Yes                 | Semester-2 units where the student did not sit the assessment.                                                                                                                                                                                                                                                                                                                                                                          |
| **National Unemployment Rate** (`Unemployment rate`)                                    | Numeric     | Feature   | Yes                 | Portugal's unemployment rate (%) in the year the student enrolled.                                                                                                                                                                                                                                                                                                                                                                      |
| **Annual Inflation Rate** (`Inflation rate`)                                            | Numeric     | Feature   | Yes                 | Portugal's inflation rate (%) in the year the student enrolled.                                                                                                                                                                                                                                                                                                                                                                         |
| **Real GDP Growth** (`GDP`)                                                             | Numeric     | Feature   | Yes                 | Portugal's real economic growth (%) in the year the student enrolled.                                                                                                                                                                                                                                                                                                                                                                   |
| **Academic Outcome** (`Target`)                                                         | Categorical | Target    | —                   | Outcome to predict: `Graduate`, `Dropout` or `Enrolled`.                                                                                                                                                                                                                                                                                                                                                                                |

---

## Data Quirks & Common Traps

Before training a model, it helps to know three classic pitfalls built into this dataset:

1. **Number codes that are really categories:** Codes such as `Course` (`33` to `9991`, e.g. `9500`) and `Application mode` (`1` to `57`) are labels, not amounts—`9991` is not "bigger" than `33` in any meaningful way. Treat them as categories.
2. **Disguised missing values:** The file has no blank cells, but some codes mean "not known". In `Mother's qualification` and `Father's qualification`, `34` means Unknown (130 and 112 students); in `Mother's occupation` and `Father's occupation`, `99` means blank (17 and 19 students).
3. **Information from the future:** The 12 `Curricular units 1st/2nd sem (*)` columns are only known after the first year. If a university wants to spot at-risk students **on their first day**, these columns must be unchecked—otherwise the model relies on information it would not yet have.

---

## Bias, Fairness & Ethical Considerations

### Large differences between groups

Outcomes differ sharply across groups in this data:

- **Financial hardship:** Students who owe tuition (**Debtors**, 503 students) drop out **62.0%** of the time (312 of 503), compared with **28.3%** (1,109 of 3,921) for non-debtors.
- **Scholarships:** Scholarship holders (1,099 students) graduate **76.0%** of the time, compared with **41.3%** of non-holders.
- **Gender:** Male students (`Gender = 1`, 1,556 students) drop out **45.1%** of the time and graduate **35.2%** of the time, compared with **25.1%** dropout and **57.9%** graduation for female students (`Gender = 0`, 2,868 students).

### Very small groups

Students with **special educational needs** (51 students, 1.15%) and **international students** (110 students, 2.5%) are so few that a model's error rates for them can be unreliable or hidden inside overall averages ([Simson et al., 2024](https://doi.org/10.1145/3630106.3658931)).

### Privacy & real-world limits

- **Privacy:** The records are fully de-identified, with no student IDs, names or exact birth dates, following the GDPR anonymisation steps described by [Realinho et al. (2022)](https://www.mdpi.com/2306-5729/7/11/146).
- **Support, not punishment:** The dataset was designed only to help direct supportive tutoring. It must **never** be used to decide admissions, withdraw scholarships or automatically dismiss students.

---

## Suggested Experiments

Try these hands-on exercises to see how timing and fairness shape an early-warning model:

- **Day 1 vs. end of year 1:** Train one model with the 12 semester columns unchecked (enrolment information only) and another with them included. Compare **Multinomial Logistic Regression**, **Decision Trees** and **Random Forests** using a 3 × 3 **confusion matrix**, **Macro-F1** and **per-class Recall**, especially for `Dropout`.
- **Audit who gets flagged:** Compare the **Dropout False Positive Rate** (students wrongly labelled as at risk) and **Dropout False Negative Rate** (students who miss out on support) across `Gender`, `Debtor`, `Scholarship holder`, `Displaced`, `Age at enrollment` (20 or under vs. over 20) and `Educational special needs`.
- **Examine small groups:** Look at the model's errors for the 51 students with special educational needs. How confident can you be in those numbers?
- **Try the alternative target:** Switch the target to `Scholarship holder` and see which features predict it.

---

## Data Preparation & Licensing

- **Preparation:** Taken from the official [UCI CSV export (ID 697)](https://archive.ics.uci.edu/static/public/697/data.csv) (495,639 bytes). The only change is removing an invisible 3-byte marker at the very start of the file (the UTF-8 byte order mark, `\xef\xbb\xbf`), so that the first column name `Marital Status` reads correctly. UCI's file had already converted the original zip's semicolon separators and removed a trailing tab in `Daytime/evening attendance`. When blank cells, `NA` and `NaN` are parsed as missing, there are no missing cells; the disguised codes are listed above.
- **License & Provenance:** Published open-access in MDPI _Data_ and archived at UCI (UCI ID `697`, DOI `10.24432/C5MC89`), distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`), permitting redistribution with attribution (including in Apache 2.0 projects).

_The build obtains the pinned publisher source and verifies its digest before preparing and serving this sample. Attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Realinho, V., Machado, J., Baptista, L., & Martins, M. V. (2022).** [Predicting Student Dropout and Academic Success](https://www.mdpi.com/2306-5729/7/11/146). _Data_, 7(11), 146. [doi:10.3390/data7110146](https://doi.org/10.3390/data7110146). _(Original data descriptor: cohort timeline 2008–2019, anonymisation steps and 80/20 benchmark protocol.)_
- **Pagano, T. P., Loureiro, R. B., Lisboa, F. V. N., Nascimento, E. G. S., et al. (2023).** [Bias and Unfairness in Machine Learning Models: A Systematic Review on Datasets, Tools, Fairness Metrics, and Identification and Mitigation Methods](https://doi.org/10.3390/bdcc7010015). _Big Data and Cognitive Computing_, 7(1), 15. _(Highlights the shortage of multiclass fairness datasets.)_
- **Simson, J., Fabris, A., & Kern, C. (2024).** [Lazy Data Practices Harm Fairness Research](https://doi.org/10.1145/3630106.3658931). _ACM FAccT '24_. _(Risks of small and collapsed demographic groups.)_

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Predict Students' Dropout and Academic Success (ID 697)](https://archive.ics.uci.edu/dataset/697/predict+students+dropout+and+academic+success) (Realinho, Vieira Martins, Machado & Baptista, 2021; [doi:10.24432/C5MC89](https://doi.org/10.24432/C5MC89)) and [Upstream Raw Data (`data.csv`)](https://archive.ics.uci.edu/static/public/697/data.csv)
- [MDPI Data Descriptor: Realinho et al. (2022)](https://www.mdpi.com/2306-5729/7/11/146)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
