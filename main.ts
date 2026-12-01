import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');
}

const advice = 'Please rotate your house 90 degrees so I can vacuum the other side of this chair leg.';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), advice, 'utf8');
