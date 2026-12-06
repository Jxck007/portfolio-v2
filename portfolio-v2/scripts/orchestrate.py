#!/usr/bin/env python3
"""Small, agent-neutral context packet builder. No network/model calls, secrets, or shell execution."""
import argparse
import json
import pathlib
import platform
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
COMMON = ("AGENTS.md", "docs/agent/STATE.md")
TASKS = {
    "foundation": ("tasks/foundation.md", "docs/agent/ORCHESTRATION.md"),
    "design": ("tasks/design.md", "DESIGN.md", "MOTION.md"),
    "release": ("tasks/release.md", "docs/agent/PREVIEW.md"),
}


def doctor():
    tools = ("git", "gh", "node", "bun", "python3", "uv", "codex", "claude", "opencode", "gemini", "hermes", "rg", "chromium", "google-chrome")
    print(json.dumps({"platform": platform.platform(), "machine": platform.machine(), "project": str(ROOT), "disk_free_bytes": shutil.disk_usage(ROOT).free, "executables": {t: shutil.which(t) for t in tools}}, indent=2))


def packet(name, limit):
    sections = []
    for rel in (*COMMON, *TASKS[name]):
        path = ROOT / rel
        if not path.is_file():
            raise SystemExit(f"Missing context file: {rel}")
        sections.append(f"\n--- {rel} ---\n" + path.read_text(encoding="utf-8"))
    result = "".join(sections)
    size = len(result.encode("utf-8"))
    if size > limit:
        raise SystemExit(f"Packet {size} bytes exceeds {limit} bytes. Shorten scoped docs or increase limit explicitly.")
    print(result)
    print(f"Context: {size} bytes (not a measured token count)", file=sys.stderr)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    sub.add_parser("doctor")
    p = sub.add_parser("packet")
    p.add_argument("task", choices=sorted(TASKS))
    p.add_argument("--max-bytes", type=int, default=12288)
    args = parser.parse_args()
    if args.action == "doctor":
        doctor()
    else:
        if args.max_bytes < 1:
            parser.error("--max-bytes must be positive")
        packet(args.task, args.max_bytes)


if __name__ == "__main__":
    main()
