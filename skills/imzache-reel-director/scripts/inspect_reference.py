"""Measure consecutive decoded frames and make numbered strips. Needs Pillow and FFmpeg."""
import argparse
import csv
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageStat


def inspect(video, out, centers, radius, top, all_frames):
    probe = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
        "stream=width,height,avg_frame_rate:frame=best_effort_timestamp_time",
        "-of", "json", str(video)])
    data = json.loads(probe)
    stream = data["streams"][0]
    times = [f.get("best_effort_timestamp_time", "") for f in data["frames"]]
    if not times:
        raise ValueError("No video frames found")
    if any(not 0 <= f < len(times) for f in centers):
        raise ValueError("Frame outside source. Use zero-based decoded indices.")
    out.mkdir(parents=True, exist_ok=True)
    w, h = 192, max(1, round(192 * stream["height"] / stream["width"]))
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-noautorotate", "-i",
           str(video), "-map", "0:v:0", "-vf", f"scale={w}:{h}:flags=area",
           "-fps_mode", "passthrough", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]
    # Stream two passes so memory use is independent of the number of stored images.
    def frames():
        with subprocess.Popen(cmd, stdout=subprocess.PIPE) as proc:
            try:
                i = 0
                while True:
                    buf = proc.stdout.read(w*h*3)
                    if not buf:
                        break
                    if len(buf) != w*h*3:
                        raise ValueError("Incomplete decoded frame")
                    yield i, Image.frombytes("RGB", (w, h), buf)
                    i += 1
            finally:
                proc.stdout.close()
            if proc.wait() or i != len(times):
                raise ValueError(f"Frame count mismatch or decode failure ({i}/{len(times)})")

    prev, changes = None, []
    with (out / "frames.csv").open("w", newline="", encoding="utf8") as fp:
        rows = csv.writer(fp)
        rows.writerow(["frame", "pts_seconds", "luma", "mean_abs_luma_change"])
        for i, im in frames():
            gray = im.convert("L")
            delta = ImageStat.Stat(ImageChops.difference(gray, prev)).mean[0] if prev else 0
            changes.append(delta)
            rows.writerow([i, times[i], round(ImageStat.Stat(gray).mean[0], 3), round(delta, 3)])
            prev = gray

    chosen = set(centers)
    left = top
    for i in sorted(range(1, len(times)), key=changes.__getitem__, reverse=True):
        if left <= 0 or not changes[i]:
            break
        if all(abs(i-j) > radius for j in chosen):
            chosen.add(i)
            left -= 1
    indices = sorted(chosen)
    report = dict(stream, frame_count=len(times), candidates=indices,
                  note="Candidate indices mark changes in luminance. Review the frames to identify the action.")
    (out / "summary.json").write_text(json.dumps(report, indent=2), encoding="utf8")
    if all_frames or indices:
        select = {j for i in indices for j in range(max(0, i-radius), min(len(times), i+radius+1))}
        batch = []
        def save_batch():
            cols = 8 if w >= h else 6
            canvas = Image.new("RGB", (w*cols, (h+19)*((len(batch)+cols-1)//cols)))
            pen = ImageDraw.Draw(canvas)
            for k, (f, im) in enumerate(batch):
                x, y = k % cols*w, k // cols*(h+19)
                canvas.paste(im, (x, y))
                pen.text((x+3, y+h+2), f"{f}   {times[f]}s", fill="#ffdb17" if f in chosen else "white")
            canvas.save(out / f"frames-{batch[0][0]:06}-{batch[-1][0]:06}.jpg", quality=92)
            batch.clear()
        for i, im in frames():
            if all_frames or i in select:
                batch.append((i, im))
                if len(batch) == (48 if w >= h else 24):
                    save_batch()
        if batch:
            save_batch()
    print(f"Inspected {len(times)} frames. Review {len(indices)} candidate positions in {out}.")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("video", type=Path)
    ap.add_argument("out", type=Path, help="Use a separate working directory per video and pass.")
    ap.add_argument("--at", type=int, nargs="+", default=[], help="Zero-based frames to inspect")
    ap.add_argument("--radius", type=int, default=8)
    ap.add_argument("--top", type=int, default=8, help="Additional peaks to inspect")
    ap.add_argument("--all", action="store_true", help="Save sheets for every decoded frame")
    args = ap.parse_args()
    if min(args.radius, args.top) < 0:
        ap.error("Radius and peak count must be nonnegative")
    inspect(args.video, args.out, args.at, args.radius, args.top, args.all)
