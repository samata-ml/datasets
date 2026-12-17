import { afterEach, describe, expect, it } from 'bun:test';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { strToU8, zipSync } from 'fflate';
import { writeFileAtomic } from '../src/atomic-write';
import { acquireSource, prepareSource, validateSource } from '../src/sources';
import type { AuthoredDatasetDescriptor, BuildCsvSource } from '../src/types';

const tempDirs: string[] = [];

function tempDir(): string {
	const dir = mkdtempSync(path.join(tmpdir(), 'samata-datasets-pkg-'));
	tempDirs.push(dir);
	return dir;
}

afterEach(() => {
	while (tempDirs.length) rmSync(tempDirs.pop()!, { recursive: true, force: true });
});

const hash = (bytes: Uint8Array) => new Bun.CryptoHasher('sha256').update(bytes).digest('hex');

describe('prepareSource', () => {
	it('prepares pinned synthetic source formats and rejects a changed output pin', () => {
		const encoder = new TextEncoder();
		const columns = [{ name: 'x' }, { name: 'target' }];
		const cases: [BuildCsvSource['transform'], Uint8Array, string][] = [
			['identity', encoder.encode('x,target\n1,yes\n'), 'x,target\n1,yes\n'],
			[
				'adult-training',
				encoder.encode(' 1 , yes \n 2 , no \n'),
				'x,target\r\n1,yes\r\n2,no\r\n'
			],
			[
				'german-credit-quotes',
				encoder.encode("x,target\n'1','yes'\n'2','no'\n"),
				'x,target\r\n1,yes\r\n2,no\r\n'
			],
			[
				'strip-utf8-bom',
				new Uint8Array([0xef, 0xbb, 0xbf, ...encoder.encode('x,target\n')]),
				'x,target\n'
			],
			[
				'bank-full-zip',
				zipSync({ 'bank-full.csv': strToU8('x;target\r\n1;yes\r\n') }),
				'x;target\r\n1;yes\r\n'
			]
		];
		for (const [transform, input, expected] of cases) {
			const output = encoder.encode(expected);
			const buildSource = {
				transform,
				outputByteLength: output.length,
				outputSha256: hash(output)
			} as BuildCsvSource;
			const descriptor = { buildSource, columns } as AuthoredDatasetDescriptor;
			expect(prepareSource('test', input, descriptor)).toEqual(output);
			expect(() =>
				prepareSource('test', input, {
					...descriptor,
					buildSource: { ...buildSource, outputSha256: '0'.repeat(64) }
				})
			).toThrow('SHA-256 mismatch');
			expect(() =>
				prepareSource('test', input, {
					...descriptor,
					buildSource: { ...buildSource, outputByteLength: output.length + 1 }
				})
			).toThrow(/byte length mismatch|member size/);
		}
	});

	it('rejects invalid archive members and a missing byte-order mark', () => {
		const source = {
			transform: 'bank-full-zip',
			outputByteLength: 1,
			outputSha256: '0'.repeat(64)
		} as BuildCsvSource;
		expect(() =>
			prepareSource('test', zipSync({ 'wrong.csv': strToU8('x') }), {
				buildSource: source
			} as AuthoredDatasetDescriptor)
		).toThrow('missing or duplicate');
		expect(() =>
			prepareSource('test', zipSync({ 'bank-full.csv': strToU8('xx') }), {
				buildSource: source
			} as AuthoredDatasetDescriptor)
		).toThrow('member size');
		expect(() =>
			prepareSource('test', new TextEncoder().encode('x'), {
				buildSource: { ...source, transform: 'strip-utf8-bom' }
			} as AuthoredDatasetDescriptor)
		).toThrow('missing UTF-8 BOM');
	});

	it('reconstructs the 32 Titanic count cells with bounded totals', () => {
		const encoder = new TextEncoder();
		const rows = ['rownames,Class,Sex,Age,Survived,Freq'];
		const output = ['passenger_class,sex,age_group,survived'];
		let index = 0;
		for (const [n, cls] of ['1st', '2nd', '3rd', 'Crew'].entries())
			for (const sex of ['Male', 'Female'])
				for (const age of ['Child', 'Adult'])
					for (const survived of ['No', 'Yes']) {
						const count =
							sex === 'Male' && age === 'Child'
								? survived === 'Yes'
									? [203, 118, 178, 212][n]!
									: [122, 167, 528, 673][n]!
								: 0;
						rows.push([++index, cls, sex, age, survived, count].join(','));
						for (let j = 0; j < count; j++)
							output.push(
								[
									cls,
									sex.toLowerCase(),
									age.toLowerCase(),
									survived === 'Yes' ? '1' : '0'
								].join(',')
							);
					}
		const expected = encoder.encode(output.join('\n') + '\n');
		const source = {
			transform: 'titanic-inquiry-counts',
			outputSha256: hash(expected),
			outputByteLength: expected.length
		} as BuildCsvSource;
		const descriptor = { buildSource: source } as AuthoredDatasetDescriptor;
		expect(
			prepareSource('titanic-inquiry', encoder.encode(rows.join('\n') + '\n'), descriptor)
		).toEqual(expected);
		rows[2] = rows[1]!;
		expect(() =>
			prepareSource('titanic-inquiry', encoder.encode(rows.join('\n') + '\n'), descriptor)
		).toThrow('invalid Titanic count cell');
	});
});

describe('validateSource and acquireSource', () => {
	const bytes = new TextEncoder().encode('x,target\n1,yes\n2,no\n3,yes\n');
	const sha256 = hash(bytes);
	const source: BuildCsvSource = {
		url: 'https://archive.ics.uci.edu/static/public/53/data.csv',
		sha256,
		byteLength: bytes.length,
		transform: 'identity',
		outputSha256: sha256,
		outputByteLength: bytes.length
	};

	it('accepts a pinned build source and rejects URLs, digests, lengths and transforms', () => {
		validateSource('a', source, true);
		for (const bad of [
			{ ...source, url: 'https://example.org/data.csv' },
			{ ...source, sha256: 'A'.repeat(64) },
			{ ...source, byteLength: 0 },
			{ ...source, outputByteLength: -1 },
			{ ...source, outputSha256: 'x' },
			{ ...source, transform: 'other' }
		])
			expect(() => validateSource('a', bad as BuildCsvSource, true)).toThrow();
	});

	it('names the exact-URL allow-list for a remote URL outside it', () => {
		const remote = { url: 'https://example.org/data.csv', sha256, byteLength: bytes.length };
		expect(() => validateSource('a', remote, false)).toThrow('exact-URL allow-list');
		expect(() => validateSource('a', { ...remote, byteLength: 0 }, false)).toThrow(
			'invalid source digest or length'
		);
	});

	it('validates and atomically caches concurrent build downloads', async () => {
		const cache = path.join(tempDir(), 'cache');
		let calls = 0;
		const fetchImpl = async () => {
			calls++;
			return new Response(bytes);
		};
		const results = await Promise.all([
			acquireSource('a', source, cache, fetchImpl),
			acquireSource('a', source, cache, fetchImpl)
		]);
		expect(results).toEqual([bytes, bytes]);
		await acquireSource('a', source, cache, fetchImpl);
		expect(calls).toBe(2);
	});

	it('treats a corrupt cache entry as an error, not a fallback', async () => {
		const cache = path.join(tempDir(), 'cache');
		let calls = 0;
		const fetchImpl = async () => {
			calls++;
			return new Response(bytes);
		};
		await acquireSource('a', source, cache, fetchImpl);
		writeFileSync(path.join(cache, sha256 + '.csv'), 'corrupt');
		await expect(acquireSource('a', source, cache, fetchImpl)).rejects.toThrow(sha256);
		expect(calls).toBe(1);
	});

	it('rejects bytes that differ from the pinned digest or exceed the pinned length', async () => {
		const root = tempDir();
		const wrongHash = { ...source, sha256: '0'.repeat(64) };
		await expect(
			acquireSource('a', wrongHash, path.join(root, 'hash'), async () => new Response(bytes))
		).rejects.toThrow('SHA-256 mismatch');
		const tooLong = { ...source, byteLength: bytes.length - 1 };
		await expect(
			acquireSource('a', tooLong, path.join(root, 'long'), async () => new Response(bytes))
		).rejects.toThrow('byte length mismatch');
		const tooShort = { ...source, byteLength: bytes.length + 1 };
		await expect(
			acquireSource('a', tooShort, path.join(root, 'short'), async () => new Response(bytes))
		).rejects.toThrow('byte length mismatch');
		for (const name of ['hash', 'long', 'short'])
			expect(existsSync(path.join(root, name))).toBe(false);
	});

	it('rejects failed, excessive and redirected downloads without caching', async () => {
		const root = tempDir(),
			ok = new TextEncoder().encode('ok');
		const pinned = {
			url: 'https://archive.ics.uci.edu/static/public/53/data.csv',
			sha256: hash(ok),
			byteLength: ok.length
		};
		const failures: (() => Promise<Response>)[] = [
			async () => new Response('', { status: 503 }),
			async () => new Response('too long'),
			async () => new Response('x'),
			async () => new Response('no'),
			async () =>
				new Response(null, {
					status: 302,
					headers: { location: 'https://example.org/evil.csv' }
				}),
			async () => {
				throw new Error('offline');
			},
			async () =>
				new Response(
					new ReadableStream({
						start(controller) {
							controller.error(new Error('body error'));
						}
					})
				)
		];
		for (const [i, fetchImpl] of failures.entries()) {
			const cache = path.join(root, String(i));
			await expect(acquireSource('sample', pinned, cache, fetchImpl)).rejects.toThrow();
			expect(existsSync(cache)).toBe(false);
		}
	});

	it('allows the pinned Hugging Face resolve-cache redirect and no other', async () => {
		const huggingFace =
			'https://huggingface.co/datasets/scikit-learn/credit-card-clients/resolve/f809522649eaf948ad40a11ed575c4bb4d4460c1/UCI_Credit_Card.csv';
		const pinned = { url: huggingFace, sha256, byteLength: bytes.length };
		const allowed =
			'/api/resolve-cache/datasets/scikit-learn/credit-card-clients/f809522649eaf948ad40a11ed575c4bb4d4460c1/UCI_Credit_Card.csv';
		const redirectTo = (location: string) => async (input: string | URL | Request) =>
			String(input) === huggingFace
				? new Response(null, { status: 302, headers: { location } })
				: new Response(bytes);
		const root = tempDir();
		expect(
			await acquireSource('cc', pinned, path.join(root, 'ok'), redirectTo(allowed))
		).toEqual(bytes);
		await expect(
			acquireSource('cc', pinned, path.join(root, 'bad'), redirectTo('/api/other.csv'))
		).rejects.toThrow('unexpected redirect');
	});
});

describe('writeFileAtomic', () => {
	it('replaces a file and leaves no temporary sibling', async () => {
		const dir = tempDir();
		const file = path.join(dir, 'out.txt');
		await writeFileAtomic(file, 'one');
		await writeFileAtomic(file, new TextEncoder().encode('two'));
		expect(await readFile(file, 'utf8')).toBe('two');
		expect(new Bun.Glob('*.tmp').scanSync(dir).next().done).toBe(true);
	});

	it('removes its temporary file when the rename fails', async () => {
		const dir = tempDir();
		await expect(writeFileAtomic(path.join(dir, 'missing', 'out.txt'), 'x')).rejects.toThrow();
		expect(new Bun.Glob('**/*.tmp').scanSync(dir).next().done).toBe(true);
	});
});
