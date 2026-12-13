# Google Flow in Ego Browser (`ego-browser`) — Self-Prompted Asset Guide

Use **Google Flow** (`https://labs.google/fx/tools/flow`) inside **Ego Lite Browser** (`ego-browser`) whenever the edit needs bespoke **photorealistic macro stills**, **textured surfaces**, or **cinematic B-roll video clips** (Veo / Flow Image & Video).

---

## 1. Pre-Flight Rules
1. Run `ego-browser skill` once per session to confirm exact v2.2.x TaskSpace / Page API syntax.
2. Always write standalone UTF-8 `.mjs` files and execute via:
   ```cmd
   cmd.exe /c "ego-browser nodejs < path\to\flow_round_01.mjs"
   ```
3. Maintain **one TaskSpace** per video edit. Never call `page.goto()` repeatedly if the Flow workspace is already open—inspect with `page.snapshot()` first.

---

## 2. Step-by-Step Workflow in Google Flow
1. **Open Flow (`round-01.mjs`):**
   - Navigate `p1` to `https://labs.google/fx/tools/flow`.
   - Take `page.snapshot()`. If a Google Sign-In or consent screen appears, call `await task.handOff()`, ask the user to sign in inside Ego Browser, then resume with `claimTaskSpace()` / `takeOverTaskSpace()`.
2. **Select Mode & Aspect Ratio:**
   - Click **New Project** (or existing project), then switch between **Image** (for `PHOTO_PROP` / `TEXTURE_PLATE`) and **Text to Video** / **Frames to Video** (for `BROLL_VIDEO`).
   - Lock the aspect ratio (`4:3` / `16:9` for `imzache` `1440×1080` edits, or `9:16` for vertical edits).
3. **Self-Prompting Formula (Zero Text, Film Lens & Lighting Locked):**
   Every prompt MUST specify:
   - **Focal Length & Stock:** `35mm` or `85mm macro`, `Kodak Portra 400` (warm tungsten) or `Kodak Tri-X 400` (gritty B&W)
   - **Lighting:** `single overhead warm tungsten practical lamp`, `harsh chiaroscuro side light`, `diagonal Venetian window-blind shadows`
   - **Motion (Video mode only):** `slow subtle camera push-in`, `handheld micro-drift`, `24fps cinema shutter blur`
   - **Hard Negative Suffix:** `No text, no subtitles, no UI overlays, no watermarks.`
4. **Wait, Inspect & Download:**
   - Poll cleanly with `waitForSelector` / `waitForTimeout` until the generation card finishes rendering.
   - Click Download on the card (or grab the asset URL via `page.fetch(url, { saveAs: "..." })`) into `assets/generated/<beat_id>.png` or `.mp4`.
   - Normalize downloaded `.mp4` B-roll immediately to exact project FPS & resolution:
     ```bash
     ffmpeg -y -i assets/generated/burnout_raw.mp4 -vf "fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -an assets/broll/burnout.mp4
     ```
   - Inspect every saved image or extracted B-roll frame with `read_file` before final render.
