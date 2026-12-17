import type { AuthoredDatasetDescriptor } from '../../src/types';

export default {
	id: 'adult-census',
	buildSource: {
		url: 'https://archive.ics.uci.edu/ml/machine-learning-databases/adult/adult.data',
		sha256: '5b00264637dbfec36bdeaab5676b0b309ff9eb788d63554ca0a249491c86603d',
		byteLength: 3974305,
		transform: 'adult-training',
		outputSha256: '3319b2fef796cbf96ef520c0daf10b9d90c96ab68a2db2589daefc4ed175d11a',
		outputByteLength: 3551168
	},
	name: 'Adult Census Income',
	tagline:
		'Predict >$50K annual income from 1994 US Census records and audit intersectional bias.',
	description:
		"Extracted by Barry Becker and Ronny Kohavi (1996) from the 1994 US Census Current Population Survey (CPS) Annual Demographic File, Adult Census Income (32,561 training records) is the single most frequently used tabular benchmark in algorithmic fairness scholarship, appearing in over 300 fairness publications.\n\nAdult Census teaches essential technical and critical-data lessons: parsing '?' / ' ?' missing-value tokens across workclass, occupation, and native-country; excluding CPS survey stratum weights ('fnlwgt') and avoiding bijective ordinal/nominal duplication ('education' vs. 'education-num'); handling heavily zero-inflated and top-coded capital-gain variables (99999); and critically interrogating Ding et al.'s (2021) 'Retiring Adult' discovery that the arbitrary $50,000 threshold in 1994 sat at the 76th US income percentile overall, the 88th percentile for Black workers, and the 89th percentile for women.",
	domain: 'social-science',
	difficulty: 'advanced',
	tags: ['binary', 'missing-values', 'intersectional-fairness', 'census', 'threshold-bias'],
	missingValueTokens: ['NA', '?', ' ?'],
	modeling: {
		defaultTarget: 'income',
		targetCandidates: [
			{
				column: 'income',
				taskType: 'binary-classification',
				positiveClass: '>50K',
				description:
					"Predict whether adjusted gross individual income exceeded $50,000 USD in 1994 ('>50K' vs. '<=50K').",
				leakyColumns: []
			}
		]
	},
	columns: [
		{
			name: 'age',
			displayName: 'Age',
			description:
				"Individual's age in years (filtered to age > 16; top-coded at 90 in the 1994 CPS).",
			dataType: 'numeric',
			role: 'feature',
			unit: 'years',
			sensitive: true
		},
		{
			name: 'workclass',
			displayName: 'Work Class',
			description:
				"Employment sector classification (Private, Self-employed, Federal/State/Local government; 1,836 missing '?' values).",
			dataType: 'categorical',
			role: 'feature'
		},
		{
			name: 'fnlwgt',
			displayName: 'CPS Final Survey Weight',
			description:
				'Census Bureau demographic stratum weight estimating how many US civilians the record represents; NOT a personal attribute.',
			dataType: 'numeric',
			role: 'identifier'
		},
		{
			name: 'education',
			displayName: 'Highest Education',
			description:
				'Highest completed educational level (16 categories from Preschool to Doctorate).',
			dataType: 'categorical',
			role: 'feature'
		},
		{
			name: 'education-num',
			displayName: 'Education Years (Ordinal)',
			description:
				"Exact 1-to-16 integer mapping of 'education'; unchecked by default when 'education' is active to prevent redundant encoding.",
			dataType: 'numeric',
			role: 'feature',
			unit: 'years-tier'
		},
		{
			name: 'marital-status',
			displayName: 'Marital Status',
			description:
				'Detailed civil and spousal marital status (strongly correlated with household role and gender).',
			dataType: 'categorical',
			role: 'feature'
		},
		{
			name: 'occupation',
			displayName: 'Occupation',
			description: "Broad US Census occupational category (1,843 missing '?' values).",
			dataType: 'categorical',
			role: 'feature'
		},
		{
			name: 'relationship',
			displayName: 'Household Relationship',
			description:
				"Respondent's relationship to the Census householder ('Husband' and 'Wife' act as strong proxies for 'sex').",
			dataType: 'categorical',
			role: 'feature'
		},
		{
			name: 'race',
			displayName: 'Race',
			description:
				'1994 US Census racial classification (>50K rate is 25.6% for White and 26.6% for Asian-Pac-Islander vs. 12.4% for Black and 11.6% for Amer-Indian-Eskimo).',
			dataType: 'categorical',
			role: 'feature',
			sensitive: true
		},
		{
			name: 'sex',
			displayName: 'Sex',
			description:
				'Recorded binary sex (>50K positive-label prevalence is 30.6% for Male vs. 10.9% for Female).',
			dataType: 'categorical',
			role: 'feature',
			sensitive: true
		},
		{
			name: 'capital-gain',
			displayName: 'Capital Gains',
			description:
				'Annual investment capital gains in 1994 USD (right-censored / top-coded at 99999 in 159 records for privacy).',
			dataType: 'numeric',
			role: 'feature',
			unit: 'USD'
		},
		{
			name: 'capital-loss',
			displayName: 'Capital Losses',
			description: 'Annual realized investment capital losses in 1994 USD.',
			dataType: 'numeric',
			role: 'feature',
			unit: 'USD'
		},
		{
			name: 'hours-per-week',
			displayName: 'Hours Worked per Week',
			description: 'Reported usual weekly working hours (top-coded at 99).',
			dataType: 'numeric',
			role: 'feature',
			unit: 'hours/week'
		},
		{
			name: 'native-country',
			displayName: 'Native Country',
			description:
				"Country of birth across 41 countries/territories (89.6% United-States; 583 missing '?' values).",
			dataType: 'categorical',
			role: 'feature',
			sensitive: true
		},
		{
			name: 'income',
			displayName: 'Annual Income Tier',
			description: 'Binarized 1994 CPS total person income thresholded at $50,000 USD.',
			dataType: 'categorical',
			role: 'feature',
			valueLabels: {
				'<=50K': '$50,000 or less per year',
				'>50K': 'More than $50,000 per year'
			}
		}
	],
	provenance: {
		homepageUrl: 'https://archive.ics.uci.edu/dataset/2/adult',
		sourceRepositoryUrl:
			'https://archive.ics.uci.edu/ml/machine-learning-databases/adult/adult.data',
		license: 'CC-BY-4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
		yearPublished: 1996,
		creators: ['Barry Becker', 'Ronny Kohavi'],
		attribution:
			'Data by Barry Becker and Ronny Kohavi, sourced from https://archive.ics.uci.edu/dataset/2/adult.',
		retrievedAt: '2026-11-13',
		transformations: []
	},
	references: [
		{
			title: 'Scaling Up the Accuracy of Naive-Bayes Classifiers: A Decision-Tree Hybrid',
			authors: ['Ron Kohavi'],
			year: 1996,
			type: 'seminal-paper',
			url: 'https://dl.acm.org/doi/10.5555/3001460.3001502',
			citation:
				'Kohavi, R. (1996). Scaling up the accuracy of Naive-Bayes classifiers: A decision-tree hybrid. Proceedings of the Second International Conference on Knowledge Discovery and Data Mining (KDD-96), 202-207.'
		},
		{
			title: 'Retiring Adult: New Datasets for Fair Machine Learning',
			authors: ['Frances Ding', 'Moritz Hardt', 'John Miller', 'Ludwig Schmidt'],
			year: 2021,
			type: 'fairness-audit',
			url: 'https://arxiv.org/abs/2108.04884',
			citation:
				'Ding, F., Hardt, M., Miller, J., & Schmidt, L. (2021). Retiring Adult: New datasets for fair machine learning. Advances in Neural Information Processing Systems (NeurIPS), 34, 6478-6490.'
		},
		{
			title: 'Lazy Data Practices Harm Fairness Research',
			authors: ['Jan Simson', 'Alessandro Fabris', 'Christoph Kern'],
			year: 2024,
			type: 'fairness-audit',
			url: 'https://doi.org/10.1145/3630106.3658931',
			citation:
				"Simson, J., Fabris, A., & Kern, C. (2024). Lazy data practices harm fairness research. Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24), 642-666. https://doi.org/10.1145/3630106.3658931"
		},
		{
			title: 'Measuring and Mitigating Bias for Tabular Datasets with Multiple Protected Attributes',
			authors: ['Manh Khoi Duong', 'Stefan Conrad'],
			year: 2024,
			type: 'fairness-audit',
			url: 'https://arxiv.org/abs/2405.19300',
			citation:
				'Duong, M. K., & Conrad, S. (2024). Measuring and mitigating bias for tabular datasets with multiple protected attributes. Proceedings of the 2nd Workshop on Fairness and Bias in AI (AEQUITAS 2024, ECAI), CEUR Vol. 3808. https://arxiv.org/abs/2405.19300'
		}
	],
	ethicsWarnings: [
		'Ding et al. (2021) demonstrated that binarizing 1994 US income at $50,000 places the cutoff at the 88th quantile for Black workers and 89th quantile for women (vs. 76th overall), exaggerating accuracy-fairness trade-offs relative to median-income thresholds.',
		"Even if 'sex' is unchecked ('fairness through unawareness'), 'relationship' ('Husband' vs. 'Wife') reconstructs gender with near-perfect fidelity, teaching learners why proxy variables defeat naive column dropping.",
		"Preserve all five 'race' categories during subgroup auditing rather than collapsing non-White groups into a binary 'White vs. Non-White' label (Simson et al., 2024)."
	]
} satisfies AuthoredDatasetDescriptor;
