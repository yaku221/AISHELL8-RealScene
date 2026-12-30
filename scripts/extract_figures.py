"""Crop publication figures into web-ready, title-free panels.

Render both input PNGs from the source PDFs at 300 DPI. The hotel photo
contains faces and needs a separate privacy review before publication.
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image


CROPS = {
    "recording-setup-schematic.png": ("overview", (20, 20, 1780, 1810)),
    "hotel-recording-scene.png": ("overview", (2000, 55, 3780, 975)),
    "duration-distribution.png": ("statistics", (10, 0, 1655, 1210)),
    "speaker-count-distribution.png": ("statistics", (1680, 0, 3366, 1210)),
    "gender-distribution.png": ("statistics", (10, 1400, 1660, 2590)),
    "age-distribution.png": ("statistics", (1670, 1400, 3360, 2590)),
}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--overview", required=True, type=Path)
    parser.add_argument("--statistics", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    project = Path(__file__).resolve().parents[1]
    web_dirs = {project / name for name in ("src", "public", "dist")}
    sources = {
        "overview": Image.open(args.overview),
        "statistics": Image.open(args.statistics),
    }
    args.output.mkdir(parents=True, exist_ok=True)

    try:
        for output_name, (source_name, box) in CROPS.items():
            output_path = args.output / output_name
            if output_name == "hotel-recording-scene.png" and web_dirs.intersection(
                output_path.resolve().parents
            ):
                print(f"Skipped {output_name} to keep the published photo face-blurred.")
                continue
            source = sources[source_name]
            if box[2] > source.width or box[3] > source.height:
                raise ValueError(
                    f"Crop {output_name} {box} exceeds {source_name} size "
                    f"{source.size}. Render both PDFs at 300 DPI."
                )
            source.crop(box).convert("RGB").save(
                output_path,
                format="PNG",
                optimize=True,
            )
            print(
                f"{output_name}: source={source_name} "
                f"source_size={source.size} crop={box} "
                f"output_size={(box[2] - box[0], box[3] - box[1])}"
            )
    finally:
        for source in sources.values():
            source.close()


if __name__ == "__main__":
    main()
