// "A Poem for the Last Message You Never Sent" — make.fun entry.
//
// Writes ONE original poem, in English, to /output/entry.txt:
// the last message never sent — typed at 2 a.m. and deleted.
// Deterministic: the same bytes on every run (the harness requires
// byte-identical runs), stdlib only, no network, no input data.
// The gate requires 1-1000 UTF-8 characters, not only white space;
// the program fails loudly instead of shipping an invalid entry.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const POEM = `I typed it at 2 a.m., thumb hovering —
I miss you — then watched the cursor blink
like a lighthouse that had lost its shore.

I never pressed send. The words stayed folded
in the dark of the drafts, a paper boat
that never learned the water.

By morning I had dressed the silence up:
a joke, a meme, a how's the weather.
You answered with a thumbs-up, and somewhere
a small room in me went unlit.

I still carry it, that unsent sentence,
a stone warmed in my pocket, smooth
from all the times I almost said it.

Some nights I take it out just to hear
the shape of what I meant. Not goodbye.
Not come back. Only this:
I was here. I loved you. I was afraid
to say it plain, and lose the saying.`;

function main(): void {
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 1000
  // characters, not only white space.
  if (POEM.length < 1 || POEM.length > 1000) {
    throw new Error(`entry is ${POEM.length} chars, must be 1-1000`);
  }
  if (!POEM.trim()) {
    throw new Error("entry is only white space");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, POEM, "utf-8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${outPath} (${POEM.length} chars)`);
  console.log(POEM);
}

main();
