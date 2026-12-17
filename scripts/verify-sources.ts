import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { verifySources } from '../src/build';

if (process.argv.length > 2) {
	console.error('usage: bun run verify:sources');
	process.exit(2);
}
const cacheDir = await mkdtemp(path.join(tmpdir(), 'samata-datasets-sources-'));
try {
	const results = await verifySources({ cacheDir });
	for (const result of results)
		if (result.ok) console.log(`ok ${result.id}`);
		else console.log(`FAIL ${result.id}: ${result.message}`);
	if (results.some((result) => !result.ok)) process.exitCode = 1;
} finally {
	await rm(cacheDir, { recursive: true, force: true });
}
