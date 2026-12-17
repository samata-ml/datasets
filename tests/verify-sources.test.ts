import { describe, expect, it } from 'bun:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { verifySources } from '../src/build';
import { descriptors } from '../src/catalogue';

const SCRIPT = path.resolve(import.meta.dir, '../scripts/verify-sources.ts');

describe('verify-sources', () => {
	it('exits 2 with the usage line, and no network access, when given an argument', () => {
		const result = Bun.spawnSync([process.execPath, 'run', SCRIPT, 'extra'], {
			// A proxy that refuses connections proves that no request is attempted.
			env: {
				...process.env,
				HTTPS_PROXY: 'http://127.0.0.1:1',
				HTTP_PROXY: 'http://127.0.0.1:1'
			}
		});
		expect(result.exitCode).toBe(2);
		expect(result.stderr.toString().trim()).toBe('usage: bun run verify:sources');
		expect(result.stdout.toString()).toBe('');
	});

	it('reports a failure for every descriptor whose download does not match its pin', async () => {
		const cacheDir = mkdtempSync(path.join(tmpdir(), 'samata-datasets-verify-'));
		let calls = 0;
		try {
			const results = await verifySources({
				cacheDir,
				fetchImpl: async () => {
					calls++;
					return new Response('not the pinned bytes');
				}
			});
			expect(results.map((result) => result.id)).toEqual(
				descriptors.map((entry) => entry.id)
			);
			expect(results.every((result) => !result.ok && result.message)).toBe(true);
			expect(calls).toBe(results.length);
		} finally {
			rmSync(cacheDir, { recursive: true, force: true });
		}
	});
});
