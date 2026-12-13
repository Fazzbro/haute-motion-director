---
name: imzache-reel-director
description: >-
  Forensic Instagram Reel & Mixed-Media Storytelling Director modelled on
  @imzache's auteur editing grammar. Pairs with haute-motion-director for 4:3
  (1440x1080) or 9:16 (1080x1920) hybrid A-roll + photorealistic visual assets,
  connected camera moves, whip-blur openers, behind-head editorial typography,
  slit-bar shutter reveals, radar photo fans, 3D page-turns, tilted SaaS UIs,
  Google Flow (via ego-browser) photo/video generation, image-generator
  subagents, and saas-code-sfx sound design.
  Use for imzache style, Instagram reel editing, visual storytelling, collage
  reels and multilingual short-form edits with translated kinetic captions.
metadata:
  version: "2.2.0"
---

# `imzache` Mixed-Media Reel Director

**Forensically engineered from dense multi-video inspection of `@imzache`'s reels (`3fbc6e2941`, `6f152578eb`, `8814cc08d9`, `fc34f5d154`).**

This skill extends `haute-motion-director` for **high-retention Instagram Reels, X videos, and Shorts** that blend crisp talking-head A-roll with photorealistic B-roll video/imagery, macro physical metaphors, optical bloom typography, and 3D-tilted UI walkthroughs.

---

Start with [directing connected shots](./references/connected-shots.md). When references are provided, study the soundtrack and use [the frame inspector](./scripts/inspect_reference.py) to review consecutive frames around transitions. Map what the viewer follows across each change. Plan the outgoing shot and the incoming shot together before choosing effects. Record the anchor, layers, motion, readable hold and sound cue in the storyboard. Keep observations separate from techniques invented for the new edit.

Read [the reference timing and translated edit guide](./references/portrait-and-translated-edits.md) before cutting supplied footage. For multilingual edits, use the reviewed phrase workflow and [caption checker](./scripts/phrase_cues.py). Source timing and delivery preferences take priority over the sample beat lengths and frame sizes below.

## 0. Hard Aesthetic & Anti-Fake-Asset Laws

Every edit MUST obey `haute-motion-director`'s Taste Constitution PLUS these strict `imzache` craft laws:

1. **ZERO Cartoon, Clip-Art, or Primitive Vector Props:**
   - **NEVER** draw physical metaphors (flames, plates, matchsticks, monitors, currency, people) using flat SVG polygons or `PIL.ImageDraw` shapes.
   - **NEVER** use thick black outlines (`4px solid #111`), solid sticker drop-shadows (`box-shadow: 0 10px 0 #111`), or Canva-style rounded yellow label boxes over the speaker's face.
   - Every visual metaphor MUST be **real photography, real/generated video footage (via Google Flow in `ego-browser` or `image-generator`), real 3D UI reconstruction, or genuine archival B-roll**.
2. **ZERO Repeated Selfie Grids:**
   - **NEVER** repeat cropped screenshots of the same A-roll speaker inside Bento memory walls or Polaroid photo fans. Every tile in a mosaic or photo fan MUST be a **distinct visual asset** (different environment, object, B-roll clip, or generated editorial photograph).
3. **4:3 Cinema Framing (or Native 9:16 Source Match):**
   - All four studied reels use 4:3 at 24, 29.97 or 30 fps. Match requested delivery and preserve the source cadence. Test a 4:3 composite for lateral motion when it suits the brief. Check the eyes, hands and dialogue crop before committing. Keep a vertical composition for vertical delivery.
4. **Pace by meaning and motion:**
   - Use the observed 20–45 cuts/min as a comparison only. A single camera move can carry several speech beats. Hold on a readable result or a strong performance. Change the scene when the next idea calls for it.
5. **Clean Feathered Subject Segmentation (No Jagged Yellow Outlines):**
   - Feather and defringe the matte. Brief, clean accent contours can separate a graphic cutout from a busy collage. Keep natural edges in the studio. Check hair, hands and jacket seams against light and dark backgrounds, including every transition frame.
6. **Syllable-Locked Kinetic Timing + Real Motion Blur:**
   - Align matching words to speech onsets. For translations, time short phrases to their corresponding spoken ideas and leave a clean reading hold. Wrap high-speed whip pans and sliding shutter reveals in `<HtmlInCanvasMotionBlur>` or `<TransitionSeries.Transition motionBlur={{shutterAngle: 180, samples: 12}}>`.

---

## 1. Color Worlds & Optical Typography

Lock **one color temperature** per beat across these 3 verified `imzache` worlds:

| Mode | Tokens | When to Use |
| :--- | :--- | :--- |
| **1. Tungsten Studio + Signal Amber** | Ground `#0B0A09` / `#16120E`, Warm Lamp `#D98A3C`, Optical Amber `#F5B82E` / `#FFD60A`, Bone Ink `#F5F2EB` | Talking-head A-roll, backlit silhouette reveals, dark tilted SaaS UIs, warm desk macro shots |
| **2. Cleanroom Paper Editorial** | Paper `#F6F4EE` / `#FFFFFF`, Charcoal Ink `#111111`, Hairline Rings `rgba(17,17,17,0.14)`, Amber `#F59E0B` / Crimson `#B91C1C` | Rule resets, radar photo fans, `"What I learned / What I'll test Next"`, Venetian-shadow paper title cards |
| **3. Archival Monochrome + Single Warm Accent** | Desaturated Film B&W (`saturation: 0`, `contrast: 1.25`, subtle grain), Single Amber/Gold Highlight `#F5B82E` | Origin story flashbacks, slit-bar work montages, macro name-tags, lone fire/ember metaphors |

### Typography in motion
- Pair a tight, heavy sans with a contrasting script or italic for one key word. Use a compact face for large numerals. Match available licensed fonts by shape and readability. Keep rays behind text, protect the face and reserve depth or reflective highlights for a payoff.
- **Optical Treatment:** Soft ambient text glow (`text-shadow: 0 0 28px rgba(245, 184, 46, 0.35), 0 8px 24px rgba(0,0,0,0.8)`) or clean borderless solid highlight wipe (`background: #F5B82E; color: #111111; padding: 4px 14px`)—**never** thick black outline strokes or cartoon box shadows.

---

## 2. The 9 Signature `imzache` Mixed-Media Primitives

Full engineering specs live in [references/motion-primitives.md](./references/motion-primitives.md) and [templates/ImzachePrimitives.tsx](./templates/ImzachePrimitives.tsx):

1. **Whip-Blur / Pixel-Melt Snap Opener (`0.00s – 0.33s`)**: 4–6 frame directional horizontal blur sweep or mosaic pixelate dissolve snapping onto frame 1 of the speaker mid-gesture.
2. **Feathered Foreground Subject + Behind-Head Editorial Type**: Soft-matted foreground speaker (`z=20`) layered in front of radial light streaks, desaturated editorial photo tiles, and giant condensed headlines (`CREATOR`, `$30,000`) positioned clearly above/around shoulders.
3. **3D Perspective Bento Memory Wall**: Tilted `perspective(1400px)` mosaic grid (`rotateX/rotateY/rotateZ`) filled with **diverse B-roll video clips & photographs**, fine hairline/yellow grid dividers, and animated curved vector arrows.
4. **Slit-Bar Shutter Reveal**: 5 horizontal mask strips opening at staggered `2-frame` offsets with motion blur over high-contrast B&W footage before locking full-frame.
5. **Concentric Radar Ring + 3D Fanned Photo Stack**: Cleanroom `#FFFFFF` canvas with rotating `1px` concentric circles; 5–7 distinct archival photographs fan out in 3D, launch upward off-frame, and snap into rotating arc brackets (`Next`).
6. **3D Magazine / Book Page-Turn Morph**: Real curved spine (`rotateY: 0deg → -172deg`) with dynamic fold shadow turning physically from an editorial spread into a moody desk scene.
7. **Spatial Word Scatter & Orbital `<textPath>` Type**: Mixed sans + brush/serif phrases placed in clean negative space around hands/props, or curving around a center subject along an animated SVG circle.
8. **Tilted 3D Live App / SaaS UI + Magnified Cursor & Odometer**: Software interfaces in 3D perspective (`rotateY/rotateX`), real character-by-character typing, SVG pointer clicks (`scale: 0.94`), sky-blue notification reveals, and ticking metric counters (`$5,646 → $6,900`, `2.8M`).
9. **2.5D Photorealistic Camera-Mapped Depth & Macro Prop Cuts**: Multi-plane photorealistic scenes (foreground prop + midground desk/environment + background sky/lamp bokeh generated via **Google Flow** or `image-generator`) with continuous subtle dolly push-in (`1.00x → 1.12x`) and film halation.

---

## 3. Visual Asset Generation Pipeline (Google Flow in Ego + `image-generator`)

Inventory supplied clips, verified licensed footage and live product captures first. Use the generation workflow below only for missing assets. **Never synthesize crude placeholder drawings.** Read [references/image-asset-pipeline.md](./references/image-asset-pipeline.md) and [references/google-flow-automation.md](./references/google-flow-automation.md) before authoring any scene:

1. **Build `asset_manifest.json`:** List every distinct B-roll clip, photorealistic prop, texture plate, and multi-plane background needed across all beats.
2. **Primary Generator — Invoke Google Flow in Ego (`ego-browser`):**
   - Open **Google Flow** (`https://labs.google/fx/tools/flow`) inside `ego-browser` using the user's logged-in browser profile.
   - Prompt **yourself** for both **photorealistic images** (macro props, Venetian-blind textured paper, B&W lifestyle shots, product mockups) AND **cinematic B-roll video clips** (camera dolly shots, glowing embers, busy desk/gym/restaurant B-roll, pouring rain, CRT screen macro) tailored to exact beat durations and aspect ratios.
   - Download outputs directly into `assets/generated/` and verify every clip/image with `ffprobe` / `read_file`.
3. **Parallel Subagent Option — `image-generator`:**
   - For rapid standalone photorealistic stills, dispatch `image-generator` subagents in parallel and copy outputs from their artifact directory into `assets/generated/`.
4. **Clean Alpha Matting (`scripts/matte_subject.py` & `scripts/cutout_asset.py`):**
   - Segment foreground A-roll subjects using `scripts/matte_subject.py` (MediaPipe probability map + pure-OpenCV Fast Guided Filter edge alignment + color decontamination—zero jagged masks or outlines).
   - Strip isolated studio backgrounds on props using `scripts/cutout_asset.py` (`--feather 1.2`).

---

## 4. The 4-Act `imzache` Reel Story Grammar

The times illustrate a longer reel. On short cuts, protect the proof and CTA by compressing the setup and mapping each act to the dialogue.

| Act | Timing | Narrative Job | Visual & Motion Execution |
| :--- | :--- | :--- | :--- |
| **1. Whip Hook** | `0.0s – 3.5s` | Relatable tension/identity hook (*"So you..."*, *"Every creator..."*, *"I left..."*) | Whip-blur/pixel-melt snap → clean behind-head subject composite OR backlit silhouette → 2.5D Bento wall pull-back |
| **2. Escalation / Rules** | `3.5s – 20.0s` | Concrete stakes, rules (`1–4`), or contrasting lifestyle costs | Alternating `1.3s–2.2s` beats: slit-bar B&W reveals, Google Flow macro B-roll cuts, cleanroom radar photo fans |
| **3. Tactile Proof / Switch** | `20.0s – 36.0s+` | The breakthrough workflow, SaaS UI, invoice/metrics, or climax | 3D tilted UI with live typing & cursor click, 3D page turn, ticking revenue/view counters |
| **4. Quiet Truth & Soft CTA** | `Last 4s – 7s` | Philosophical takeaway + keyword comment / link CTA | Return to warm tungsten A-roll (`1.00x → 1.07x`), borderless spatial CTA, music-led resolve |

---

## 5. Audio & Execution Runbook

Read [references/audio-and-pacing.md](./references/audio-and-pacing.md) and `../saas-code-sfx/SKILL.md`:
1. **Compile the beat map.** Run `python scripts/build_imzache_beats.py transcript.json storyboard.json --fps 24` on word-timed speech, using the output frame rate. Treat the proposals as a draft. Fill the motion plan before rendering. For translated captions follow the phrase workflow above.
2. **Continuous Warm Floor:** Keep dead silence `< 1.1%`; lay a beat-fitted licensed music bed (`sfx.mjs fit`) underneath voice (`-16.5 LUFS`).
3. **Sound design.** Align the recorded peak or contact using the cue lead time. Use short tactile sounds, lower the music before a key reveal and leave room for speech. Let the bed resolve after the final action.
4. **Optical Cinema Render (`ImzachePrimitives.tsx` + `@remotion/motion-blur`):** Wrap compositions inside `<OpticalCinemaPost cutFrames={...}>` for highlight halation, deterministic 35mm grain, and cut-transient chromatic pulses, paired with `<SpatialWordCluster>`, `<OrbitalTextRing>`, `<EditorialSubjectLayer>`, and `<HtmlInCanvasMotionBlur>` / `<TransitionSeries.Transition motionBlur>`.
5. **Check the encoded file.** Review every frame around transitions and sample holds at phone size. Inspect lettering, matte edges, seam frames, audio sync and the final spoken syllable. Run the frame inspector on the export for a direct comparison. Confirm that any workflow shown or claimed reflects the tools actually used.
