import { describe, expect, it } from 'bun:test';
import { descriptors, getDescriptor } from '../src/catalogue';
import { validateAuthoredDescriptor } from '../src/validate';

const IDS = [
	'adult-census',
	'bank-marketing',
	'breast-cancer-wisconsin',
	'compas-recidivism',
	'credit-card-default',
	'german-credit',
	'heart-disease',
	'iris',
	'palmer-penguins',
	'student-dropout',
	'titanic-inquiry'
];

describe('catalogue', () => {
	it('holds the 11 sample datasets in id order', () => {
		expect(descriptors.map((descriptor) => descriptor.id)).toEqual(IDS);
		expect(getDescriptor('iris')?.name).toBeString();
		expect(getDescriptor('pima-diabetes')).toBeUndefined();
	});

	it('validates every descriptor against its directory name', () => {
		for (const descriptor of descriptors)
			expect({
				id: descriptor.id,
				issues: validateAuthoredDescriptor(descriptor, { directoryName: descriptor.id })
			}).toEqual({ id: descriptor.id, issues: [] });
	});

	it('gives every descriptor exactly one pinned source', () => {
		for (const descriptor of descriptors)
			expect(Boolean(descriptor.buildSource) !== Boolean(descriptor.remoteSource)).toBe(true);
	});
});
