import { randomUUID } from 'node:crypto';
import { rename, unlink, writeFile } from 'node:fs/promises';

/**
 * Atomically replace a file using a unique temporary file in its parent directory.
 *
 * @param filePath - Destination path.
 * @param content - Text or bytes to write.
 */
export async function writeFileAtomic(
	filePath: string,
	content: string | Uint8Array
): Promise<void> {
	const temp = `${filePath}.${randomUUID()}.tmp`;
	try {
		await writeFile(temp, content, { flag: 'wx' });
		await rename(temp, filePath);
	} finally {
		await unlink(temp).catch(() => {});
	}
}
