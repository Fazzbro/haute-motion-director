# Haute Motion Director Plugin

Modular Antigravity plugin bundling auteur motion direction, Remotion markup/motion blur, kinetic typography, procedural studio backdrops, and procedural sound design skills for SaaS product videos and motion graphics.

## Triple Execution System: Replication, From-Scratch & Long-Form (8+ Min)

Haute Motion Director (`v4.0.0`) enforces industry-standard film continuity (`references/creative-editing-grammar.md`), ZetaShot's built-in font system (`Sora`, `SF Pro Display`, `Helvetica`, `Poppins`, plus `Geist`/`JetBrains Mono` strictly for dev/CAD telemetry), and supports three production-grade operational pathways:

1. **Pathway A: High-Density Motion Forensics & Replication** (When reference footage is provided):
   - Dense frame sampling ($6–10\text{ frames/cut}$) to eliminate static slide blind spots.
   - Forensic mapping of the 7 Motion Signatures (rotational recoil, active feed scrolling, data ticking, tactile click depression, staggered cascades, 3D spatial drift, staccato kinetic type).

2. **Pathway B: Autonomous From-Scratch Auteur Creation** (When creating from a GitHub repo, web app URL, product description, or brand concept):
   - Eliminates the "static slide deck / raw screenshot" trap.
   - Strictly enforces the **4-Layer Scene Architecture** across every composition:
     - **Layer 1: Procedural Atmospheric Backdrops & Optical Shaders** (`saas-procedural-backdrops` & `saas-procedural-gradients`): 6 pure-code SVG/CSS backdrops (Cobalt Studio, Arctic-Blue Horizon, Twilight Wireframe Arcs, Deep Space Floor Glow) or 13 dynamic 60fps canvas shader engines (Melt, Mesh, Silk, Beams, Glow, Ripple) with cryptographic film grain.
     - **Layer 2: Kinetic Typography Architecture** (`saas-kinetic-typography`): 5 signature kinetic type engines (Dynamic Inverted Highlight Box & Fisheye Ribbon Echo, In-Situ Nested Thread Typing, Gary Provost Staccato, Decelerating Odometers, and AST Monospace Streaming).
     - **Layer 3: Tactile Micro-UI Forensics & 3D Stage Choreography**: Authentic window frames, 3D perspective gimbal trajectories, live SVG vector cursor actuation with tactile click depression (`scale: 0.94`), real-time input streaming, and staggered cascades.
     - **Layer 4: Licensed Studio SFX & Beat-Aligned Music** (`saas-code-sfx`): Powered by Cinetic's judged recording catalogue (`sfx.mjs` + `render_mix.mjs`), `leadMs` transient alignment, BPM beat-grid fitting, and `-16 LUFS / -1.5 dBTP` loudness mastering.

3. **Pathway C: Long-Form (8–20+ Min) Hybrid Video Essay Architecture** (`Archetype 7`):
   - Built for `24 fps` talking-head essays combining live studio A-roll with high-retention `3–7s` alternating motion-graphic cutaways (`skills/haute-motion-director/references/long-form-essay-architecture.md`).
   - **Studio Anchor Harmony**: Extracts the hero Signal Accent directly from the host's physical frame (`#EC5C00` paired with `#F8F8F8` cleanroom paper and `#141414` obsidian graph grids).
   - **9 Editorial Primitives & Chunked Pipeline**: Chapter steppers (`①–⑦`), dual-phase crash charts, weight-contrast color floods, handwritten SVG loop marginalia, and `60–90s` chunked chapter renders stitched cleanly via `ffmpeg`.

## Bundled Skills

- **`haute-motion-director`** (`skills/haute-motion-director/SKILL.md`) — Zero-slop art direction, 60+ negative aesthetic constraints, 8 visual archetypes (including `Archetype 7` long-form `24fps` essays and `Archetype 8` TypeSafe blueprint launch films), J/L-cut & carried-join editing grammar, ZetaShot font lock, and `cine3 probe`/`loudnorm` delivery QC.
- **`imzache-reel-director`** (`skills/imzache-reel-director/SKILL.md`) — 4:3 / 9:16 mixed-media Instagram Reel & Shorts storytelling (20–45 cuts/min, feathered subject layers, slit-bar reveals, radar photo fans, 3D tilted SaaS UIs).
- **`saas-kinetic-typography`** (`skills/saas-kinetic-typography/SKILL.md`) — 6 signature kinetic typography styles:
  1. Cobalt expanding highlight box & fisheye ribbon echo punch
  2. In-situ nested forum/review thread (Reddit/Slack/Discord) with SVG stems, real-time typing, and optical depth-of-field blur
  3. Staccato voice-locked kinetic headline reveals with directional velocity blur
  4. Decelerating numerical tickers & metric odometers
  5. Curved category wheel & monospace AST token streaming
  6. Long-form essay A-roll single-word highlight sweep, color-flood slot roll & handwritten ink marginalia
- **`saas-procedural-backdrops`** (`skills/saas-procedural-backdrops/SKILL.md`) — 6 pure-code CSS/SVG atmospheric backdrops (electric cobalt studio canvas, obsidian arctic-blue radial horizon, twilight celestial sky with 3D orbital arcs, deep space floor glow, and dashed architectural guideline grids).
- **`saas-procedural-gradients`** (`skills/saas-procedural-gradients/SKILL.md`) — 13 deterministic 60fps procedural gradient engines (Melt, Mesh, Silk, Beams, Glow, Ripple, Ribbons, Tide, Halo, Horizon, Linear, Radial, Conic), fluted glass optical refraction pass (`glassPass`), film grain noise (`grainPass`), and archetype color palettes for Remotion and HyperFrames.
- **`saas-code-sfx`** (`skills/saas-code-sfx/SKILL.md`) — Cinetic-powered licensed studio SFX & music curation (`sfx.mjs` + `sfx-catalogue.json` + `music-shortlist.json`), `leadMs` attack alignment, BPM beat-grid fitting, and `render_mix.mjs` (`-16 LUFS / -1.5 dBTP`).
- **`remotion-markup`** (`skills/remotion-markup/SKILL.md`, upstream `remotion-dev/remotion@4.0.545`) — Official Remotion React markup, animation, transitions, and shutter-angle motion blur (`motion-blur.md`: `<HtmlInCanvasMotionBlur>` and `<TransitionSeries.Transition motionBlur>`).

## Extending This Plugin

Add new specialized skills by creating a new folder under:

```text
skills/<new-skill-name>/SKILL.md
```

Everything inside `skills/` is automatically discovered and toggled together as one plugin unit.
