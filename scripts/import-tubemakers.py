"""Import the exact owner-supplied reference archives without running their code."""
import hashlib
import io
import json
import stat
import sys
import zipfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "references" / "tubemakers"
MAX_BUNDLE = 2_000_000
MAX_EXPANDED = 2_000_000


def sha(data):
    return hashlib.sha256(data).hexdigest()


def validate_member(info):
    name = info.filename.rstrip("/") if info.is_dir() else info.filename
    path = PurePosixPath(name)
    if (not name or path.is_absolute() or "\\" in name or ":" in name
            or any(part in ("", ".", "..") for part in name.split("/"))
            or stat.S_ISLNK(info.external_attr >> 16)):
        raise ValueError("Unsafe archive entry: " + name)
    return path


def safe_target(path):
    if path.is_symlink() or not path.resolve().is_relative_to(ROOT):
        raise ValueError("Unsafe destination: " + str(path))
    for parent in path.parents:
        if parent == ROOT:
            break
        if parent.is_symlink():
            raise ValueError("Symlink destination: " + str(parent))
    return path


def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python scripts/import-tubemakers.py <bundle.zip>")
    bundle = Path(sys.argv[1])
    if bundle.stat().st_size > MAX_BUNDLE:
        raise ValueError("Bundle exceeds expected size limit")
    manifest = json.loads((TARGET / "archives.json").read_text(encoding="utf-8"))
    pending = {}
    with zipfile.ZipFile(bundle) as outer:
        entries = outer.infolist()
        if len(entries) != len(manifest) or {i.filename for i in entries} != set(manifest):
            raise ValueError("Bundle contents do not match manifest")
        if sum(i.file_size for i in entries) > MAX_BUNDLE:
            raise ValueError("Expanded bundle exceeds limit")
        for entry in entries:
            validate_member(entry)
            spec = manifest[entry.filename]
            raw = outer.read(entry)
            if sha(raw) != spec["sha256"]:
                raise ValueError("Archive hash mismatch: " + entry.filename)
            pending[TARGET / "archives" / entry.filename] = raw
            with zipfile.ZipFile(io.BytesIO(raw)) as archive:
                members = archive.infolist()
                if len(members) != spec["entries"] or len({i.filename for i in members}) != len(members):
                    raise ValueError("Unexpected archive inventory")
                if sum(i.file_size for i in members) > MAX_EXPANDED:
                    raise ValueError("Archive exceeds expanded limit")
                for member in members:
                    rel = validate_member(member)
                    if member.is_dir():
                        continue
                    data = archive.read(member)
                    if spec["extract"]:
                        pending[TARGET / "extracted" / spec["extract"] / Path(*rel.parts)] = data
    # Validate the entire set before writing; do not overwrite conflicting files.
    folded = set()
    for path, data in pending.items():
        safe_target(path)
        key = str(path).casefold()
        if key in folded:
            raise ValueError("Case-insensitive path collision")
        folded.add(key)
        if path.exists() and (not path.is_file() or path.read_bytes() != data):
            raise ValueError("Existing file differs; preserved: " + str(path))
    created = 0
    for path, data in pending.items():
        if not path.exists():
            path.parent.mkdir(parents=True, exist_ok=True)
            with path.open("xb") as f:
                f.write(data)
            created += 1
    print(json.dumps({"verified_archives": len(manifest), "files": len(pending),
                      "created": created, "existing_identical": len(pending)-created},
                     ensure_ascii=False))


if __name__ == "__main__":
    main()
