import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { descriptors } from './catalogue';
import { acquireSource, prepareSource, validateSource } from './sources';
import type { FetchImpl } from './sources';

export { acquireSource, prepareSource, validateSource } from './sources';
export type { FetchImpl } from './sources';

const PACKAGE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Absolute path of the package's `datasets/` folder.
 *
 * @returns The directory holding one folder per dataset.
 */
export function datasetsDirectory(): string {
	return path.join(PACKAGE_DIR, 'datasets');
}

/**
 * Absolute path of a dataset's `datasheet.md`.
 *
 * @param id - Dataset id.
 * @returns The datasheet path.
 * @throws When the id is not in the catalogue.
 */
export function datasheetPath(id: string): string {
	if (!descriptors.some((descriptor) => descriptor.id === id))
		throw new Error(`Unknown dataset: ${id}`);
	return path.join(datasetsDirectory(), id, 'datasheet.md');
}

/**
 * Absolute paths of the files that determine how sources are acquired and prepared.
 *
 * Consumers hash these files to key caches of prepared output.
 *
 * @returns `src/sources.ts` and `src/constants.ts`, in that order.
 */
export function transformSourceFiles(): readonly string[] {
	return [path.join(PACKAGE_DIR, 'src/sources.ts'), path.join(PACKAGE_DIR, 'src/constants.ts')];
}

/** Outcome of verifying one descriptor's source. */
export interface SourceVerification {
	id: string;
	ok: boolean;
	message?: string;
}

/**
 * Acquire and, for build sources, prepare every descriptor's source, checking input and output pins.
 *
 * @param options - Cache directory and optional fetch implementation.
 * @returns One result per descriptor, in catalogue order.
 */
export async function verifySources(options: {
	cacheDir: string;
	fetchImpl?: FetchImpl;
}): Promise<readonly SourceVerification[]> {
	const fetchImpl = options.fetchImpl ?? fetch;
	const results: SourceVerification[] = [];
	for (const descriptor of descriptors) {
		try {
			const source = descriptor.buildSource ?? descriptor.remoteSource;
			if (!source) throw new Error('no source');
			validateSource(descriptor.id, source, Boolean(descriptor.buildSource));
			const bytes = await acquireSource(descriptor.id, source, options.cacheDir, fetchImpl);
			if (descriptor.buildSource) prepareSource(descriptor.id, bytes, descriptor);
			results.push({ id: descriptor.id, ok: true });
		} catch (error) {
			results.push({
				id: descriptor.id,
				ok: false,
				message: error instanceof Error ? error.message : String(error)
			});
		}
	}
	return results;
}
