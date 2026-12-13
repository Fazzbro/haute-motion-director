# Architectural Blueprint & Founder Launch Film (Archetype 8)

**Derived from Dense 24fps Forensic Deconstruction (`176.2s`, `4,227 frames`, TypeSafe AI / Jev launch film by Diogo Almeida).**

Use this blueprint for **technical founder launch films, developer infrastructure reveals, and benchmark-driven AI announcements** that alternate seamlessly between live studio A-roll and ultra-crisp Swiss/CAD motion graphics.

---

## 1. Three-Surface Palette Polarity & Dither Texture

Never mix neon gradients or muddy slate backgrounds. Switch decisively between three high-contrast surfaces:

| Surface Mode | Exact Tokens | Atmosphere & Borders |
| :--- | :--- | :--- |
| **A. Cleanroom Grid** | `#FFFFFF` canvas, `1px` `#EAEAEA` blueprint grid, `#0E0E0E` ink | Sharp architectural clarity; key labels highlighted in `#F0759D` coral-rose blocks with `⌜ ⌟` registration corners. |
| **B. Dithered Rose Field** | `#EA739B` solid canvas + **Floyd-Steinberg / stippled `#380E1E` corner halftone orbs** | Cards use crisp `#FFFFFF` fills with double `1.5px solid #111111` outer frames and solid `#181818` header strips. |
| **C. Pitch-Black Crosshair** | `#000000` canvas + `+` registration grid (`#222222`) or receding `perspective` wirefloor | `#FFFFFF` `1.5px` elbow connectors (`─┐`), rotated corner-bracket callouts, and zero glow blur. |

---

## 2. The 12 Signature Motion-Graphic Primitives

Rotate through these 12 functional primitives instead of static title cards:

1. **CAD Reticle Callout + Leader Line (Over A-Roll)**:
   - Thin hollow `1.5px` white wireframe box pinned beside the speaker via an **angled leader line ending in a perpendicular `T`-stop**.
   - Header: tiny isometric wireframe cube icon + uppercase monospace name (`DIOGO ALMEIDA`) + `×` close mark. Body lines reveal sequentially with `↳` tree indentation (`founder of ...`, `CO-CREATED`, `↳ ChatGPT`, `↳ RLHF`), framed by outer `⌜ ⌟` corner brackets.
2. **Binary Pixel-Block Mosaic Transition (`8–10 frames`)**:
   - Never cross-dissolve between A-roll and motion graphics. Reveal the incoming canvas through an `8x14` (or `6x10`) grid of crisp square tiles snapping rapidly from mixed A-roll to solid graphic surface in `~0.35s` (`steps(1)` per tile staggered deterministically).
3. **Horizontal Node-Link Schematic Chain**:
   - Corner-bracketed rose block (`[RLHF]`) connected via horizontal `1.5px` ink line to crisp frontier icons/nodes (`OpenAI`, `Anthropic`, `Gemini`, `Grok`), then morphing upward into interactive message chains (`Instruction` → `(Human) ← ● → [Response]`) and minimalist browser chat cards.
4. **3D Perspective Tilted Flaw Stack (`Mode dropping / Overconfidence / Lack of reliability`)**:
   - Over pitch-black `#000000` beside a pulsing white indicator dot, multi-line list items tilt in subtle CSS 3D perspective (`rotateX / rotateZ / skew`), lighting up the spoken line in `#FFFFFF` while dimming inactive lines (`#6E6E6E`).
5. **Stacked Double-Border Cards + Flipped Punch**:
   - `3` crisp stacked white double-bordered cards behind a solid `#181818` title bar pop open cleanly (`"Why Not?"`) before sliding apart side-by-side (`LM` / `LLM` / `RLHF`).
6. **In-Frame Frosted-Border Spoken Phrase Chips (Over A-Roll)**:
   - Sharp-cornered translucent chips (`border: 1px solid rgba(255,255,255,0.65)`, `background: rgba(255,255,255,0.18)`, `backdrop-filter: blur(8px)`, zero `border-radius`) pinned at alternating left/right coordinates over live A-roll (`At [TypeSafe]`, `we've spent 2 years`, `humans-in-the-loop`).
7. **2-Up Synchronized Terminal Race**:
   - Two side-by-side dark macOS terminal windows over the rose-pink canvas (`TYPESAFE` vs `LLM`), each anchored at bottom-center by a beige CAD keycap tag (`⌜ typesafe ⌟` vs `⌜ gpt-5.6-terra ⌟`). Stream identical CLI prompts; race the left window cleanly through rapid JSON task completions while the right stalls.
8. **Barrel-Distorted `6x6` Token Matrix (`Sequential` vs `Parallel`)**:
   - Spherical/barrel-warped `6x6` grid of rounded squares (`border-radius: 22%`) + corner-bracketed progress counter (`13/36 COMPLETE`). Fill one cell at a time sequentially for slow autoregression, then flash **all 36 cells simultaneously** over A-roll via curved vector pointer (`Sequential computation` → `Parallel`).
9. **3D Isometric Voxel Confidence Histogram**:
   - Over dithered rose-pink canvas: extruded isometric square columns (`#FFFFFF` → `#888888` → `#181818`) rising dynamically in parallel beneath a translucent horizontal `[Confidence level]` threshold plane.
10. **Highlighted Benchmark Telemetry Table + Top-Left A-Roll Portrait**:
    - Pin live talking-head A-roll inside a top-left bordered portrait frame beside a full-bleed tabular/bar comparison (`Structured output error rate` or `Intelligence, at a fraction of the cost`). Keep all baseline competitors muted translucent black (`rgba(17,17,17,0.55)`), and punch the hero product row inside a **solid white double-bordered callout with inner `⌜ ⌟` bracket** (`Jev (TypeSafe AI) | $0.0 | FREE`).
11. **Crosshair-Spine Flush Alignment & Pin-Matrix Hub**:
    - Draw a `1px` full-height white vertical spine over a `+` registration matrix; snap headline fragments strictly flush-left (`We're building`, `Not God`) and flush-right (`Prod`) against the spine. Pair with dotted `17x17` pin-matrix squares connecting radial icons that collapse through an hourglass vertex (`[Possibilities] ✕ [Applications]`).
12. **Progressive Phrase-Highlight Disclaimer (`20s+` Closer)**:
    - Crisp double-bordered document card with `[DISCLAIMER]` solid black badge on dithered rose-pink. Start paragraph text muted (`rgba(17,17,17,0.4)`) and sweep words cleanly into solid `#000000` ink in lockstep with voice narration so dense copy stays effortless to follow.

---

## 3. Core CSS Recipe: CAD Corner Registration Brackets (`⌜ ⌟`)

Use this signature framing accent on key callouts, table winners, and highlighted nouns instead of rounded pills:

```css
.cad-bracket {
  position: relative;
  display: inline-block;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.35);
}
.cad-bracket::before,
.cad-bracket::after {
  content: '';
  position: absolute;
  width: 9px;
  height: 9px;
  border-color: currentColor;
  border-style: solid;
}
.cad-bracket::before {
  top: -4px;
  right: -4px;
  border-width: 1.5px 1.5px 0 0; /* ⌝ */
}
.cad-bracket::after {
  bottom: -4px;
  left: -4px;
  border-width: 0 0 1.5px 1.5px; /* ⌞ */
}
```
