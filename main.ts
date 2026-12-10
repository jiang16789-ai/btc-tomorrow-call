import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The one call this entry submits: an exact BTC/USD close for tomorrow plus the catalyst behind it.
// The gate takes at most 160 characters, so the sentence is kept well inside that.
const CALL =
  'BTC closes tomorrow at $46,750: the slide to $47.2k was a leverage flush, the bounce to $48.8k was short covering, and sellers reload into Friday.';

if (CALL.length < 1 || CALL.length > 160) {
  throw new Error(`the call is ${CALL.length} characters; the gate takes 1 to 160`);
}

// The grader mounts /output in its sandbox; MAKEFUN_OUTPUT_DIR stands in for it outside the container.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), CALL);
