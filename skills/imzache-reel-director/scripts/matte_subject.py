"""
Edge-Aware Speaker & Subject Alpha Matting for imzache-reel-director.
Combines MediaPipe segmentation probability maps with a pure-OpenCV Fast
Guided Filter (guided by the original frame's luminance & edges) plus
transition-band foreground color decontamination—eliminating jagged halos
around hair, caps, and studio rim lights without external model downloads.
"""
import argparse
import pathlib
import cv2
import numpy as np
import mediapipe as mp


def fast_guided_filter(guide_f32: np.ndarray, src_f32: np.ndarray, radius: int = 12, eps: float = 1e-3) -> np.ndarray:
    """Single-channel edge-preserving guided filter using cv2.boxFilter."""
    k = (2 * radius + 1, 2 * radius + 1)
    mean_I = cv2.boxFilter(guide_f32, -1, k)
    mean_p = cv2.boxFilter(src_f32, -1, k)
    mean_Ip = cv2.boxFilter(guide_f32 * src_f32, -1, k)
    cov_Ip = mean_Ip - mean_I * mean_p

    mean_II = cv2.boxFilter(guide_f32 * guide_f32, -1, k)
    var_I = mean_II - mean_I * mean_I

    a = cov_Ip / (var_I + eps)
    b = mean_p - a * mean_I
    mean_a = cv2.boxFilter(a, -1, k)
    mean_b = cv2.boxFilter(b, -1, k)
    return np.clip(mean_a * guide_f32 + mean_b, 0.0, 1.0)


def refine_matte(bgr: np.ndarray, prob_mask: np.ndarray, radius: int = 14) -> np.ndarray:
    # Keep largest connected component to drop floating stray noise specks
    bin_mask = (prob_mask > 0.45).astype(np.uint8)
    num, labels, stats, _ = cv2.connectedComponentsWithStats(bin_mask, connectivity=8)
    if num > 1:
        largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        clean_bin = (labels == largest).astype(np.uint8)
        clean_bin = cv2.morphologyEx(
            clean_bin, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))
        )
        prob_mask = prob_mask * cv2.GaussianBlur(clean_bin.astype(np.float32), (11, 11), 0)

    # Edge-aware guided filter using frame luminance so hair & cap brims hug real pixel edges
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
    alpha = fast_guided_filter(gray, prob_mask.astype(np.float32), radius=min(6, radius), eps=2e-4)

    # Firm interior opacity while preserving crisp tight hair/cap edges without dark halo
    alpha = np.clip((alpha - 0.22) / 0.68, 0.0, 1.0)

    # Color decontamination in transition band (0.05 < alpha < 0.92): pull color from sure foreground
    sure_fg = (alpha > 0.92).astype(np.uint8)
    dist, idx = cv2.distanceTransformWithLabels(1 - sure_fg, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    # Blend inward-nearest foreground color gently in soft edge zone
    band = (alpha > 0.03) & (alpha < 0.85)
    decontam_bgr = bgr.copy()
    if np.any(sure_fg) and np.any(band):
        blur_fg = cv2.GaussianBlur(bgr, (15, 15), 0)
        w = np.where(band, 0.45 * (1.0 - alpha), 0.0)[..., None]
        decontam_bgr = np.clip(bgr.astype(np.float32) * (1.0 - w) + blur_fg.astype(np.float32) * w, 0, 255).astype(np.uint8)

    rgba = cv2.cvtColor(decontam_bgr, cv2.COLOR_BGR2BGRA)
    rgba[:, :, 3] = (alpha * 255.0).astype(np.uint8)
    return rgba


def matte_video_range(video_path: str, out_dir: str, start_sec: float, end_sec: float, radius: int = 14) -> None:
    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    s_f = max(0, int(round(start_sec * fps)))
    e_f = max(s_f, int(round(end_sec * fps)))
    cap.set(cv2.CAP_PROP_POS_FRAMES, s_f)

    out = pathlib.Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    count = 0
    with mp.solutions.selfie_segmentation.SelfieSegmentation(model_selection=1) as seg:
        for _ in range(s_f, e_f + 1):
            ret, bgr = cap.read()
            if not ret:
                break
            rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
            res = seg.process(rgb)
            rgba = refine_matte(bgr, res.segmentation_mask, radius=radius)
            cv2.imwrite(str(out / f"fg_{count:04d}.png"), rgba)
            count += 1
    cap.release()
    print(f"Matted {count} clean RGBA frames -> {out}")


def matte_single_image(img_path: str, out_path: str, radius: int = 14) -> None:
    bgr = cv2.imread(img_path)
    if bgr is None:
        raise SystemExit(f"Could not read image: {img_path}")
    with mp.solutions.selfie_segmentation.SelfieSegmentation(model_selection=1) as seg:
        res = seg.process(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))
        rgba = refine_matte(bgr, res.segmentation_mask, radius=radius)
    pathlib.Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(out_path, rgba)
    print(f"Matted single frame -> {out_path}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Edge-aware foreground subject matting.")
    ap.add_argument("src", help="Input video or image path")
    ap.add_argument("dst", help="Output directory (for video) or PNG path (for image)")
    ap.add_argument("--start", type=float, default=None, help="Video start seconds")
    ap.add_argument("--end", type=float, default=None, help="Video end seconds")
    ap.add_argument("--radius", type=int, default=14, help="Guided filter radius")
    args = ap.parse_args()

    if args.start is not None and args.end is not None:
        matte_video_range(args.src, args.dst, args.start, args.end, args.radius)
    else:
        matte_single_image(args.src, args.dst, args.radius)
