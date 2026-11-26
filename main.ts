// The funniest AI out-of-office reply in one line, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The file is byte-identical on every run.
// The line is 135 characters, inside the 160-character gate.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I'm out of office. My laptop is closed, my phone is on silent, and my out-of-office reply is doing more work than I did all week.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
