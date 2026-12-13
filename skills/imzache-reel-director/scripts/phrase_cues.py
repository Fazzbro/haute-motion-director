"""Compile reviewed, translated phrase cues to half-open frame ranges and SRT."""
import argparse
import json
from fractions import Fraction
from pathlib import Path


def clock(frame, fps):
    total = round(1000 * frame / fps)
    minutes, ms = divmod(total, 60000)
    hours, minutes = divmod(minutes, 60)
    seconds, ms = divmod(ms, 1000)
    return f"{hours:02}:{minutes:02}:{seconds:02},{ms:03}"


def compile_cues(data):
    fps = Fraction(str(data["fps"]))
    length = data["frames"]
    if fps <= 0 or not isinstance(length, int) or length < 1:
        raise ValueError("Provide positive fps and a positive frame count")
    prev = 0
    subtitles, notes = [], []
    if not data["cues"]:
        raise ValueError("Empty cue sheet")
    for number, cue in enumerate(data["cues"], 1):
        start, end = cue["start"], cue["end"]
        if not all(isinstance(f, int) for f in (start, end)) or not prev <= start < end <= length:
            raise ValueError(f"Cue {number} overlaps or falls outside the video")
        prev = end
        text = cue["translation"].strip()
        if not text:
            raise ValueError(f"Empty translation in cue {number}")
        if len(text) * fps / (end - start) > 21:
            notes.append(f"Cue {number} reads quickly. Check playback.")
        onsets = cue.get("hits", [])
        last = start
        for onset, word in onsets:
            if not (isinstance(onset, int) and last <= onset < end and word.strip()):
                raise ValueError(f"Invalid emphasis in cue {number}")
            last = onset
        if onsets and (end - last) / fps < .33:
            notes.append(f"Cue {number} has a brief final emphasis.")
        subtitles.append(f"{number}\n{clock(start, fps)} --> {clock(end, fps)}\n{text}\n")
    return "\n".join(subtitles), notes


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sheet", type=Path)
    parser.add_argument("srt", type=Path)
    args = parser.parse_args()
    result, warnings = compile_cues(json.loads(args.sheet.read_text(encoding="utf-8-sig")))
    args.srt.write_text(result, encoding="utf-8")
    for warning in warnings:
        print(warning)
