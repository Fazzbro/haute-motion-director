# Visual Asset & B-Roll Generation Pipeline (Google Flow in Ego + `image-generator`)

`imzache` edits feel cinematic because every metaphor is backed by **real photorealistic photography, macro textures, or moody B-roll video clips**—never crude vector shapes or `PIL.ImageDraw` clip-art.

> **Hard Ban:** Never draw flames, plates, monitors, clocks, hands, or environments using basic geometric/SVG/PIL drawings when a photographic asset is unavailable. Use **Google Flow in Ego Browser** (`ego-browser`), `image-generator` subagents, or real stock/captured footage.

---

## 1. Asset Manifest Roles

Before writing composition code, compile `asset_manifest.json` categorizing every required asset:

| Role | Format | Purpose |
| :--- | :--- | :--- |
| **`BROLL_VIDEO`** | `.mp4` (`4:3` or `9:16`) | Moving atmospheric cutaways (working late at a desk, gym iron plates, restaurant table, rain on glass, CRT static, burning matchsticks) |
| **`PHOTO_PROP`** | `.png` / `.jpg` | Photorealistic editorial props for 3D page turns, Radar Photo Fans, Bento Memory Walls, and dark-studio macro cutouts |
| **`TEXTURE_PLATE`** | `.png` | Archival cream paper with Venetian-blind shadows, matte corkboard, dark walnut desk surface, 35mm film grain |
| **`SUBJECT_MATTE`** | `.png` sequence / WebM | Feathered alpha foreground speaker segmentation for behind-head typography layering |

---

## 2. Pathway A (Primary for Photo & Video): Google Flow in Ego Lite Browser (`ego-browser`)

When you need **both bespoke photorealistic stills AND cinematic B-roll video clips** (especially if `image-generator` capacity is saturated or motion footage is needed), invoke **Google Flow** directly inside **Ego Lite Browser** (`ego-browser`), where the user's Google session is available.

### Execution Protocol (Self-Prompted in `ego-browser`)
1. **Read `ego-browser` Guide First** (`ego-browser skill` if not already loaded in the session) and follow the `.mjs` file pattern (`ego-browser nodejs < script.mjs`).
2. **Navigate to Google Flow:**
   - Open `https://labs.google/fx/tools/flow` inside a TaskSpace page (`p1`).
   - If Flow prompts for login or project creation, hand off cleanly (`await task.handOff()`) for user sign-in, then resume with `takeOverTaskSpace()`.
3. **Self-Prompting Rules for Cinematic `imzache` Visuals:**
   - Select **Image** mode for stills (`PHOTO_PROP`, `TEXTURE_PLATE`) or **Video** mode (Veo) for atmospheric B-roll (`BROLL_VIDEO`).
   - Choose the matching aspect ratio (`4:3` or `9:16` / `16:9` cropped to `4:3`).
   - Write concrete **director-grade photographic prompts** (lens, film stock, lighting temperature, subject isolation, zero text):
     - *Macro Metaphor Photo:* `"Macro 35mm film photograph of an empty dark ceramic dinner plate and silver fork on a dim walnut table under a single harsh overhead tungsten spotlight, deep obsidian shadows, Kodak Tri-X black and white grain, shallow depth of field. No text, no watermark."`
     - *Burnout Flame Photo/Video:* `"Dark studio close-up video of a single intense golden-amber flame flickering slowly in pitch-black darkness with tiny glowing embers drifting upward, moody tungsten rim glow, 24fps cinematic shutter blur. No text, no people."`
     - *Hustle / Lifestyle B-Roll Video:* `"Moody handheld 35mm film clip of someone typing late at night on a laptop beside a glowing amber desk lamp, rain streaks outside the window, shallow depth of field, warm tungsten highlights and deep carbon shadows, 24fps. No text."`
     - *Paper Texture Plate:* `"Top-down macro photograph of warm cream archival cotton paper crossed by soft diagonal Venetian window-blind shadows, natural paper grain, gentle vignette. Blank surface, zero text."`
4. **Download & Verify:**
   - Trigger download of generated PNG/MP4 directly into `assets/generated/` (or copy from Ego's download path into `assets/generated/`).
   - Verify every downloaded `.mp4` with `ffprobe` (normalize to target `24` or `30 fps` CFR) and visually inspect every `.png` / video frame with `read_file` before compositing.

---

## 3. Pathway B (Fast Parallel Stills): `image-generator` Subagents

For isolated photorealistic stills when `image-generator` is available:
- Dispatch parallel `image-generator` subagents—one per distinct photo prop or B-roll still.
- **Artifact Copy Rule:** `image-generator` saves outputs to its own conversation artifact directory and replies with the saved path(s). Copy each returned PNG into `assets/generated/` before referencing it in code.
- If `image-generator` returns `503 UNAVAILABLE` / capacity exhaustion, do **not** retry blindly and do **not** draw fake PIL/SVG shapes—switch immediately to **Pathway A (Google Flow in `ego-browser`)**.

---

## 4. Clean Alpha Matting & Edge Defringing (`scripts/cutout_asset.py`)

When isolating a photographed object onto a transparent background for 3D layering:
- Never add comic/cartoon yellow borders (`#FFD60A` strokes).
- Use smooth feathered alpha + color defringing + subtle natural CSS drop-shadow (`drop-shadow(0 24px 48px rgba(0,0,0,0.75))`):

```bash
python scripts/cutout_asset.py assets/generated/plate_raw.png assets/props/plate_clean.png --bg black --tol 28 --feather 1.2
```

For segmenting the live A-roll speaker in front of behind-head typography:
- Apply morphological cleanup + soft edge feathering (`GaussianBlur(7,7)` on the alpha matte + dark edge spill suppression), and position behind-head display words **above the shoulder line** (`top: 12%–26%`) so the speaker's torso never blocks key numbers or headlines.
