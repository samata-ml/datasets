import { describe, expect, it } from 'bun:test';
import { validateAuthoredDescriptor } from '../src/validate';
import type { AuthoredDatasetDescriptor, BuildCsvSource } from '../src/types';

const hash = '0'.repeat(64);
const buildSource: BuildCsvSource = {
	url: 'https://archive.ics.uci.edu/static/public/53/data.csv',
	sha256: hash,
	byteLength: 1,
	transform: 'identity',
	outputSha256: hash,
	outputByteLength: 1
};
const remoteSource = {
	url: 'https://raw.githubusercontent.com/propublica/compas-analysis/bafff5da3f2e45eca6c2d5055faad269defd135a/compas-scores-two-years.csv',
	sha256: hash,
	byteLength: 1
};

function descriptor(overrides: Partial<AuthoredDatasetDescriptor> = {}): AuthoredDatasetDescriptor {
	return {
		id: 'sample',
		name: 'Sample',
		tagline: 'Short.',
		description: 'A sample.',
		domain: 'biology',
		difficulty: 'beginner',
		tags: [],
		buildSource,
		modeling: {
			defaultTarget: 'target',
			targetCandidates: [
				{
					column: 'target',
					taskType: 'binary-classification',
					positiveClass: 'yes',
					description: 'Target.',
					leakyColumns: []
				}
			]
		},
		columns: [
			{
				name: 'x',
				displayName: 'X',
				description: 'Feature.',
				dataType: 'numeric',
				role: 'feature'
			},
			{
				name: 'target',
				displayName: 'Target',
				description: 'Target.',
				dataType: 'categorical',
				role: 'feature'
			}
		],
		provenance: {
			homepageUrl: 'https://example.org',
			sourceRepositoryUrl: 'https://example.org',
			retrievedAt: '2026-11-13',
			license: 'CC0-1.0',
			licenseUrl: 'https://example.org/license',
			attribution: 'Example source.',
			yearPublished: 2020,
			creators: ['Example'],
			transformations: []
		},
		references: [],
		...overrides
	};
}

const withLicense = (license: AuthoredDatasetDescriptor['provenance']['license']) => {
	const base = descriptor();
	return { ...base, provenance: { ...base.provenance, license } };
};
const messages = (
	value: AuthoredDatasetDescriptor,
	options?: Parameters<typeof validateAuthoredDescriptor>[1]
) => validateAuthoredDescriptor(value, options).map((issue) => issue.message);

describe('validateAuthoredDescriptor', () => {
	it('accepts a sound build or remote descriptor', () => {
		expect(validateAuthoredDescriptor(descriptor(), { directoryName: 'sample' })).toEqual([]);
		expect(
			validateAuthoredDescriptor(
				descriptor({
					buildSource: undefined,
					remoteSource,
					provenance: withLicense('NOASSERTION').provenance
				})
			)
		).toEqual([]);
	});

	it('rejects NOASSERTION on a build source', () => {
		expect(messages(withLicense('NOASSERTION'))).toContain('licence is outside the allow-list');
	});

	it('rejects LicenseRef-Public-Domain outside titanic-inquiry', () => {
		expect(messages(withLicense('LicenseRef-Public-Domain'))).toContain(
			'licence is outside the allow-list'
		);
	});

	it('accepts LicenseRef-Public-Domain only for the pinned titanic-inquiry combination', () => {
		const base = descriptor({
			id: 'titanic-inquiry',
			buildSource: { ...buildSource, transform: 'titanic-inquiry-counts' }
		});
		const pd = {
			...base,
			provenance: {
				...base.provenance,
				license: 'LicenseRef-Public-Domain' as const,
				licenseUrl:
					'https://www.nationalarchives.gov.uk/terms-and-conditions/copyright/copyright-and-related-rights/'
			}
		};
		expect(messages(pd)).toEqual([]);
		expect(
			messages({ ...pd, buildSource: { ...pd.buildSource!, transform: 'identity' } })
		).toContain('licence is outside the allow-list');
	});

	it('rejects a licence outside the allow-list', () => {
		expect(messages(withLicense('MIT' as 'CC0-1.0'))).toContain(
			'licence is outside the allow-list'
		);
	});

	it('requires exactly one source by default', () => {
		expect(messages(descriptor({ remoteSource }))).toContain(
			'exactly one of buildSource or remoteSource is required'
		);
		expect(messages(descriptor({ buildSource: undefined }))).toContain(
			'exactly one of buildSource or remoteSource is required'
		);
	});

	it('allows no source only with requireSource false, and never both', () => {
		const none = descriptor({ buildSource: undefined });
		expect(messages(none, { requireSource: false })).toEqual([]);
		expect(messages(descriptor({ remoteSource }), { requireSource: false })).toContain(
			'at most one of buildSource or remoteSource is allowed'
		);
	});

	it('rejects an uppercase digest, a non-allow-listed URL and a bad transform', () => {
		expect(
			messages(descriptor({ buildSource: { ...buildSource, sha256: 'A'.repeat(64) } }))
		).toContain('invalid source digest or length');
		expect(
			messages(
				descriptor({ buildSource: { ...buildSource, url: 'https://example.org/data.csv' } })
			)
		).toContain('invalid buildSource URL, transform, digest or length');
		expect(
			messages(
				descriptor({
					buildSource: {
						...buildSource,
						transform: 'other' as BuildCsvSource['transform']
					}
				})
			)
		).toContain('invalid buildSource URL, transform, digest or length');
		expect(
			messages(
				descriptor({
					buildSource: undefined,
					remoteSource: { ...remoteSource, url: 'https://example.org/data.csv' },
					provenance: withLicense('NOASSERTION').provenance
				})
			)
		).toContain('remoteSource URL is outside the exact-URL allow-list');
	});

	it('rejects a leakage entry naming the target and an unknown leaky column', () => {
		const base = descriptor();
		const candidate = base.modeling.targetCandidates[0]!;
		const modeling = (leakyColumns: { column: string; reason: string }[]) => ({
			...base.modeling,
			targetCandidates: [{ ...candidate, leakyColumns }]
		});
		expect(
			messages(descriptor({ modeling: modeling([{ column: 'target', reason: 'Itself.' }]) }))
		).toContain('leaky column target cannot be the target');
		expect(
			messages(descriptor({ modeling: modeling([{ column: 'nope', reason: 'Unknown.' }]) }))
		).toContain('leakyColumns reference unknown column nope');
	});

	it('checks identity, default target, candidate columns and implicit missing values', () => {
		expect(messages(descriptor({ id: 'Bad_Id' }))).toContain(
			'id must be kebab-case and match its directory'
		);
		expect(messages(descriptor(), { directoryName: 'other' })).toContain(
			'id must be kebab-case and match its directory'
		);
		const base = descriptor();
		expect(
			messages(descriptor({ modeling: { ...base.modeling, defaultTarget: 'x' } }))
		).toContain('defaultTarget must be a targetCandidates entry');
		expect(
			messages(
				descriptor({
					modeling: {
						defaultTarget: 'gone',
						targetCandidates: [
							{ ...base.modeling.targetCandidates[0]!, column: 'gone' }
						]
					}
				})
			)
		).toContain('target candidate references unknown column gone');
		expect(
			messages(
				descriptor({
					columns: base.columns.map((column) =>
						column.name === 'x'
							? { ...column, dataType: 'text' as const, implicitMissingValues: ['?'] }
							: column
					)
				})
			)
		).toContain('column x implicitMissingValues require numeric or categorical dataType');
	});

	it('reports required fields', () => {
		expect(messages(descriptor({ name: '' }))).toContain('name is required');
	});

	it('reports a path with each issue', () => {
		const issues = validateAuthoredDescriptor(descriptor({ buildSource: undefined }));
		expect(issues).toEqual([
			{ path: 'source', message: 'exactly one of buildSource or remoteSource is required' }
		]);
	});
});
