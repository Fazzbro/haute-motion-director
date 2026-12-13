# Forensic Reference Blueprint (`@imzache` Reels)

Derived from direct frame-by-frame inspection, `ffprobe` stream telemetry, `ffmpeg` scene-cut detection, Whisper word-level transcription, and 50ms audio RMS envelope analysis across 4 `@imzache` reference reels.

---

## 1. Quantitative Telemetry Matrix

| Reference File | Resolution & Ratio | FPS | Duration | Cuts (`cuts/min`) | Avg Shot | Audio Loudness (Mean / Peak) | Silence (`< -42dB`) | Sharp Transients (`> +8.5dB`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `3fbc6e2941___Video by imzache.mp4` (`v1`) | `1440×1080` (`4:3`) | `30` | `52.98s` | `27` (`30.6/min`) | `1.96s` | `-16.1 / -0.4 dBFS` | `0.9%` | `28` |
| `6f152578eb___Video by imzache.mp4` (`v2`) | `1440×1080` (`4:3`) | `29.97` | `40.77s` | `31` (`45.6/min`) | `1.32s` | `-16.4 / 0.0 dBFS` | `1.1%` | `53` |
| `8814cc08d9___Video by imzache.mp4` (`v3`) | `1440×1080` (`4:3`) | `30` | `42.05s` | `14` (`20.0/min`) | `3.00s` | `-16.4 / -0.3 dBFS` | `0.4%` | `52` |
| `fc34f5d154___Video by imzache.mp4` (`v4`) | `960×720` (`4:3`) | `24` | `77.86s` | `47` (`36.2/min`) | `1.66s` | `-16.7 / -0.5 dBFS` | `0.1%` | `87` |

### Key Structural Takeaways
- **4:3 Cinema Framing (`1440×1080` / `960×720`)**: Gives horizontal room for left/right spatial typography, tilted 3D UI cards, and magazine page spreads while filling tall feed real estate. When editing native `1080×1920` talking-head footage, maintain generous headroom above the subject so behind-head typography reads cleanly.
- **24 fps vs 30 fps**: Use `24 fps` for documentary origin stories (`v4`); use `30 fps` for fast SaaS/workflow reels (`v1–v3`).
- **Continuous Warm Floor (`< 1.1%` silence)**: Music sustains underneath all speech breaths (`median RMS ≈ -18 dBFS`), punctuated by dry physical transients (`0.5–1.2 spikes/sec`).

---

## 2. Per-Video Structural Dissection

### `v1` (`3fbc6e2941`) — Tutorial / Workflow Hybrid (`52.98s`, 30fps)
- **Hook (`0.00s–4.5s`)**: `0.00s` horizontal whip-blur pan onto speaker → `0.33s` spatial *"So you became"* → `0.83s–1.33s` **foreground speaker cutout in front of radial lines, monochrome cutouts, and giant condensed `CREATOR`** → `2.00s–4.00s` zoom-out into **2.5D tilted bento mosaic wall** (`SAVED FOLDER`) filled with diverse B-roll clips and curved arrows.
- **Body (`12.0s–28.6s`)**: Framed speaker card surrounded by `RULE 1–4` perimeter callouts → gridded transition cards → **4-bar horizontal slit-blind reveal** teasing katana A-roll beneath (`14.8s–16.0s`, `27.7s`).
- **Proof (`28.6s–49.8s`)**: Dark obsidian tilted 3D Claude/Invideo connector UI, cursor click, live typing prompt, and timeline bar adjustment preview.
- **CTA (`50.0s–52.98s`)**: Warm studio A-roll return + *"Comment [keyword]..."*

### `v2` (`6f152578eb`) — Productivity / App Launch (`40.77s`, 29.97fps)
- **Hook (`0.00s–4.1s`)**: `0.00s` mosaic pixel-dissolve → `0.33s–0.67s` *"So you STARTED"* with chopstick prop → `1.00s` horizontal light-streak whip wipe → `1.17s–1.67s` **high-contrast shoji window silhouette** with glowing amber `"CREATING CONTENT"` → `3.00s–4.00s` speaker framed center surrounded by numbered `1..5` radial callout arrows (`Writer`, `Editor`, `Salesperson`, `Project Manager`, `Accountant`).
- **Body (`11.2s–19.7s`)**: Clean white full-bleed reset (`"Give every"`) → `"Give every video THREE THINGS"` header above 3 diverse framed B-roll clips → warm ochre underlined quote card (`"Finish the hook by tuesday"`).
- **Proof (`19.8s–35.8s`)**: Pixel-streak wipe into clean light SaaS builder UI, live typing prompt, then **blue-sky cloud backdrop** with floating `Kylon` Gmail notification card morphing to crisp white icon lockup (`PEOPLE | AI AGENTS` split).

### `v3` (`8814cc08d9`) — Creator System / Journaling App (`42.05s`, 30fps)
- **Hook (`0.00s–5.2s`)**: `0.00s–0.17s` radial motion-blur zoom onto high-contrast B&W portrait → concentric faint radar lines with scattered sans phrases (`"Every creator and founder wants to make their next video Better"`) → `2.50s` **dark studio cutout with exclamation marks, 3x3 dot matrix, and `"Make it → Better"` wipe**.
- **Body (`10.2s–21.4s`)**: Cleanroom white `"The point"` borderless highlight bar over faint ghosted text (`10.24s`) → A-roll with `"Next time I try [4] sentence with"` → white flash wipe (`17.83s`) into **concentric radar ring + 3D stacked photo fan** (`What i learned`) launching upward into `"what I'll test [Next]"` with rotating curved arc brackets (`20.33s–21.33s`).
- **Proof (`21.7s–32.0s`)**: Dark obsidian radial-amber UI showing prompt input + icon row → live dashboard → **3D tilted cream Developer Invoice card (`$5,646` → `$6,900`)** ticking upward.
- **Ending (`35.4s–42.0s`)**: Sharp diagonal split (`#FFD60A` on `#000000`) + A-roll punch-in CTA.

### `v4` (`fc34f5d154`) — Documentary Origin Story (`77.86s`, 24fps)
- **Hook (`0.00s–4.5s`)**: `0.00s` pixelate dissolve → `0.33s–0.67s` A-roll *"Let me tell you a..."* → `1.00s–2.00s` **textured cream paper with diagonal window-blind shadow + marquee dashed box around crimson `STORY` + `"2026"` & signature in corners** → zooms into bedroom desk photo with 3D extruded `"AGO"` / `"a kid"` / `"went from"` / brush `"folding clothes at ZARA"`.
- **Body (`6.3s–57.0s`)**: Cinematic painterly landscape with scattered warm yellow words (`6.38s`) → framed portrait (`9.49s`) → **B&W macro cutout hands tearing a dollar bill (`12.61s`)** → **3D magazine page-turn (`18.17s–20.17s`)** → dark desk spotlight (`20.50s–21.33s`) → **magnifying glass sweeping script (`21.67s`)** → fiery amber logo burst (`25.07s`) → CRT pixel macro `2.8M` (`28.18s`) → **retro CRT TV on corkboard (`31.30s`)** → **lit matchstick pyramid in darkness (`34.41s`)** → B&W club + glowing bottle outlines (`37.53s`) → B&W shoe-lacing & `"Hello, my name is Zache"` nametag (`40.6s–47.5s`) → `"That BROKE something in him"` (`48.0s`) → **lone glowing photographic fire/flame silhouette (`49.98s`)** → **orbital circular text (`53.10s`)**.
- **Payoff (`59.3s–77.86s`)**: Emerald dark grid with chrome pill `first $10,000` (`59.33s`) → warm desk PC + `THAT` typography → A-roll storytelling close.
