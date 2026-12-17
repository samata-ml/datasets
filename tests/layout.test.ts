import { describe, expect, it } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { descriptors } from '../src/catalogue';

const PACKAGE_DIR = path.resolve(import.meta.dir, '..');
const SKIPPED = new Set(['node_modules', 'dist', '.git']);
const DATA_EXTENSIONS = new Set([
	'.csv',
	'.tsv',
	'.zip',
	'.gz',
	'.parquet',
	'.arff',
	'.data',
	'.xlsx',
	'.xls',
	'.feather',
	'.sqlite'
]);
const ALLOWED_BARE = new Set(['papaparse', 'fflate']);
const IMPORT_PATTERN = /(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g;

function walk(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
		SKIPPED.has(entry.name)
			? []
			: entry.isDirectory()
				? walk(path.join(dir, entry.name))
				: [path.join(dir, entry.name)]
	);
}

describe('package layout', () => {
	const files = walk(PACKAGE_DIR);

	it('holds no data files (D2)', () => {
		expect(
			files.filter((file) => DATA_EXTENSIONS.has(path.extname(file).toLowerCase()))
		).toEqual([]);
	});

	it('imports nothing outside the package, web-ml or samata-ml (self-containment)', () => {
		const violations: string[] = [];
		for (const file of files.filter((name) => /\.(ts|mjs|js)$/.test(name))) {
			const source = readFileSync(file, 'utf8');
			for (const match of source.matchAll(IMPORT_PATTERN)) {
				const specifier = match[1]!;
				const where = `${path.relative(PACKAGE_DIR, file)}: ${specifier}`;
				if (specifier.startsWith('.')) {
					const target = path.resolve(path.dirname(file), specifier);
					if (path.relative(PACKAGE_DIR, target).startsWith('..')) violations.push(where);
				} else if (
					!specifier.startsWith('node:') &&
					!specifier.startsWith('bun:') &&
					!ALLOWED_BARE.has(specifier)
				)
					violations.push(where);
			}
		}
		expect(violations).toEqual([]);
	});

	it('keeps the catalogue ids equal to the dataset directory names', () => {
		const directory = path.join(PACKAGE_DIR, 'datasets');
		let names: string[] = [];
		try {
			names = readdirSync(directory, { withFileTypes: true })
				.filter((entry) => entry.isDirectory())
				.map((entry) => entry.name)
				.sort();
		} catch (error) {
			if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
		}
		expect(descriptors.map((descriptor) => descriptor.id)).toEqual(names);
		for (const name of names) {
			const entries = readdirSync(path.join(directory, name)).sort();
			expect(entries).toEqual(['datasheet.md', 'descriptor.ts']);
		}
	});
});
