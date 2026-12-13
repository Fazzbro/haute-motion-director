# Haute Typography & Anti-Slop Palette Reference

## 1. The Anti-Slop Palette Tokens (Locked Hex Values)

Never pick arbitrary colors or saturated neon gradients. Every color must map to real-world physical and architectural materials:

### Master Canvases
| Name | Hex Token | Material Inspiration | Where to Use |
|---|---|---|---|
| **Obsidian Black** | `#000000` | Deep cosmic void / darkroom | Primary high-contrast motion stage |
| **Carbon Graphite**| `#0A0A0A` | Anodized carbon steel / obsidian | Specimen background with depth |
| **Pure Laboratory**| `#FFFFFF` | Sterile cleanroom / architectural paper | Final inverted climax & white resolution |
| **Warm Chalk**     | `#F7F5F0` | Archival cotton print paper | Dossier paper card surfaces |
| **Muted Stone**    | `#E8E6E1` | Travertine limestone / raw concrete | Secondary card dividers & paper borders |

### Inks & Typographic Tokens
| Name | Hex Token | Where to Use |
|---|---|---|
| **Stark White**    | `#FFFFFF` | Primary headlines on black canvas |
| **Bone White**     | `#E2E2DC` | Secondary body text & subheadings on black |
| **Deep Charcoal**  | `#111111` | Primary headlines on white resolution canvas |
| **Muted Graphite** | `#555555` | Secondary metadata & guideline connectors |
| **Hairline Gray**  | `rgba(255, 255, 255, 0.25)` | Technical bounding boxes & target brackets |

### Single Forensic Accents (Reserved for 1% of Canvas Area)
Pick **at most ONE** accent per film:
1. **Cadmium Scientific Red**: `#E11D48` (Tiny 10px status dot, rec label, critical metric tag).
2. **Deep Sea Emerald**: `#059669` (Rotating molecular lattice, bio-synthetic structure).
3. **Fluorite Amber**: `#D97706` (Mineral specimen annotation, warning coefficient).
4. **Cobalt Titanium**: `#2563EB` (Deep marine depth indicator, quantum energy level).

---

## 2. ZetaShot Built-In Font Mandate & Hierarchy (STRICT FONT LOCK)

**ONLY use ZetaShot's built-in font family roster** across every scene, title, UI rebuild, caption, and graphic cutaway. **NEVER** invent or import external fonts such as `Inter`, `Söhne`, `Neue Haas Grotesk`, `Playfair`, `Editorial New`, `Space Mono`, `Caveat`, `Fira Code`, or `BM mini`.

### Approved ZetaShot Built-In Fonts (`BuiltinFontFamily` + Shell Telemetry)
| Font Family | Weights Loaded | Personality & Visual Role | Best Archetypes |
| :--- | :--- | :--- | :--- |
| **`Sora`** *(Default)* | `100..800` | Geometric tech grotesk with wide apertures; crisp from light `300` subheads to heavy `800` hooks | Archetypes 1, 5, 7 (product launches, essays, light/bold swaps) |
| **`SF Pro Display`** | `400`, `600`, `700` | Native neo-grotesk UI precision; tight `-0.025em` to `-0.04em` tracking for app screens & captions | Archetypes 1, 7 (SaaS UI, in-frame captions, live typing) |
| **`Helvetica`** / **`Helvetica Neue`** | `400`, `700` | Pure Swiss modernist discipline; neutral baseline for cropped architectural type & benchmark tables | Archetypes 4, 8 (Swiss monograph, TypeSafe CAD blueprints) |
| **`Poppins`** | `400..900` + `italic 400/600` | High-impact circular geometric display (`700–900`) & clean italic accents (`italic 400/600`) for pull-quotes/marginalia | Archetypes 2, 4, 6, 7 (odometers, editorial italics, callouts) |
| **`Geist`** *(Optional UI/Dev)* | `300..700` | Clean technical developer sans paired with `JetBrains Mono` in dev-tool overlays | Archetypes 3, 8 (CLI overlays, technical docs) |
| **`JetBrains Mono`** *(Code/HUD Only)* | `400`, `500`, `600` | Strictly reserved for real CLI terminal commands, AST syntax streams, and CAD coordinate telemetry | Archetypes 2, 3, 5, 8 (`X: 490.22`, CLI prompts, benchmarks) |

### Metric & Tracking Rules
1. **Display Headlines (`56px – 118px`)**:
   - Family: `'Sora'`, `'Helvetica'`, `'SF Pro Display'`, or `'Poppins'` (`400–700`, avoid muddied all-caps `900` slabs unless doing an intentional Swiss crop).
   - `letter-spacing: -0.03em` to `-0.045em`; `line-height: 1.0` to `1.08`.
2. **Marginalia & Editorial Side-Notes**:
   - Use `'Poppins'` (`font-style: italic; font-weight: 400` or `600`) instead of external brush/serif fonts like `Caveat` or `Playfair`.
3. **Metadata & Genuine Code Telemetry**:
   - Family: `'JetBrains Mono'` (`10px – 12px`, `uppercase`, `letter-spacing: 0.12em` to `0.20em`). Never use monospace for general consumer headlines or hero copy.

---

## 3. Kinetic Text Animation Rules

1. **The Staccato Cut**:
   - Words appear abruptly on exact audio beats without slow fades.
   - Hold times must obey cognitive reading thresholds:
     - 1-word punch: Hold for `0.20s` to `0.35s`.
     - 2-to-3 word phrase: Hold for `0.50s` to `0.80s`.
2. **The Typewriter Inset Mask**:
   - For secondary explanatory lines, reveal text using a razor-sharp CSS `clip-path`:
     ```css
     clip-path: inset(0 100% 0 0); /* start */
     clip-path: inset(0 0% 0 0);   /* end */
     ```
   - Linear or subtle `power1.out` easing over `0.4s – 0.6s`.
3. **The Discrete Numeric Slot Counter**:
   - For data statistics ($52\% \rightarrow 98\%$), do not use a smooth blur of numbers that the eye cannot register.
   - Use discrete keyframe jumps ($52\% \rightarrow 67\% \rightarrow 74\% \rightarrow 85\% \rightarrow 92\% \rightarrow 98\%$) timed to audio transients.
