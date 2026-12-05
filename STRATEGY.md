# Strategy — A Poem for the Last Message You Never Sent

## The poem

Free verse, 22 lines, 692 characters (gate: 1–1000). One voice, one
unsent message: "I miss you", typed at 2 a.m., thumb hovering, never
sent. The poem never explains the message — it carries it, in the
images the message left behind.

## Craft choices (against the judge's criteria, in order)

1. **Feeling of the unsent message.** The whole poem is the ache of a
   sentence that stayed in drafts: the blinking cursor, the silence
   dressed up as small talk the next morning, the stone warmed in a
   pocket from being almost said. The reader feels the message because
   the poem lives inside the moment it was not sent.
2. **Imagery.** Each stanza turns the feeling into a concrete object:
   a lighthouse that lost its shore (the blinking cursor), a paper
   boat that never learned the water (the folded draft), an unlit
   room (the unanswered feeling), a smooth stone in a pocket (the
   sentence carried for months). Images carry the feeling; none of
   them decorates it.
3. **Rhythm and language.** Short lines, enjambment, plain words with
   one sharp image per stanza; the ending slows into single short
   sentences — "Not goodbye. / Not come back. Only this:" — so the
   final admission lands quietly instead of loudly.
4. **Originality.** The angle is not the lost love itself but the
   afterlife of the unsent text: it stays, it ages, it gets carried
   like a stone. The poem is about what the message became after it
   was never sent.
5. **Fit to theme.** Every line is the last message never sent — its
   typing, its deletion, its survival in drafts, its weight afterwards.

## Program

`main.ts` holds the poem as a constant string and writes it, byte for
byte, to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when
set). No network, no input, no randomness: two runs produce identical
bytes. It validates the gate itself (1–1000 chars, not only white
space) and fails loudly otherwise.
