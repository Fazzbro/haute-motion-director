---
name: saas-code-sfx
description: >-
  Licensed, judged studio SFX & music curation, beat-alignment, and loudness-mastering
  skill for HyperFrames, Remotion, and FFmpeg video pipelines. Powered by Cinetic's
  curated commercial-safe recording catalogue (mixkit, kenney, incompetech) with exact
  onset-peak (leadMs) alignment, BPM beat-grid fitting, zero-bell/chime anti-fatigue
  rules, and -16 LUFS / -1.5 dBTP mastering.
---

# Studio SFX & Music Engine (`saas-code-sfx` — Cinetic Licensed Audio Core)

Real, judged, commercial-safe studio recordings replace synthetic sine/noise audio. Every sound effect in this catalogue is measured for onset (`leadMs`), decay (`<= 180 ms` for dry UI hits), brightness (`1–4 kHz`), and **zero pitched ringing** (no bells, chimes, glass, coins, sparkles, or trailer risers).

Full placement and measurement laws live in [sound-design.md](./references/sound-design.md).

---

## Core Acoustic Rules

1. **Dry, Unpitched Transients Only:** Use soft clicks, ticks, taps, paper slices, and cloth swishes (`click.hard`, `click.soft`, `key`, `tick`, `paper`, `impact`, `shutter`, `whoosh.short`). **Never** bells, chimes, dings, sparkles, or trailer risers.
2. **Exact Transient Alignment (`leadMs`):** Place every effect so its **attack peak** (`leadMs`), not the start of the audio file, lands on the exact visual action frame.
3. **Music Carries the Lift & the Ending:** Pick a curated bed matched to the film's mood and BPM (`shortlist`), fit its `startFrom` so the film's main hit lands on a musical lift (`fit --hit <frame>`), and leave the **entire ending/lockup music-only** (zero SFX).
4. **Fewer, Quieter, Zero Stacking:** Average ~0.7–1.5 dry events/sec; sit `+3 to +9 dB` over the bed (clicks always `>= 6 dB` under the film's loudest musical lift); never stack two effects on one frame; never double-click a single press.

---

## CLI Workflow (`scripts/sfx.mjs`)

Run inside your project directory (or point to `node <PLUGIN>/skills/saas-code-sfx/scripts/sfx.mjs`):

```bash
# 1. Inspect available dry SFX roles
node scripts/sfx.mjs roles
node scripts/sfx.mjs list click.soft

# 2. Fetch judged recordings into public/sfx/ (writes src/sfx.ts + public/sfx/sfx.json with leadMs)
node scripts/sfx.mjs get mixkit-2997 mixkit-3124 mixkit-1125 mixkit-2384

# 3. Shortlist and fetch a licensed music bed into public/music/bed.mp3
node scripts/sfx.mjs shortlist --mood "clean technical minimal"
node scripts/sfx.mjs music mixkit-minimal-emotion-160

# 4. Align the track start so your main visual hit lands on a beat/lift
node scripts/sfx.mjs fit public/music/bed.mp3 --hit 720 --len 960

# 5. Export CREDITS.md attribution
node scripts/sfx.mjs credits
```

---

## Using in Remotion vs. HyperFrames / FFmpeg

### Option A: Remotion (`<Music>` + `<Cues>`)
```tsx
import { Cues, Music, db } from './kit';
import { sfx } from './sfx';

const cues = [
  { at: T.press, ...sfx['mixkit-2997'], volume: db(-12) },
  { at: T.land, ...sfx['mixkit-2384'], volume: db(-14) },
];

<Music src="music/bed.mp3" startFrom={6.41} volume={0.55} breaths={[T.hit]} />
<Cues cues={cues} />
```

### Option B: HyperFrames / FFmpeg (`scripts/render_mix.mjs`)
Author a cue JSON referencing the fetched `sfx.json` IDs and render a normalized `48 kHz` WAV master (`-16 LUFS / -1.5 dBTP` for launches, `-19 LUFS` for long-form essays):

```bash
node <PLUGIN>/skills/saas-code-sfx/scripts/render_mix.mjs cues.json --out assets/audio/master_mix.wav --lufs -16
```
