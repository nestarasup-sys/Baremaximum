"""Open the two exact source packages in an ignored workspace; never execute them."""
import hashlib
import io
from pathlib import Path, PurePosixPath
import stat
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'references/tubemakers/upstream'
TARGET = ROOT / 'out/tubemakers-source'
ARCHIVES = {
    'tubemakers.plugin': ('original', '086c6c07232b3e7b313e7296ca3d6264b4c0c2441315715ea387fc58a899682a'),
    'TubeMakers-Codex.zip': ('codex', 'dcbea6b2eb09d15b5de703748ee77b073539679cf4fab5f62b428e3a10614187'),
}


def contained(path):
    if not path.resolve().is_relative_to(ROOT):
        raise ValueError(f'Path outside workspace: {path}')
    for parent in (path, *path.parents):
        if parent == ROOT:
            break
        if parent.is_symlink():
            raise ValueError(f'Symlink: {parent}')


def main():
    pending = {}
    names = set()
    for filename, (label, expected) in ARCHIVES.items():
        source = SOURCE / filename
        contained(source)
        raw = source.read_bytes()
        if hashlib.sha256(raw).hexdigest() != expected:
            raise ValueError(f'Unexpected archive hash: {filename}')
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            members = archive.infolist()
            if len(members) > 200 or sum(i.file_size for i in members) > 2_000_000:
                raise ValueError('Unexpected archive size')
            for member in members:
                name = member.filename.rstrip('/') if member.is_dir() else member.filename
                parts = name.split('/')
                if (not name or '\\' in name or ':' in name or any(p in ('', '.', '..') for p in parts)
                        or stat.S_ISLNK(member.external_attr >> 16)):
                    raise ValueError(f'Unsafe entry: {name}')
                path = TARGET / label / Path(*PurePosixPath(name).parts)
                contained(path)
                if member.is_dir():
                    continue
                key = str(path).casefold()
                if key in names:
                    raise ValueError(f'Duplicate path: {path}')
                names.add(key)
                pending[path] = archive.read(member)
    for path, data in pending.items():
        if path.exists() and (not path.is_file() or path.read_bytes() != data):
            raise ValueError(f'Existing file differs; preserved: {path}')
    created = 0
    for path, data in pending.items():
        contained(path)
        if not path.exists():
            path.parent.mkdir(parents=True, exist_ok=True)
            with path.open('xb') as output:
                output.write(data)
            created += 1
    print(f'2 archives verified; {len(pending)} files; {created} created; {len(pending)-created} unchanged')
    print(TARGET)


if __name__ == '__main__':
    main()
