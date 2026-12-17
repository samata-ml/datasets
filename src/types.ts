/** Modelling task a target candidate supports. */
export type TaskType = 'binary-classification' | 'multiclass-classification' | 'regression';

/** Subject area used to group sample datasets. */
export type DatasetDomain =
	| 'biology'
	| 'healthcare'
	| 'finance'
	| 'criminal-justice'
	| 'social-science'
	| 'marketing';

/** SPDX identifiers of the data licences the catalogue accepts. */
export type SpdxLicense = 'CC0-1.0' | 'CC-BY-4.0' | 'PDDL-1.0' | 'ODbL-1.0';

/** SPDX no-assertion marker, allowed only for remote datasets that are not redistributed. */
export type DatasetLicense = SpdxLicense | 'NOASSERTION' | 'LicenseRef-Public-Domain';

/** Commit-pinned upstream CSV fetched on demand instead of being bundled. */
export interface RemoteCsvSource {
	url: string;
	sha256: string;
	byteLength: number;
}

/** Names of the deterministic transforms that prepare a pinned build input. */
export type BuildTransform =
	| 'identity'
	| 'adult-training'
	| 'bank-full-zip'
	| 'german-credit-quotes'
	| 'strip-utf8-bom'
	| 'titanic-inquiry-counts';

/** Build-time source and independently pinned prepared output. */
export interface BuildCsvSource extends RemoteCsvSource {
	transform: BuildTransform;
	outputSha256: string;
	outputByteLength: number;
}

/** Column data types, identical to the application's canonical `ColumnType`. */
export type DatasetColumnType =
	| 'numeric'
	| 'categorical'
	| 'boolean'
	| 'date'
	| 'time'
	| 'datetime'
	| 'text';

/** Column roles, identical to the application's canonical `ColumnRole`. */
export type DatasetColumnRole = 'feature' | 'identifier';

/** One authored column of a dataset. */
export interface AuthoredColumn {
	name: string;
	displayName: string;
	description: string;
	dataType: DatasetColumnType;
	role: DatasetColumnRole;
	sensitive?: boolean;
	unit?: string;
	implicitMissingValues?: (string | number)[];
	valueLabels?: Record<string, string>;
}

/** A column that can be modelled, with the task it supports. */
export interface TargetCandidate {
	column: string;
	taskType: TaskType;
	positiveClass?: string;
	description: string;
	leakyColumns?: { column: string; reason: string }[];
}

/** A citation shown with a dataset. */
export interface DatasetReference {
	title: string;
	authors?: string[];
	year?: number;
	type: 'seminal-paper' | 'fairness-audit' | 'article' | 'documentation';
	url: string;
	citation?: string;
}

/** The authored contract of one sample dataset. */
export interface AuthoredDatasetDescriptor {
	id: string;
	name: string;
	tagline: string;
	description: string;
	domain: DatasetDomain;
	difficulty: 'beginner' | 'intermediate' | 'advanced';
	tags: string[];
	missingValueTokens?: string[];
	remoteSource?: RemoteCsvSource;
	buildSource?: BuildCsvSource;
	modeling: { defaultTarget: string; targetCandidates: TargetCandidate[] };
	columns: AuthoredColumn[];
	provenance: {
		homepageUrl: string;
		sourceRepositoryUrl: string;
		retrievedAt: string;
		license: DatasetLicense;
		licenseUrl: string;
		attribution: string;
		yearPublished: number;
		creators: string[];
		transformations: string[];
	};
	references: DatasetReference[];
	ethicsWarnings?: string[];
}

/** One problem found by `validateAuthoredDescriptor`. */
export interface DescriptorIssue {
	/** Dotted location of the problem inside the descriptor. */
	path: string;
	/** Human-readable description, without the dataset id. */
	message: string;
}
