# Creative Editing Grammar & Editorial Finishing Playbook

**Industry-standard film editing, audio-visual continuity, and finishing standards for Haute Motion Director (`4.0`).**

Visual motion without editorial structure feels like isolated VFX tricks. Every edit—whether a 30s SaaS launch film, a 60s Reel, or a 15-minute video essay—must obey studio editing grammar.

---

## 1. Story Structure Before Timelines (The 5-Beat Narrative Spine)

Before laying out a single keyframe or cutaway, lock these 5 narrative beats:
1. **The Opening Hook & Anchor Motif (`0% – 15%`)**: Establish who/what we are following and introduce one visual motif (a live cursor, a single metric, a physical prop, or a framed problem) that returns transformed at the finale.
2. **The Concrete Cost (`15% – 25%`)**: Show the friction *in action*—never as bullet points. Make the pain quantifiable or visually felt (stalled progress, wasted steps, error rates).
3. **The Turn (`25% – 35%`)**: Introduce the mechanism or insight as an active **event on screen**, never a bare slogan card.
4. **Escalating Proof (`35% – 82%`)**: Chain `3–5` cause-and-effect beats that escalate in scale or velocity (single task → batch run → parallel architecture → benchmark proof).
5. **Resolved Payoff (`82% – 100%`)**: Return to the opening motif transformed, hold cleanly with music-only space (zero trailing SFX clicks), and present the brand lockup inside the 80% title-safe zone.

---

## 2. Invisible Cuts: J-Cuts, L-Cuts & Carried Motion Joins

Never cut audio and video rigidly on the exact same frame when flowing between spoken sections or B-roll scenes:

| Editorial Technique | Exact Execution | Why It Elevates Perceived Craft |
| :--- | :--- | :--- |
| **J-Cut (Audio Pre-Lap)** | Bring incoming voice, ambient bed shift, or rising SFX tail **`0.20s – 0.45s` earlier** than the visual cut (`START - 0.30s`). | Pulls the viewer's ear into the next beat before the eyes switch frames—eliminating abrupt TV-style jump cuts. |
| **L-Cut (Audio Tail Carry)** | Hold outgoing voice or music resonance **`0.25s – 0.60s` across** the start of the incoming graphic cutaway or B-roll shot. | Bridges talking-head A-roll smoothly into motion graphics so diagrams feel motivated by the speaker's thought. |
| **Carried Motion Join** | Match exit motion vector/scale of Scene A to entrance momentum of Scene B (e.g., Scene A punches in along `+X` / zoom-in, Scene B enters decelerating along the same `+X` / zoom-in curve). | Turns disconnected comps into one continuous physical camera move (avoid mushy cross-dissolves). |
| **Action-Match Cut** | Cut `2–3` frames *into* a physical gesture (hand raise, cursor click, object snap) rather than after the movement stops. | Hides edits inside kinetic momentum so transitions feel effortless. |

---

## 3. Dialogue Mastering & Sidechain Music Ducking

When spoken dialogue or voiceover plays over a music bed:
- **Voice Conditioning**: Apply a clean `85 Hz` high-pass filter (removes mic/desk rumble), mild `+1.5 dB` presence shelf around `2.5–4 kHz` for articulation, and transparent `3:1` compression targeting **`-18 to -19 LUFS`** voice presence.
- **Smooth Sidechain / Envelope Ducking**: Never keep music blasting at `-6 dB` behind speech, and never snap-mute music abruptly between syllables:
  - Target music floor under active speech: **`-14 to -18 dB` below voice** (`-30 to -34 dBFS` for essays; tighter `-24 to -28 dBFS` for energetic promos).
  - Envelope timing: **`120ms` attack** (ducks smoothly just ahead of phrase start), **`450ms–650ms` release** (rises naturally during 1s+ pauses without pumping).
- **Clean Lockup Breath**: Drop all SFX at least `1.5s–2.0s` before the final frame so the music bed rings out cleanly over the brand lockup (`-16 LUFS / -1.5 dBTP` overall master for launches/shorts; `-18 to -19 LUFS` for long-form YouTube essays).

---

## 4. Continuity Color, Lighting & Asset Discipline

1. **White-Point & Color-Space Lock**: Keep skin tones and white studio papers consistent across A-roll and motion graphics (`bt709` `nclx 1/1/1`, TV range). Never cut between blown-out cool white `#FFFFFF` UI plates and muddy yellow low-key footage without an intentional surface polarity transition (e.g., pixel-block wipe, full-bleed color flood, or darkroom reset).
2. **Real Motion Blur on Fast Sweeps**: Any whip pan, slit-bar shutter, or fast slide traversing `> 15%` of screen width in `<= 0.35s` requires physical motion blur (180° shutter angle via Remotion `<HtmlInCanvasMotionBlur>` / `<TransitionSeries.Transition motionBlur>` or directional Gaussian vector blur during GSAP whip frames).
3. **Breathe vs. Punch Rhythm**: Never stack 6 high-intensity staccato cuts in a row without relief. Alternate crisp `1.0s–1.8s` action beats with deliberate `2.2s–3.0s` slow-drift reading holds so key metrics actually register.

---

## 5. Finishing & Windows Delivery QC Gate (`cine3`)

Before calling any edit finished on Windows:
1. Run **`cine3 probe <render.mp4>`** to verify:
   - Container `colr` box matches stream primaries/transfer/matrix (`nclx primaries=1 transfer=1 matrix=1` `bt709` for SDR web/social).
   - Locked Constant Frame Rate (`r_frame_rate == avg_frame_rate`: `24/1` for essays/cinema, `30/1` or `60/1` for UI promos).
2. Run **`cine3 loudnorm <render.mp4>`** to verify integrated loudness (`-16 ± 0.5 LUFS` for launches/Reels; `-18.5 ± 1.0 LUFS` for long-form YouTube) and True Peak (`<= -1.0 dBTP`, target `-1.5 dBTP`).
3. Inspect a full-timeline contact sheet + `±2f` cut-boundary frames visually to verify zero flash frames, zero clipped captions, and tight audio-to-visual lock.
