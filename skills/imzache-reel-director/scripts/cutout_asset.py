"""
Clean Feathered Alpha Cutout & Edge-Defringe Processor for imzache-reel-director.
Isolates photographed props from uniform white, black, or chroma-green studio
sweeps with soft feathered edges and zero harsh outline artifacts.
"""
import argparse
import pathlib
import numpy as np
from PIL import Image, ImageFilter


def cutout_prop(
    src: str,
    dst: str,
    bg_mode: str = "black",
    tol: int = 32,
    feather: float = 1.2,
) -> None:
    im = Image.open(src).convert("RGBA")
    arr = np.array(im, dtype=np.int16)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    if bg_mode == "white":
        bg_mask = (r > 255 - tol) & (g > 255 - tol) & (b > 255 - tol)
    elif bg_mode == "black":
        bg_mask = (r < tol) & (g < tol) & (b < tol)
    elif bg_mode == "green":
        bg_mask = (g > 140) & (g - r > 40) & (g - b > 40)
    else:
        bg_mask = np.zeros(r.shape, dtype=bool)

    alpha = np.where(bg_mask, 0, 255).astype(np.uint8)
    alpha_img = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(radius=feather))

    # Suppress edge color spill on semi-transparent fringe for chroma-green
    if bg_mode == "green":
        spill = (g > r) & (g > b)
        arr[:, :, 1] = np.where(spill, np.minimum(g, np.maximum(r, b)), g)
        im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

    im.putalpha(alpha_img)

    bbox = im.getbbox()
    if bbox:
        pad = 12
        x0, y0, x1, y1 = bbox
        im = im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))

    pathlib.Path(dst).parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "PNG")
    print(f"Saved feathered cutout: {dst} ({im.width}x{im.height})")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Feathered alpha cutout processor for photorealistic props.")
    parser.add_argument("src", help="Source image path")
    parser.add_argument("dst", help="Output PNG path")
    parser.add_argument("--bg", choices=["white", "black", "green", "none"], default="black")
    parser.add_argument("--tol", type=int, default=32)
    parser.add_argument("--feather", type=float, default=1.2)
    args = parser.parse_args()
    cutout_prop(args.src, args.dst, args.bg, args.tol, args.feather)
