#!/usr/bin/env -S uv run
# /// script
# requires-python = ">=3.10"
# dependencies = [
#     "gradio_client>=1.0.0",
# ]
# ///
"""Batch-upscale PNG images using Kandinsky-ImageSR-2.0 Hugging Face Space."""

from __future__ import annotations

import argparse
import os
import shutil
import sys
import time
from pathlib import Path
from gradio_client import Client, handle_file

SPACE_ID = "kandinskylab/Kandinsky-ImageSR-2.0-Demo"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--input-dir",
        type=Path,
        default=Path(__file__).resolve().parent,
        help="Directory containing source .png files (default: script directory)",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=Path(__file__).resolve().parent / "upscaled",
        help="Directory to save upscaled images (default: ./upscaled)",
    )
    parser.add_argument(
        "--scale",
        type=int,
        choices=[1, 2, 4],
        default=4,
        help="Upscale factor: 1 (Enhance), 2, or 4 (default: 4)",
    )
    parser.add_argument(
        "--creativity",
        type=float,
        default=4.0,
        help="Creativity slider from 0 (Faithful) to 8 (Creative) (default: 4)",
    )
    parser.add_argument(
        "--overwrite",
        action="store_true",
        help="Re-upscale files even if they already exist in output-dir",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    input_dir: Path = args.input_dir.resolve()
    output_dir: Path = args.output_dir.resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    png_files = sorted(
        p for p in input_dir.iterdir() if p.is_file() and p.suffix.lower() == ".png"
    )
    if not png_files:
        print(f"No .png files found in {input_dir}", file=sys.stderr)
        return 1

    hf_token = os.environ.get("HF_TOKEN") or os.environ.get("HUGGING_FACE_HUB_TOKEN")
    print(f"Connecting to {SPACE_ID} (scale=x{args.scale}, creativity={args.creativity:g})...")
    client = Client(SPACE_ID, token=hf_token)

    total = len(png_files)
    completed = 0
    for idx, src_path in enumerate(png_files, start=1):
        dst_path = output_dir / src_path.name
        if dst_path.exists() and dst_path.stat().st_size > 0 and not args.overwrite:
            print(f"[{idx:02d}/{total:02d}] Skipping (already exists): {dst_path.name}", flush=True)
            completed += 1
            continue

        print(f"[{idx:02d}/{total:02d}] Upscaling: {src_path.name} ...", flush=True)
        t0 = time.monotonic()
        try:
            slider_pair, info_md = client.predict(
                image=handle_file(str(src_path)),
                scale=args.scale,
                creativity=args.creativity,
                api_name="/enhance",
            )
        except Exception as exc:
            print(f"  ERROR on {src_path.name}: {exc}", file=sys.stderr, flush=True)
            print(
                f"\nStopped after {completed}/{total} completed images. "
                f"Re-run this script anytime to resume remaining files.",
                file=sys.stderr,
            )
            return 2

        if not slider_pair or len(slider_pair) < 2 or not slider_pair[1]:
            print(f"  ERROR: unexpected empty output for {src_path.name}: {slider_pair!r}", file=sys.stderr)
            return 2

        sr_temp_path = Path(slider_pair[1])
        # Keep the returned extension if different, otherwise preserve .png
        final_dst = dst_path if sr_temp_path.suffix.lower() == dst_path.suffix.lower() else dst_path.with_suffix(sr_temp_path.suffix)
        tmp_dst = final_dst.with_name(f".{final_dst.name}.tmp")
        shutil.copy2(sr_temp_path, tmp_dst)
        os.replace(tmp_dst, final_dst)

        elapsed = time.monotonic() - t0
        summary = " ".join(info_md.split()) if info_md else ""
        size_mb = final_dst.stat().st_size / (1024 * 1024)
        print(
            f"  -> Saved {final_dst.name} ({size_mb:.1f} MB) in {elapsed:.1f}s"
            + (f" | {summary}" if summary else ""),
            flush=True,
        )
        completed += 1

    print(f"\nDone! All {completed}/{total} upscaled images saved in: {output_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
