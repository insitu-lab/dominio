#!/usr/bin/env python3
"""Inspect and optionally mirror pinned CC0 GLB assets, with no dependencies."""
import argparse
import hashlib
import json
from pathlib import Path
import struct
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
SPECS = [
    ("characters", "casual-walker", 1, 0),
    ("characters", "casual-walker", 1, 1),
    ("characters", "hiker", 1, 1),
    ("characters", "road-worker", 1, 1),
    ("characters", "dog-walker", 1, 1),
    ("vehicles", "family-sedan", 1, 2),
    ("vehicles", "suv", 1, 1),
    ("vehicles", "supercar", 2, 2),
]
LIMIT = 12 * 1024 * 1024

def validate(data, category):
    if not 20 <= len(data) <= LIMIT:
        raise ValueError("unexpected file size")
    magic, version, total = struct.unpack_from("<4sII", data)
    if (magic, version, total) != (b"glTF", 2, len(data)):
        raise ValueError("invalid GLB header")
    size, kind = struct.unpack_from("<I4s", data, 12)
    if kind != b"JSON" or size > len(data) - 20:
        raise ValueError("invalid JSON chunk")
    model = json.loads(data[20:20+size])
    if not model.get("meshes") or not model.get("scenes"):
        raise ValueError("missing scene or meshes")
    names = {n.get("name", "") for n in model.get("nodes", [])}
    clips = {a.get("name", "").lower() for a in model.get("animations", [])}
    if category == "characters":
        if not model.get("skins") or not {"idle", "walk"} <= clips:
            raise ValueError("missing skin or required animations")
    else:
        required = {"wheel_FL", "wheel_FR", "wheel_RL", "wheel_RR"}
        if not required <= names:
            raise ValueError("missing wheel nodes: " + str(sorted(required - names)))
    return {"bytes": len(data), "sha256": hashlib.sha256(data).hexdigest(),
            "clips": sorted(clips), "nodes": len(names),
            "extensions": model.get("extensionsRequired", [])}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--mirror", action="store_true", help="write validated files locally")
    parser.add_argument("--local-only", action="store_true")
    args = parser.parse_args()
    failed = 0
    for category, slug, version, lod in SPECS:
        dest = ROOT / "assets" / category / f"{slug}-v{version}-lod{lod}.glb"
        url = f"https://tevy.dev/models/{slug}/v{version}/lod{lod}.glb"
        try:
            if dest.exists():
                data = dest.read_bytes()
            elif args.local_only:
                raise FileNotFoundError(dest)
            else:
                with urllib.request.urlopen(url, timeout=25) as response:
                    data = response.read(LIMIT + 1)
            report = validate(data, category)
            if args.mirror:
                dest.parent.mkdir(parents=True, exist_ok=True)
                temp = dest.with_suffix(".tmp")
                temp.write_bytes(data)
                temp.replace(dest)
            print(json.dumps({"asset": slug, "lod": lod, "status": "ok", **report}))
        except Exception as exc:
            failed += 1
            print(json.dumps({"asset": slug, "lod": lod, "status": "failed", "error": str(exc)}))
    return int(bool(failed))

if __name__ == "__main__":
    raise SystemExit(main())
