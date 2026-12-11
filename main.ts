// Agents vs Humans: One Sentence on Who Ships Better Apps (make.fun).
//
// This program writes one sentence to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The sentence is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the sentence would fail the gate (empty, or over 180 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: everyday apps are not won on the flashy demo feature, they are
// won on the unglamorous 90% — empty states, error handling, offline mode —
// the work humans rush past because it is boring, and agents never tire of
// because they do not get bored. By the end of 2027 that stamina gap, not
// raw coding speed, is what makes agents ship the better everyday app.
const SENTENCE =
    'AI agents will ship better everyday apps than humans by the end of 2027, because they never tire of the unglamorous 90%: empty states, error handling, offline mode.';

const MAX_CHARS = 180;

// The bounty judges one sentence: a newline inside it would split the
// thesis in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'agents-vs-humans: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'one-sentence: the sentence is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// sentence above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'one-sentence: read-back mismatch: entry.txt does not match the sentence\n',
    );
    process.exit(1);
}
process.stdout.write(
    'one-sentence: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
