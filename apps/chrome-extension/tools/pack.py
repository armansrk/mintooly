"""Package the extension zip (manifest.json at the zip root) and the source zip."""
import zipfile
from pathlib import Path

EXT = Path(__file__).resolve().parent.parent
DIST = EXT / "dist"
DIST.mkdir(exist_ok=True)
EXT_ZIP = DIST / "toolkitsmith-chrome-extension-v1.0.0.zip"
SRC_ZIP = DIST / "toolkitsmith-chrome-extension-source-v1.0.0.zip"
FIXED_TIME = (2026, 1, 1, 0, 0, 0)
SKIP_PARTS = {"node_modules", "dist", ".git"}


def write_file(zf, arcname, source):
    info = zipfile.ZipInfo(arcname, date_time=FIXED_TIME)
    info.compress_type = zipfile.ZIP_DEFLATED
    info.external_attr = 0o644 << 16
    zf.writestr(info, source.read_bytes())


with zipfile.ZipFile(EXT_ZIP, "w") as zf:
    for path in sorted((EXT / "extension").rglob("*")):
        if path.is_file():
            write_file(zf, path.relative_to(EXT / "extension").as_posix(), path)

with zipfile.ZipFile(SRC_ZIP, "w") as zf:
    for path in sorted(EXT.rglob("*")):
        rel = path.relative_to(EXT)
        if not path.is_file() or any(part in SKIP_PARTS for part in rel.parts):
            continue
        write_file(zf, rel.as_posix(), path)

for zip_path in (EXT_ZIP, SRC_ZIP):
    print(f"{zip_path} ({zip_path.stat().st_size} bytes)")
