import {
	ALLOWED_LICENSES,
	BUILD_URLS,
	DIRECT_URLS,
	PUBLIC_DOMAIN_DATASET_ID,
	PUBLIC_DOMAIN_LICENSE_URL,
	PUBLIC_DOMAIN_TRANSFORM,
	TRANSFORMS
} from './constants';
import type {
	AuthoredDatasetDescriptor,
	BuildCsvSource,
	DescriptorIssue,
	RemoteCsvSource
} from './types';

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SHA256_PATTERN = /^[a-f0-9]{64}$/;

/** Options for `validateAuthoredDescriptor`. */
export interface ValidateDescriptorOptions {
	/** Name of the directory holding the descriptor; the descriptor id must equal it. */
	directoryName?: string;
	/** Require exactly one of `buildSource` or `remoteSource`. Defaults to true. */
	requireSource?: boolean;
}

/**
 * Describe the first problem with a source's pins, or return undefined when it is sound.
 *
 * @param source - The remote or build source to check.
 * @param build - Whether the source is a build source.
 * @returns The error message, or undefined.
 */
export function sourceProblem(
	source: RemoteCsvSource | BuildCsvSource,
	build: boolean
): string | undefined {
	if (
		!SHA256_PATTERN.test(source.sha256) ||
		!Number.isSafeInteger(source.byteLength) ||
		source.byteLength <= 0
	)
		return 'invalid source digest or length';
	if (build) {
		const spec = source as BuildCsvSource;
		if (
			!BUILD_URLS.has(source.url) ||
			!TRANSFORMS.has(spec.transform) ||
			!SHA256_PATTERN.test(spec.outputSha256) ||
			!Number.isSafeInteger(spec.outputByteLength) ||
			spec.outputByteLength <= 0
		)
			return 'invalid buildSource URL, transform, digest or length';
	} else if (!DIRECT_URLS.has(source.url))
		return 'remoteSource URL is outside the exact-URL allow-list';
	return undefined;
}

function licenceIsOutsideAllowList(descriptor: AuthoredDatasetDescriptor): boolean {
	const licence = descriptor.provenance?.license;
	if (licence === 'NOASSERTION') return !descriptor.remoteSource;
	if (licence === 'LicenseRef-Public-Domain')
		return !(
			descriptor.id === PUBLIC_DOMAIN_DATASET_ID &&
			descriptor.buildSource?.transform === PUBLIC_DOMAIN_TRANSFORM &&
			descriptor.provenance.licenseUrl === PUBLIC_DOMAIN_LICENSE_URL
		);
	return !ALLOWED_LICENSES.has(licence);
}

/**
 * Check the parts of a descriptor that need no CSV content.
 *
 * Checks that read the CSV or its profile stay with the consumer that holds the data.
 *
 * @param descriptor - The authored descriptor to check.
 * @param options - Directory name and source requirement.
 * @returns The problems found. An empty array means the descriptor is valid.
 */
export function validateAuthoredDescriptor(
	descriptor: AuthoredDatasetDescriptor,
	options: ValidateDescriptorOptions = {}
): readonly DescriptorIssue[] {
	const issues: DescriptorIssue[] = [];
	const add = (path: string, message: string) => issues.push({ path, message });
	const requireText = (path: string, value: unknown) => {
		if (typeof value !== 'string' || value.trim() === '') add(path, `${path} is required`);
	};
	for (const field of ['id', 'name', 'tagline', 'description'] as const)
		requireText(field, descriptor[field]);
	for (const field of ['tags', 'columns', 'references'] as const)
		if (!Array.isArray(descriptor[field])) add(field, `${field} must be an array`);
	if (!descriptor.modeling || !Array.isArray(descriptor.modeling.targetCandidates))
		add('modeling', 'modeling.targetCandidates must be an array');
	if (!descriptor.provenance) add('provenance', 'provenance is required');
	if (
		!ID_PATTERN.test(descriptor.id) ||
		(options.directoryName !== undefined && descriptor.id !== options.directoryName)
	)
		add('id', 'id must be kebab-case and match its directory');
	const sources =
		Number(Boolean(descriptor.buildSource)) + Number(Boolean(descriptor.remoteSource));
	if (options.requireSource === false) {
		if (sources > 1) add('source', 'at most one of buildSource or remoteSource is allowed');
	} else if (sources !== 1)
		add('source', 'exactly one of buildSource or remoteSource is required');
	if (descriptor.remoteSource) {
		const problem = sourceProblem(descriptor.remoteSource, false);
		if (problem) add('remoteSource', problem);
	}
	if (descriptor.buildSource) {
		const problem = sourceProblem(descriptor.buildSource, true);
		if (problem) add('buildSource', problem);
	}
	if (descriptor.provenance && licenceIsOutsideAllowList(descriptor))
		add('provenance.license', 'licence is outside the allow-list');
	const columns = Array.isArray(descriptor.columns) ? descriptor.columns : [];
	for (const [index, column] of columns.entries())
		if (
			column.implicitMissingValues?.length &&
			column.dataType !== 'numeric' &&
			column.dataType !== 'categorical'
		)
			add(
				`columns[${index}].implicitMissingValues`,
				`column ${column.name} implicitMissingValues require numeric or categorical dataType`
			);
	const names = new Set(columns.map((column) => column.name));
	const candidates = descriptor.modeling?.targetCandidates ?? [];
	if (!candidates.some((candidate) => candidate.column === descriptor.modeling?.defaultTarget))
		add('modeling.defaultTarget', 'defaultTarget must be a targetCandidates entry');
	for (const [index, candidate] of candidates.entries()) {
		const where = `modeling.targetCandidates[${index}]`;
		if (!names.has(candidate.column))
			add(
				`${where}.column`,
				`target candidate references unknown column ${candidate.column}`
			);
		for (const [leakyIndex, leaky] of (candidate.leakyColumns ?? []).entries()) {
			const leakyPath = `${where}.leakyColumns[${leakyIndex}].column`;
			if (!names.has(leaky.column))
				add(leakyPath, `leakyColumns reference unknown column ${leaky.column}`);
			if (leaky.column === candidate.column)
				add(leakyPath, `leaky column ${leaky.column} cannot be the target`);
		}
	}
	return issues;
}
