import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const PACKAGE_DIR = path.resolve(import.meta.dir, '..');
const SRC_DIR = path.join(PACKAGE_DIR, 'src');
const DATASETS_DIR = path.join(PACKAGE_DIR, 'datasets');
const transpiler = new Bun.Transpiler({ loader: 'ts' });

function resolveRelative(from: string, specifier: string): string {
	const base = path.resolve(path.dirname(from), specifier);
	for (const candidate of [base, `${base}.ts`, path.join(base, 'index.ts')])
		try {
			readFileSync(candidate);
			return candidate;
		} catch {
			// Try the next candidate.
		}
	return `${base}.ts`;
}

function inside(file: string, dir: string): boolean {
	return !path.relative(dir, file).startsWith('..');
}

/** Follow every runtime import reachable from an entry and describe each violation. */
function violations(entry: string): { files: string[]; problems: string[] } {
	const seen = new Set<string>();
	const problems: string[] = [];
	const visit = (file: string) => {
		if (seen.has(file)) return;
		seen.add(file);
		const source = readFileSync(file, 'utf8');
		if (source.includes('Bun.')) problems.push(`${path.relative(PACKAGE_DIR, file)} uses Bun.`);
		for (const { path: specifier } of transpiler.scanImports(source)) {
			if (!specifier.startsWith('.')) {
				problems.push(`${path.relative(PACKAGE_DIR, file)} imports ${specifier}`);
				continue;
			}
			const target = resolveRelative(file, specifier);
			if (!inside(target, SRC_DIR) && !inside(target, DATASETS_DIR))
				problems.push(
					`${path.relative(PACKAGE_DIR, file)} imports ${specifier} outside src/ and datasets/`
				);
			else visit(target);
		}
	};
	visit(entry);
	return { files: [...seen], problems };
}

describe('root entry', () => {
	it('relies on scanImports omitting type-only imports', () => {
		expect(
			transpiler.scanImports("import type { X } from './sources';\nexport type Y = X;")
		).toEqual([]);
	});

	it('reaches only browser-safe, dependency-free modules', () => {
		const { files, problems } = violations(path.join(SRC_DIR, 'index.ts'));
		expect(problems).toEqual([]);
		const reached = files.map((file) => path.basename(file));
		expect(reached).toContain('validate.ts');
		expect(reached).not.toContain('sources.ts');
		expect(reached).not.toContain('atomic-write.ts');
		expect(reached).not.toContain('build.ts');
	});
});
