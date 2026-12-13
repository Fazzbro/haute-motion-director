"""
Syllable-Locked Beat & Word Choreography Compiler for imzache-reel-director.
Draft a speech-timed storyboard. Beats can share a scene. Review all visual suggestions.
"""
import argparse
import json
import pathlib
import re

NUMBER_RE = re.compile(r"(\$[\d,.]+[KMB]?|\d+[\d,.]*%|\b\d+\b)", re.I)
TURN_WORDS = {
    "burnout", "burnouts", "broke", "switch", "asap", "problem", "secret",
    "story", "million", "zero", "never", "tired", "better", "rule", "rules",
    "link", "bio", "comment", "creator", "digital", "products", "clients",
}


def classify_word(word: str) -> str:
    clean = re.sub(r"[^a-zA-Z0-9$%]", "", word).lower()
    if NUMBER_RE.search(word):
        return "hero"
    if clean in TURN_WORDS:
        return "accent"
    return "plain"


def suggest_primitive(text: str, beat_idx: int) -> str:
    low = text.lower()
    if beat_idx == 0:
        return "WhipOpener"
    if any(re.search(r"\b" + re.escape(k) + r"\b", low) for k in ("app", "website", "store", "build", "built", "tool", "dashboard", "invoice", "digital product")):
        return "TiltedUIStage"
    if any(re.search(r"\b" + re.escape(k) + r"\b", low) for k in ("family", "friends", "memories", "learned", "test next", "photos")):
        return "RadarPhotoFan"
    if any(re.search(r"\b" + re.escape(k) + r"\b", low) for k in ("hours", "working", "grind", "day", "night", "routine")):
        return "SlitBarReveal"
    if any(re.search(r"\b" + re.escape(k) + r"\b", low) for k in ("burnout", "missing", "broke", "empty", "flame", "zero", "never")):
        return "MacroPropCutaway"
    if any(re.search(r"\b" + re.escape(k) + r"\b", low) for k in ("all in", "point", "rule", "lesson", "switch", "asap")):
        return "CleanroomReset"
    if any(re.search(r"\b" + re.escape(k) + r"\b", low) for k in ("templates", "clients", "saved", "folder", "videos", "ideas")):
        return "BentoMemoryWall"
    return "ArollSpatialType"


def compile_storyboard(transcript_path: str, out_path: str, fps: float = 30, max_beat_sec: float = 2.2) -> None:
    data = json.loads(pathlib.Path(transcript_path).read_text(encoding="utf-8"))
    if fps <= 0 or max_beat_sec <= 0:
        raise ValueError("Frame rate and beat length must be positive")
    words = []
    for seg in data.get("segments", []):
        for w in seg.get("words", []):
            txt = w.get("word", "").strip()
            if not txt:
                continue
            # Merge Whisper continuation fragments (",000", "-ticket", "'s", etc.) into prior token
            if words and (txt.startswith((",", ".", "-", "'", "’")) or txt in {"%" }):
                words[-1]["word"] += txt
                words[-1]["end"] = float(w["end"])
            else:
                words.append({"word": txt, "start": float(w["start"]), "end": float(w["end"])})

    if not words:
        raise SystemExit("No word-level timestamps found in transcript.")

    # Split into tight 1.1s-2.2s beats on pauses (>=0.22s), punctuation, or max_beat_sec
    beats = []
    cur = []
    beat_start = 0.0
    for i, w in enumerate(words):
        if not cur:
            beat_start = 0.0 if not beats else w["start"]
        cur.append(w)
        dur = w["end"] - beat_start
        next_gap = (words[i + 1]["start"] - w["end"]) if i + 1 < len(words) else 1.0
        punct = bool(re.search(r"[.,!?;:]$", w["word"]))
        should_cut = (
            (dur >= 1.15 and (punct or next_gap >= 0.20))
            or (dur >= max_beat_sec)
            or (i == len(words) - 1)
        )
        # Ensure hook beat 0 splits cleanly around ~0.45s-0.8s if possible
        if len(beats) == 0 and dur >= 0.45 and i < 4:
            should_cut = True
        if should_cut:
            beat_end = float(data.get("duration", w["end"])) if i == len(words) - 1 else words[i + 1]["start"]
            phrase = " ".join(x["word"] for x in cur)
            prim = suggest_primitive(phrase, len(beats))
            previous = beats[-1]["primitive"] if beats else None
            if prim == "ArollSpatialType" and previous not in (None, "WhipOpener"):
                prim = previous
            if prim == "ArollSpatialType" and previous == "WhipOpener":
                prim = "EditorialSubjectLayer"
            action = "open" if not beats else "continue" if prim == previous else "handoff"
            beats.append({
                "index": len(beats),
                "startSec": round(beat_start, 3),
                "endSec": round(beat_end, 3),
                "startFrame": int(round(beat_start * fps)),
                "endFrame": int(round(beat_end * fps)),
                "primitive": prim,
                "motionPlan": {
                    "action": action,
                    "anchor": None,
                    "layers": [],
                    "lastClearOutgoingFrame": None,
                    "peakMotionFrame": None,
                    "firstReadableFrame": None,
                    "holdThroughFrame": None,
                    "soundCue": None,
                },
                "phrase": phrase,
                "words": [
                    {
                        "word": x["word"],
                        "startFrame": int(round(x["start"] * fps)),
                        "endFrame": int(round(x["end"] * fps)),
                        "emphasis": classify_word(x["word"]),
                    }
                    for x in cur
                ],
            })
            cur = []

    total_sec = float(data.get("duration", words[-1]["end"]))
    if total_sec <= 0:
        raise ValueError("Transcript duration must be positive")
    beats_per_min = round(len(beats) * 60 / total_sec, 1)
    out = {
        "fps": fps,
        "durationSec": round(total_sec, 3),
        "beatCount": len(beats),
        "beatsPerMin": beats_per_min,
        "cutsPerMin": None,  # A transcript cannot establish picture cuts.
        "beats": beats,
    }
    pathlib.Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    pathlib.Path(out_path).write_text(json.dumps(out, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Compiled {len(beats)} beats ({beats_per_min} beats/min) -> {out_path}")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description="Compile Whisper word timestamps into imzache beat storyboard.")
    p.add_argument("transcript", help="Path to Whisper transcript.json with word_timestamps")
    p.add_argument("out", help="Output imzache_storyboard.json path")
    p.add_argument("--fps", type=float, default=30)
    p.add_argument("--max-beat", type=float, default=2.2)
    args = p.parse_args()
    compile_storyboard(args.transcript, args.out, args.fps, args.max_beat)
