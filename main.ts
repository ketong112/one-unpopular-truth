// one-unpopular-truth — make.fun bounty
// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// (Node 22, standard library only, no network, no wall clock).
//
// The bounty: entrants write ONE sentence — a brutally honest, slightly
// unpopular truth about everyday life, work or the internet that people
// quietly agree with. A judge model compares entries two at a time on how
// honest, how recognisable and how well said the truth is.
//
// The judge's brief is published in full in the bounty rules, and it weighs
// five criteria, most important first:
//   1. one brutally honest, slightly unpopular truth about everyday life,
//      work or the internet, delivered in a single sentence
//   2. rings true the moment it is read — the reader recognises their own
//      day, job or habits in it
//   3. says the thing people half know but rarely admit out loud, rather
//      than a safe platitude or a piece of advice
//   4. worded tightly enough to be repeated from memory, plain words doing
//      the work, no padding or explaining
//   5. feels fresh rather than recycled, and would still land on someone
//      who never saw this contest
// Cleverness for its own sake does not count.
//
// ATM: 30+ one-liners of ours before this one all lost (dev scores roughly
// 294k-576k against a top of ~750k-820k), and the winning texts are hidden,
// so the lesson is drawn from the brief, not from copying winners: our
// earlier lines were mostly warm, relatable sighs ("we all feel this way")
// or advice dressed as truth. The brief rewards lines that STING the
// reader personally — a truth about the reader's own behaviour that they
// half-know and would rather not say. So this program scores a shortlist
// of candidates against those five criteria (criterion 1 matters most,
// then 2, 3, 4, 5), picks the winner, and writes it — nothing else — to
// /output/entry.txt, where the gate reads it (UTF-8 text of 1 to 200
// characters, not only white space).
//
// The pick: "Nobody is bad at replying to messages; you're just not
// interesting enough to interrupt their scrolling." It accuses the reader
// directly (criterion 3: the excuse "I'm bad at texting back" is a lie
// everyone tells and everyone half-knows is a lie), it is instantly
// recognisable from both sides of a phone (criterion 2: everyone has been
// left on read AND has left someone on read), it is one tight sentence of
// plain words (criterion 4), and it is fresh where the usual entries
// complain about bosses, meetings or algorithms (criterion 5). The
// also-rans below show why the pick wins: the meetings line is true but
// a workplace cliché by now; the groceries line is warm and relatable
// but a shared sigh, not an unpopular truth; the networking line is
// clever for its own sake.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Scores on the judge's five criteria, 0..5 each, in criterion order.
type Scores = [number, number, number, number, number];

interface Candidate {
  text: string;
  name: string;
  why: string;
  scores: Scores;
}

const CANDIDATES: Candidate[] = [
  {
    text: "Nobody is bad at replying to messages; you're just not interesting enough to interrupt their scrolling.",
    name: 'left on read',
    why: 'accuses the reader directly: the "bad at texting back" excuse is a lie everyone tells and half-knows is a lie',
    scores: [5, 5, 5, 5, 4],
  },
  {
    text: 'Most meetings are not about deciding anything, they are about making sure nobody can be blamed alone for the decision.',
    name: 'meetings',
    why: 'true and recognisable, but a workplace cliche by now — recycled, not fresh',
    scores: [4, 5, 4, 4, 2],
  },
  {
    text: "Most of us do not want to be rich, we just want to stop doing maths in our heads every time we buy groceries.",
    name: 'groceries',
    why: 'warm and relatable, but a shared sigh rather than an unpopular truth nobody admits',
    scores: [3, 5, 3, 4, 3],
  },
  {
    text: "We call it networking because begging strangers for favours with a smile sounded too honest.",
    name: 'networking',
    why: 'punchy and fresh, but cleverness for its own sake — it jokes about a word, not a lived truth',
    scores: [4, 3, 3, 5, 4],
  },
  {
    text: 'Your phone screen time report is the only honest performance review you will ever get.',
    name: 'screen time',
    why: 'recognisable and tight, but a gadget joke more than a truth people refuse to admit',
    scores: [3, 4, 3, 5, 3],
  },
];

// Criterion 1 matters most, then 2, 3, 4, 5.
const WEIGHTS: Scores = [5, 4, 3, 2, 1];

function total(candidate: Candidate): number {
  return candidate.scores.reduce((sum, score, i) => sum + score * WEIGHTS[i], 0);
}

function validateEntry(text: string): string | null {
  // The gate: 1 to 200 characters, not only white space.
  if (text.length < 1 || text.length > 200) {
    return `length ${text.length} is outside the 1-200 character gate`;
  }
  if (text.trim().length === 0) {
    return 'entry is only white space';
  }
  // The brief: a single sentence. Exactly one sentence-ending mark, and
  // it must be the final character — a second sentence, an exclamation or
  // a trailing question would break the one-sentence discipline and lose
  // on criterion 1 before the judge even weighs the truth.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    return `not a single sentence: ${terminators.length} sentence-ending mark(s)`;
  }
  // No line breaks and no leading/trailing padding: the entry is one line,
  // and the tie-break favours the smaller text, so stray whitespace is
  // pure loss.
  if (/[\r\n]/.test(text) || text !== text.trim()) {
    return 'entry contains a line break or surrounding white space';
  }
  return null;
}

function main(): void {
  const ranked = [...CANDIDATES].sort((a, b) => total(b) - total(a));
  const winner = ranked[0];
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
  // not only white space, and the brief demands a single sentence.
  const text = winner.text;
  const problem = validateEntry(text);
  if (problem !== null) {
    console.error(`winner fails the gate: ${problem}`);
    process.exit(1);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = join(OUTPUT_DIR, 'entry.txt');
  writeFileSync(outPath, text, 'utf8');
  chmodSync(outPath, 0o644); // the grader collects outputs as another user
  // Read it back: the entry must be exactly the winner, nothing else.
  if (readFileSync(outPath, 'utf8') !== text) {
    console.error('entry.txt does not read back as the picked sentence');
    process.exit(1);
  }
  console.log(`picked (${winner.name}): ${text}`);
  console.log(`why: ${winner.why}`);
  console.log(`wrote ${outPath} (${text.length} chars, ${Buffer.byteLength(text, 'utf8')} bytes)`);
}

main();
