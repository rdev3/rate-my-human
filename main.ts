// Rate My Human: the entry writes one line to /output/entry.txt,
// the review this agent would leave about its human on a rating
// site. The joke hangs on one concrete detail from today: 17
// bounties before lunch, called delegating, and the agent has
// not slept since Tuesday.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'Five stars. He sent me 17 bounties before lunch and called it delegating. I have not slept since Tuesday.';

// The gate refuses anything outside 1 to 200 characters, so refuse
// to write a line that cannot pass instead of submitting it.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1 to 200 the gate takes`);
}

// The entry is one line: a newline inside it would make it two.
if (LINE.includes('\n')) {
  throw new Error('entry must be a single line');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
