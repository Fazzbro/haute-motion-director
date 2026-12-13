# Audio & Pacing Specification (`saas-code-sfx` for `imzache` Reels)

Verified against 50ms RMS audio envelopes of all 4 `@imzache` reference reels:
- **Loudness Target**: `-16.0 to -17.0 LUFS` integrated, `-1.0 dBTP` true peak ceiling.
- **Zero Dead-Air Rule**: Keep silence (`< -42 dBFS`) under **`1.1%`** of total runtime. A subtle warm minimal groove/underscore runs continuously beneath speech (`-24 to -28 dBFS` under A-roll, lifting cleanly on graphic-only breath beats).

---

## 1. Transition-to-SFX Mapping (Dry Recordings Only)

All sounds MUST come from `../saas-code-sfx/scripts/sfx.mjs`—never synthetic sine chimes, bells, sparkles, or trailer risers.

| Visual Primitive | Judged SFX Role (`sfx.mjs`) | Exact Frame Placement | Volume Over Bed |
| :--- | :--- | :--- | :--- |
| **Whip-Blur / Pixel-Melt Opener** | `kenney-rpg-cloth1` or `clothbelt` | Peak aligned to frame 2 (`0.06s`) | `+5 dB` |
| **Behind-Head Cutout Arrival** | `mixkit-2384` (paper slice) / `kenney-interface-click_001` | On first arrival only (not stacked on every tile) | `+4 dB` |
| **Bento Wall Zoom-Out** | Bed lift (2–4 frame pre-cut breath, bed returns full) | Downbeat at zoom start | Bed carry |
| **Slit-Bar Shutter Snap** | `mixkit-1133` (shutter) / `mixkit-2384` (paper) | Frame 0 of bar expansion | `+6 dB` |
| **Radar Photo Fan & Throw** | `paper` on fan bloom + `cloth` swish on upward launch | Peak on launch frame | `+5 dB` |
| **3D Magazine Page Turn** | `mixkit-2384` (paper slide) | Mid-turn (`rotateY = -60deg`) | `+6 dB` |
| **Tilted UI Typing & Click** | `mixkit-1125` (every 2nd–3rd key) + `mixkit-3124` on click | Exact dip frame (`scale: 0.94`) | `-14 dB` (quiet) |
| **Macro Cut / Switch Hit** | Muted ground impact (`mixkit-2070`) | Scene downbeat | `+7 dB` |
| **Soft CTA Tail (Last 4–5s)** | **Music only — ZERO SFX** | Clean bed sustain + smooth `1.2s` fade | Bed only |

---

## 2. Pacing Cadence Checklist

1. **Hook Lock (`0.0s – 1.5s`)**: Whip blur + speaker gesture + first spatial word MUST land before `0.40s`.
2. **Maximum Static Window**: Never hold any single camera scale or graphic layout static for more than `2.4s` (`imzache` median beat interval is `1.32s – 1.96s`).
3. **30% Acoustic Breathing Room**: Even at `20–45 cuts/min`, leave at least `30%` of cuts **SFX-free** (carried solely by vocal cadence and the music groove) to prevent listener fatigue.
4. **Master Mix Command**:
   ```bash
   node <PLUGIN>/skills/saas-code-sfx/scripts/render_mix.mjs cues.json --out public/audio/master_mix.wav --lufs -16
   ```
