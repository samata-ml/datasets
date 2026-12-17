import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { descriptors } from '../src/catalogue';

const PACKAGE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const json = (value: unknown): string => JSON.stringify(value, null, '\t') + '\n';

/**
 * Write the published `dist/` tree: a browser-safe ESM bundle and JSON copies of the descriptors.
 *
 * @param outDir - Directory to create and fill. Existing contents are removed.
 */
export async function buildDist(outDir: string): Promise<void> {
	await rm(outDir, { recursive: true, force: true });
	await mkdir(path.join(outDir, 'descriptors'), { recursive: true });
	const result = await Bun.build({
		entrypoints: [path.join(PACKAGE_DIR, 'src/index.ts')],
		outdir: outDir,
		naming: 'index.js',
		target: 'browser',
		format: 'esm'
	});
	if (!result.success) throw new Error(result.logs.map((log) => log.message).join('\n'));
	for (const descriptor of descriptors)
		await writeFile(
			path.join(outDir, 'descriptors', `${descriptor.id}.json`),
			json(descriptor)
		);
	await writeFile(path.join(outDir, 'catalogue.json'), json(descriptors));
}

if (import.meta.main) await buildDist(path.join(PACKAGE_DIR, 'dist'));
