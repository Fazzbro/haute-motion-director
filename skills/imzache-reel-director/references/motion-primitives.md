# Motion Primitives & 3D Camera Choreography (`@imzache` Grammar)

Every primitive below MUST be driven deterministically by `useCurrentFrame()` (Remotion) or a single paused GSAP timeline (HyperFrames). High-speed whip transitions and sliding reveals use `<HtmlInCanvasMotionBlur samples={10} shutterAngle={180}>` or `<TransitionSeries.Transition motionBlur={{shutterAngle: 180, samples: 12}}>`.

---

## 1. Whip-Blur & Pixel-Melt Opener (`0.00s – 0.35s`)
Observed in `v1` (`0.00s`), `v2` (`0.00s`), `v3` (`0.00s–0.17s`), `v4` (`0.00s`).
- **Physics**: Never fade in from black. Open mid-whip across **4–6 frames** (`0.13s–0.20s` at 30fps):
  - **Whip Pan Variant**: `translateX: -420px → 0px`, `scale: 1.16 → 1.00`, directional horizontal blur decaying from `22px → 0px` by frame 6 + rapid exposure bloom (`brightness(1.45) → 1.0`).
  - **Pixel-Melt Variant**: Blocky mosaic tile decay (`48px → 16px → 1px`) snapping straight onto crisp speaker footage on frame 6.

## 2. Feathered Foreground Subject + Behind-Head Editorial Type (`v1` `0.83s–1.33s`)
- **Layer Stack**:
  1. `z=1`: Warm charcoal/amber radial backdrop + subtle rotating light-streak rays (`opacity: 0.18`).
  2. `z=5`: 4–6 distinct archival B&W photographs (`rotate: -11deg..+12deg`) with crisp `1px` borders and soft diffused shadows (`0 20px 44px rgba(0,0,0,0.65)`), entering on staggered `2-frame` springs.
  3. `z=10`: Giant condensed headline (`CREATOR`, `$30,000`, `140–180px`, warm amber `#F5B82E` with soft optical bloom) positioned **above shoulder/head clearance** so the speaker's silhouette never hides key digits.
  4. `z=20`: Smoothly feathered foreground speaker matte (`edge-defringed`) scaling gently `1.00 → 1.06` (zero jagged outlines).

## 3. 3D Perspective Bento Memory Wall (`v1` `2.00s–4.00s`)
- **Stage Transform**: Outer container uses `perspective: 1400px` pulling back from a center cell:
  - `scale: 2.1 → 0.90`, `rotateX: 0deg → 14deg`, `rotateY: 0deg → -16deg`, `rotateZ: 0deg → -4deg` (`Easing.out(Easing.cubic)`).
- **Cell Craft**: Every tile MUST display a distinct B-roll clip or generated photograph (never duplicate crops), separated by fine architectural borders or `#FFD60A` grid dividers, plus a single curved white SVG pointer arrow drawn via `strokeDashoffset`.

## 4. Slit-Bar Shutter Reveal (`v1` `14.83s–16.00s`, `27.70s`)
- **Geometry**: Render `N = 5` horizontal mask strips (`height: 20%` each) over high-contrast B&W footage.
- **Staggered Motion**: Odd/even strips slide open horizontally (`2-frame` stagger) revealing narrow cinema glimpses (`12px` gaps) for `0.6s`, then expand vertically to seamless full-bleed.

## 5. Concentric Radar Ring + 3D Fanned Photo Stack (`v3` `18.00s–21.33s`)
- **Canvas**: Cleanroom Paper `#F7F7F5` / `#FFFFFF`.
- **Rings**: 4 concentric `1px` circles (`rgba(17,17,17,0.12)`) rotating gently at `+8 deg/sec`.
- **Photo Fan**: 5–7 **distinct** archival photographs (`2px` clean frame, diffused shadow) fan out at center (`rotate: -16deg..+16deg`), hold `1.0s`, then shoot upward (`translateY: 0 → -950px` in `8 frames` with motion blur) as the incoming headline (`what I'll test Next`) rises framed by two rotating arc brackets.

## 6. 3D Magazine / Book Page-Turn Morph (`v4` `18.17s–20.17s`)
- **Stage**: Warm overhead spotlight gradient over textured dark wood/desk.
- **Dual-Page Rig**: Right photographic spread pivots around `transformOrigin: "left center"` (`rotateY: 0deg → -172deg`), with dynamic spine crease shading peaking at `90deg` mid-turn.

## 7. Optical Spatial Word Scatter & Orbital `<textPath>` (`v2`, `v3`, `v4`)
- Place words cleanly in negative space around hands and props (never covering the face/cap):
  - Mix crisp `Inter 800` bone white (`#F5F2EB`) with one tilted (`-3deg`) serif/script operative word (`story`, `BROKE`, `ZARA`) or borderless `#F5B82E` highlight wipe (`scaleX: 0 → 1`).
  - Use subtle optical amber glow (`text-shadow: 0 0 24px rgba(245,184,46,0.32), 0 8px 24px rgba(0,0,0,0.8)`)—never thick black outline strokes or boxy badges.
  - For orbital emphasis (`v4` `53.10s`), wrap phrases along `<textPath href="#orbit">` rotating gently around a center photographic cutout.

## 8. Tilted 3D Live UI + Magnified Cursor & Odometer (`v1`, `v2`, `v3`)
- **Stage**: Deep obsidian `#0A0A0A` with subtle radial amber glow, OR sky-blue atmospheric backdrop (`#5B9BD5 → #CFE8FF`).
- **3D Tilt**: `perspective: 1200px`, `rotateY(-14deg) rotateX(8deg)` drifting `+2deg` smoothly.
- **Live Micro-Interactions**: `120 WPM` character-by-character typing, SVG cursor glide + tactile press (`scale: 0.94`), and smoothly ticking metric odometers (`$5,646 → $6,900`, `2.8M`).

## 9. Photorealistic Camera-Mapped Depth & Macro Prop Cuts (`v4`)
- Layer real **Google Flow** or `image-generator` photographs/video plates across Z-depth (`background bokeh`, `midground desk/prop`, `foreground light leak/grain`) with continuous `1.00x → 1.12x` slow push-in and subtle film grain (`opacity: 0.08`).
