/** Data licences that may accompany a bundled or built dataset. */
export const ALLOWED_LICENSES: ReadonlySet<string> = new Set([
	'CC0-1.0',
	'CC-BY-4.0',
	'PDDL-1.0',
	'ODbL-1.0'
]);

/** The only dataset allowed to carry `LicenseRef-Public-Domain`. */
export const PUBLIC_DOMAIN_DATASET_ID = 'titanic-inquiry';

/** The only transform allowed with `LicenseRef-Public-Domain`. */
export const PUBLIC_DOMAIN_TRANSFORM = 'titanic-inquiry-counts';

/** The only licence URL allowed with `LicenseRef-Public-Domain`. */
export const PUBLIC_DOMAIN_LICENSE_URL =
	'https://www.nationalarchives.gov.uk/terms-and-conditions/copyright/copyright-and-related-rights/';

/** Exact upstream URLs of build-time inputs. */
export const BUILD_URLS: ReadonlySet<string> = new Set([
	'https://archive.ics.uci.edu/ml/machine-learning-databases/adult/adult.data',
	'https://archive.ics.uci.edu/ml/machine-learning-databases/00222/bank.zip',
	'https://archive.ics.uci.edu/static/public/17/data.csv',
	'https://raw.githubusercontent.com/datasets/openml-datasets/1e58ec568e0c1ad07909bc0f967a1fd3f5a9e5b3/data/credit-g/credit-g.csv',
	'https://archive.ics.uci.edu/static/public/45/data.csv',
	'https://archive.ics.uci.edu/static/public/53/data.csv',
	'https://archive.ics.uci.edu/static/public/697/data.csv',
	'https://raw.githubusercontent.com/vincentarelbundock/Rdatasets/cc03c29690889dbe83089f5206e2422db8c3f71f/csv/datasets/Titanic.csv'
]);

/** Exact upstream URLs of CSVs that the browser fetches directly. */
export const DIRECT_URLS: ReadonlySet<string> = new Set([
	'https://raw.githubusercontent.com/propublica/compas-analysis/bafff5da3f2e45eca6c2d5055faad269defd135a/compas-scores-two-years.csv',
	'https://raw.githubusercontent.com/allisonhorst/palmerpenguins/156daa4301838d9fdcc5b018b29b9149bf975552/inst/extdata/penguins.csv',
	'https://huggingface.co/datasets/scikit-learn/credit-card-clients/resolve/f809522649eaf948ad40a11ed575c4bb4d4460c1/UCI_Credit_Card.csv'
]);

/** Names of the supported build transforms. */
export const TRANSFORMS: ReadonlySet<string> = new Set([
	'identity',
	'adult-training',
	'bank-full-zip',
	'german-credit-quotes',
	'strip-utf8-bom',
	'titanic-inquiry-counts'
]);
