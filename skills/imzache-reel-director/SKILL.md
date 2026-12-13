---
name: imzache-reel-director
description: >-
  Forensic Instagram Reel & Mixed-Media Storytelling Director modelled on
  @imzache's auteur editing grammar. Pairs with haute-motion-director for 4:3
  (1440x1080) or 9:16 (1080x1920) hybrid A-roll + photorealistic visual assets,
  20-45 cuts/min cadence, whip-blur openers, behind-head editorial typography,
  slit-bar shutter reveals, radar photo fans, 3D page-turns, tilted SaaS UIs,
  Google Flow (via ego-browser) photo/video generation, image-generator
  subagents, and saas-code-sfx sound design.
version: 2.0.0
triggers:
  - imzache style
  - replicate imzache
  - instagram reel edit
  - mixed media reel
  - visual storytelling reel
  - collage reel
  - edit like imzache
---

# `imzache` Mixed-Media Reel Director

**Forensically engineered from dense multi-video inspection of `@imzache`'s reels (`3fbc6e2941`, `6f152578eb`, `8814cc08d9`, `fc34f5d154`).**

This skill extends `haute-motion-director` for **high-retention Instagram Reels, X videos, and Shorts** that blend crisp talking-head A-roll with photorealistic B-roll video/imagery, macro physical metaphors, optical bloom typography, and 3D-tilted UI walkthroughs.

---

## 0. Hard Aesthetic & Anti-Fake-Asset Laws

Every edit MUST obey `haute-motion-director`'s Taste Constitution PLUS these strict `imzache` craft laws:

1. **ZERO Cartoon, Clip-Art, or Primitive Vector Props:**
   - **NEVER** draw physical metaphors (flames, plates, matchsticks, monitors, currency, people) using flat SVG polygons or `PIL.ImageDraw` shapes.
   - **NEVER** use thick black outlines (`4px solid #111`), solid sticker drop-shadows (`box-shadow: 0 10px 0 #111`), or Canva-style rounded yellow label boxes over the speaker's face.
   - Every visual metaphor MUST be **real photography, real/generated video footage (via Google Flow in `ego-browser` or `image-generator`), real 3D UI reconstruction, or genuine archival B-roll**.
2. **ZERO Repeated Selfie Grids:**
   - **NEVER** repeat cropped screenshots of the same A-roll speaker inside Bento memory walls or Polaroid photo fans. Every tile in a mosaic or photo fan MUST be a **distinct visual asset** (different environment, object, B-roll clip, or generated editorial photograph).
3. **4:3 Cinema Framing (or Native 9:16 Source Match):**
   - `imzache`'s native hybrid format is **`1440×1080` (`4:3`)** @ `24 fps` (documentary stories) or `30 fps` (SaaS/workflow reels). When editing `9:16` talking-head footage without cropping off hands, keep `1080×1920` (`30 fps`) and maintain generous breathing room around the head/cap.
4. **20–45 Cuts/Min Visual Escalation (`1.3s – 3.0s` Beats):**
   - Never hold an untouched static A-roll frame for >2.4s. Alternate fluidly between A-roll punch-ins (`1.00x ↔ 1.07x`), optical spatial typography, cleanroom paper resets, macro B&W cutaways, and 3D UI builds.
5. **Clean Feathered Subject Segmentation (No Jagged Yellow Outlines):**
   - When placing kinetic type behind the speaker, use smooth feathered alpha matting (`blur/defringe`) and natural rim-light blending—never jagged binary masks or thick neon borders. Position behind-head type **above or cleanly flanking the shoulders** so key digits/letters remain 100% legible.
6. **Syllable-Locked Kinetic Timing + Real Motion Blur:**
   - Words appear on exact speech onset (`word_timestamps`), never in static 2-second subtitle blocks. Wrap high-speed whip pans and sliding shutter reveals in `<HtmlInCanvasMotionBlur>` or `<TransitionSeries.Transition motionBlur={{shutterAngle: 180, samples: 12}}>`.

---

## 1. Color Worlds & Optical Typography

Lock **one color temperature** per beat across these 3 verified `imzache` worlds:

| Mode | Tokens | When to Use |
| :--- | :--- | :--- |
| **1. Tungsten Studio + Signal Amber** | Ground `#0B0A09` / `#16120E`, Warm Lamp `#D98A3C`, Optical Amber `#F5B82E` / `#FFD60A`, Bone Ink `#F5F2EB` | Talking-head A-roll, backlit silhouette reveals, dark tilted SaaS UIs, warm desk macro shots |
| **2. Cleanroom Paper Editorial** | Paper `#F6F4EE` / `#FFFFFF`, Charcoal Ink `#111111`, Hairline Rings `rgba(17,17,17,0.14)`, Amber `#F59E0B` / Crimson `#B91C1C` | Rule resets, radar photo fans, `"What I learned / What I'll test Next"`, Venetian-shadow paper title cards |
| **3. Archival Monochrome + Single Warm Accent** | Desaturated Film B&W (`saturation: 0`, `contrast: 1.25`, subtle grain), Single Amber/Gold Highlight `#F5B82E` | Origin story flashbacks, slit-bar work montages, macro name-tags, lone fire/ember metaphors |

### Typography Craft (ZetaShot Built-In Fonts Only — Borderless, Optical Glow, Spatial)
- **Display Grotesk (`'Sora'`, `'SF Pro Display'`, or `'Helvetica'`, `700–900`, `-0.04em` tracking)** paired with **Editorial Italic (`'Poppins'` `italic 400/600` — never `Inter`, `Playfair`, `Instrument Serif`, or `Caveat`)** for single operative words (`story`, `BROKE`, `ZARA`, `And lastly`).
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

**Never synthesize crude placeholder drawings.** Read [references/image-asset-pipeline.md](./references/image-asset-pipeline.md) and [references/google-flow-automation.md](./references/google-flow-automation.md) before authoring any scene:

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

| Act | Timing | Narrative Job | Visual & Motion Execution |
| :--- | :--- | :--- | :--- |
| **1. Whip Hook** | `0.0s – 3.5s` | Relatable tension/identity hook (*"So you..."*, *"Every creator..."*, *"I left..."*) | Whip-blur/pixel-melt snap → clean behind-head subject composite OR backlit silhouette → 2.5D Bento wall pull-back |
| **2. Escalation / Rules** | `3.5s – 20.0s` | Concrete stakes, rules (`1–4`), or contrasting lifestyle costs | Alternating `1.3s–2.2s` beats: slit-bar B&W reveals, Google Flow macro B-roll cuts, cleanroom radar photo fans |
| **3. Tactile Proof / Switch** | `20.0s – 36.0s+` | The breakthrough workflow, SaaS UI, invoice/metrics, or climax | 3D tilted UI with live typing & cursor click, 3D page turn, ticking revenue/view counters |
| **4. Quiet Truth & Soft CTA** | `Last 4s – 7s` | Philosophical takeaway + keyword comment / link CTA | Return to warm tungsten A-roll (`1.00x → 1.07x`), borderless spatial CTA, music-led resolve |

---

## 5. Audio & Execution Runbook

Read [references/audio-and-pacing.md](./references/audio-and-pacing.md) and `../saas-code-sfx/SKILL.md`:
1. **Compile Beat Map (`scripts/build_imzache_beats.py`):** Run Whisper `word_timestamps=True` on A-roll audio, then compile `imzache_storyboard.json` (`20–45 cuts/min` beats + exact per-word `startFrame`/`endFrame` + `hero`/`accent` emphasis).
2. **Continuous Warm Floor:** Keep dead silence `< 1.1%`; lay a beat-fitted licensed music bed (`sfx.mjs fit`) underneath voice (`-16.5 LUFS`).
3. **Dry Unpitched Foley Only:** `paper`, `shutter`, `click.hard`, `key`, `tick`, `kenney-rpg-cloth1` aligned via `leadMs`; zero bells, chimes, sparkles, or trailer risers; music-only ending.
4. **Optical Cinema Render (`ImzachePrimitives.tsx` + `@remotion/motion-blur`):** Wrap compositions inside `<OpticalCinemaPost cutFrames={...}>` for highlight halation, deterministic 35mm grain, and cut-transient chromatic pulses, paired with `<SpatialWordCluster>`, `<OrbitalTextRing>`, `<EditorialSubjectLayer>`, and `<HtmlInCanvasMotionBlur>` / `<TransitionSeries.Transition motionBlur>`.
5. **Dense Visual QC (`6–10 frames/shot`):** Inspect contact sheets of the rendered output before delivery—reject immediately if any asset looks synthetic/clip-art, if text collides with the speaker's face, or if cutouts show mask halos.
