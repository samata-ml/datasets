import { afterAll, describe, expect, it } from 'bun:test';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildDist } from '../scripts/prepack';
import { descriptors } from '../src/catalogue';

const out = mkdtempSync(path.join(tmpdir(), 'samata-datasets-dist-'));
afterAll(() => rmSync(out, { recursive: true, force: true }));

describe('buildDist', () => {
	it('writes a browser-safe bundle and JSON that match the source catalogue', async () => {
		await buildDist(out);
		const bundle = await import(pathToFileURL(path.join(out, 'index.js')).href);
		expect(bundle.descriptors).toEqual(descriptors);
		expect(bundle.getDescriptor).toBeFunction();
		expect(bundle.validateAuthoredDescriptor).toBeFunction();
		const text = readFileSync(path.join(out, 'index.js'), 'utf8');
		for (const forbidden of ['node:', 'require(', 'Bun.'])
			expect(text).not.toContain(forbidden);
		const json = (file: string) => JSON.parse(readFileSync(path.join(out, file), 'utf8'));
		expect(json('catalogue.json')).toEqual(JSON.parse(JSON.stringify(descriptors)));
		expect(readdirSync(path.join(out, 'descriptors')).sort()).toEqual(
			descriptors.map((descriptor) => `${descriptor.id}.json`).sort()
		);
		for (const descriptor of descriptors) {
			const file = path.join(out, 'descriptors', `${descriptor.id}.json`);
			expect(readFileSync(file, 'utf8')).toBe(JSON.stringify(descriptor, null, '\t') + '\n');
		}
	});
});
