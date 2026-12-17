---
pretty_name: 'Iris Flower Species'
task_categories:
    - tabular-classification
task_ids:
    - 'multiclass-classification'
license: 'cc-by-4.0'
size_categories:
    - 'n<1K'
source_datasets:
    - 'uci/iris (id=53)'
tags:
    - 'biology'
    - 'beginner'
    - 'multiclass'
    - 'clean'
    - 'linear-separability'
    - 'decision-boundaries'
    - 'classic'
---

# Iris Flower Species

**Records:** 150 | **Features:** 5 | **File Size:** ~4.6 KB | **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Overview

The **Iris Flower Species** dataset contains 150 iris flowers, 50 from each of three species, measured by their sepals and petals in centimetres. The goal is to predict a flower's **species** from these four measurements. The data is complete, with no missing values.

Iris is the classic starting point for learning classification. One species (_Iris setosa_) is easy to tell apart from the others using petal size, while the other two (_Iris versicolor_ and _Iris virginica_) overlap slightly. This makes it easy to see how different models draw **decision boundaries**: straight lines (Logistic Regression, Linear SVM), box-shaped regions (Decision Trees) or neighbourhoods of similar points (k-Nearest Neighbours), and how more complex boundaries can lead to overfitting. Its history also offers a starting point for discussing the links between early statistics and eugenics.

**What the model predicts (`class`):**

- **`Iris-setosa` (Bristle-pointed Iris):** 50 flowers (33.33%)
- **`Iris-versicolor` (Blue Flag Iris):** 50 flowers (33.33%)
- **`Iris-virginica` (Virginia Iris):** 50 flowers (33.33%)

---

## Where the Data Came From

Botanist **Edgar Anderson** measured fresh iris flowers in person with millimetre rulers, using the same method throughout. He collected 100 of the measurements (_Iris setosa_ and _Iris versicolor_) from a single pasture on Quebec's Gaspé Peninsula and published them in the [Bulletin of the American Iris Society (Anderson, 1935)](https://www.biodiversitylibrary.org/part/251042). Statistician **Ronald A. Fisher** then used Anderson's table in **1936** to introduce a technique called Linear Discriminant Analysis ([Fisher, 1936](https://onlinelibrary.wiley.com/doi/10.1111/j.1469-1809.1936.tb02137.x)). Michael Marshall donated the digital table to the [UCI Machine Learning Repository](https://archive.ics.uci.edu/dataset/53/iris) in 1988.

**Who is included—and who is left out:**

Each row is one iris plant measured in the field. 100 plants came from natural colonies on the Gaspé Peninsula in the 1930s, while the 50 _Iris virginica_ plants came from a separate, undisclosed North American colony of larger plants ([Unwin & Kleinman, 2021](https://academic.oup.com/jrssig/article/18/6/26/7029547)). Exactly 50 plants were chosen per species on purpose, so the balance does not reflect how common each species is in nature. The roughly 300 other species of iris, and the many natural hybrids, are not represented.

---

## Features at a Glance

The table below lists all 5 columns in the dataset. There are no sensitive attributes, identifiers or leaky columns, so every measurement is selected by default.

| Feature                           | Type        | Role    | Selected by Default | Description & Notes                                                                             |
| --------------------------------- | ----------- | ------- | ------------------- | ----------------------------------------------------------------------------------------------- |
| **Sepal Length** (`sepal length`) | Numeric     | Feature | Yes                 | Length of the outer leaf-like part of the flower (sepal) along its central line, in cm.         |
| **Sepal Width** (`sepal width`)   | Numeric     | Feature | Yes                 | Widest point of the sepal, measured across its length, in cm.                                   |
| **Petal Length** (`petal length`) | Numeric     | Feature | Yes                 | Length of the inner petal, in cm. Very good at separating _Iris setosa_ from the other species. |
| **Petal Width** (`petal width`)   | Numeric     | Feature | Yes                 | Widest point of the petal, in cm. Closely tracks petal length.                                  |
| **Iris Species** (`class`)        | Categorical | Target  | —                   | Outcome to predict: `Iris-setosa`, `Iris-versicolor` or `Iris-virginica`.                       |

---

## Data Quirks & Common Traps

Iris is unusually clean, but two details are worth knowing:

1. **Two historical copying differences:** As documented on the [UCI Iris dataset page](https://archive.ics.uci.edu/dataset/53/iris) and by Bezdek et al. (1999), the standard UCI file differs by a single digit from Fisher's printed 1936 table on data rows 35 and 38 (both _Iris setosa_, counting from 1). The official UCI file is kept so that results match [scikit-learn's copy](https://huggingface.co/datasets/scikit-learn/iris) and published benchmarks.
2. **Same units, different spreads:** All four measurements are in centimetres, but `petal length` varies about six times as much as `sepal width`. Models that measure distance between points, such as k-Nearest Neighbours, can therefore give some measurements more weight than others unless the data is rescaled.

---

## Bias, Fairness & Ethical Considerations

### No human subjects

Iris contains only plant measurements, so there are **no sensitive or protected attributes**. Its mistakes come purely from the overlap between _Iris versicolor_ and _Iris virginica_. This makes it a useful "control" dataset to study before moving on to datasets about people, where mistakes have social consequences.

### A difficult history

[Fisher's 1936 paper](https://onlinelibrary.wiley.com/doi/10.1111/j.1469-1809.1936.tb02137.x) was published in the _Annals of Eugenics_, a journal Fisher edited. Modern statistics teaching ([Horst et al., 2022](https://journal.r-project.org/articles/RJ-2022-020/)) highlights this so learners understand how early biological statistics was entangled with eugenics, and offers modern alternatives such as the Palmer Penguins dataset.

### Privacy & real-world limits

- **Privacy:** The data describes only plant shapes, with no people, personal identifiers or risk of re-identification.
- **Limited scope:** Iris does not represent the full diversity of the iris family. It is also unsuitable for practising how to fill in missing values, for testing models with many features, or for measuring demographic fairness.

---

## Suggested Experiments

Try these hands-on exercises to see how different models draw boundaries between classes:

- **Compare models:** Train **k-Nearest Neighbours** (with k = 1, 5 and 15), **Decision Trees**, **Gaussian Naive Bayes**, **Logistic Regression** and **Support Vector Machines**. Compare them using a **confusion matrix** and **Macro-F1**.
- **Visualise the decision boundary:** Plot `petal length` against `petal width` and look at where each model separates the species. Notice that the mistakes cluster where _Iris versicolor_ and _Iris virginica_ overlap.
- **Test the effect of scaling:** Compare k-Nearest Neighbours with and without standardising the features, and see whether the boundary shifts even though all units are the same.

---

## Data Preparation & Licensing

- **Preparation:** Packaged unchanged from the official [UCI Machine Learning Repository CSV export](https://archive.ics.uci.edu/static/public/53/data.csv) (4,615 bytes, 150 rows, 5 columns). When blank cells, `NA` and `NaN` are parsed as missing, there are no missing cells and no disguised missing values.
- **License & Provenance:** Static archived UCI benchmark (UCI ID `53`, DOI `10.24432/C56C76`, last updated 2023-09-12), distributed under **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** (`cc-by-4.0`). This permits redistribution and adaptation in open-source educational projects with attribution (including Apache 2.0 projects).

_The build obtains the pinned publisher source and verifies its digest before preparing and serving this sample. Attribution and licence terms above continue to apply._

---

## Sources & Further Reading

### Key Research Papers

- **Anderson, E. (1935).** [The Irises of the Gaspe Peninsula](https://www.biodiversitylibrary.org/part/251042). _Bulletin of the American Iris Society_, 59, 2–5. _(Where the measurements were first published.)_
- **Fisher, R. A. (1936).** [The Use of Multiple Measurements in Taxonomic Problems](https://onlinelibrary.wiley.com/doi/10.1111/j.1469-1809.1936.tb02137.x). _Annals of Eugenics_, 7(2), 179–188. [doi:10.1111/j.1469-1809.1936.tb02137.x](https://doi.org/10.1111/j.1469-1809.1936.tb02137.x). _(The paper that made the dataset famous.)_
- **Unwin, A., & Kleinman, K. (2021).** [The Iris Data Set: In Search of the Source of Virginica](https://academic.oup.com/jrssig/article/18/6/26/7029547). _Significance_, 18(6), 26–29. [doi:10.1111/1740-9713.01589](https://doi.org/10.1111/1740-9713.01589). _(Traces where the virginica plants came from.)_
- **Horst, A. M., Hill, A. P., & Gorman, K. B. (2022).** [Palmer Archipelago Penguins Data in the palmerpenguins R Package](https://journal.r-project.org/articles/RJ-2022-020/). _The R Journal_. _(Discusses Iris's history and proposes an alternative.)_

### Upstream Repositories & Documentation Standards

This datasheet is informed by transparent dataset documentation standards and verified against upstream repositories:

- [UCI Machine Learning Repository: Iris (ID 53)](https://archive.ics.uci.edu/dataset/53/iris) ([doi:10.24432/C56C76](https://doi.org/10.24432/C56C76)) and [Upstream Raw Data (`data.csv`)](https://archive.ics.uci.edu/static/public/53/data.csv)
- [Hugging Face Hub: `scikit-learn/iris`](https://huggingface.co/datasets/scikit-learn/iris)
- [Datasheets for Datasets (Gebru et al., 2021)](https://cacm.acm.org/research/datasheets-for-datasets/)
- [Google Research Data Cards Playbook (Pushkarna et al., 2022)](https://sites.research.google/datacardsplaybook/)
- [Hugging Face Dataset Cards Documentation](https://huggingface.co/docs/hub/en/datasets-cards)
- [AI Alliance Open Trusted Data Initiative (OTDI) Dataset Specification](https://the-ai-alliance.github.io/open-trusted-data-initiative/dataset-requirements/)
