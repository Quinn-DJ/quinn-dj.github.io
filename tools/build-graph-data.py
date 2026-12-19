#!/usr/bin/env python3
"""Generate static knowledge-graph JSON data from zensical.toml and docs/**/*.md."""

from __future__ import annotations

import json
import pathlib
import re
import tomllib
from collections import defaultdict
from datetime import datetime, timezone

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS_DIR = REPO_ROOT / "docs"
CONFIG_PATH = REPO_ROOT / "zensical.toml"
OUTPUT_PATH = DOCS_DIR / "assets" / "graph-data.json"

EXCLUDED_NAMES = {"index.md", "tags.md", "style-preview.md", "README.md"}
EXCLUDED_NAV_SECTIONS = {"DSA 解题报告"}
LINK_RE = re.compile(r"(?<!!)\[([^\]]+)\]\(([^)\s]+)")
FENCE_RE = re.compile(r"```.*?```", re.S)


def walk_nav(items, parents=()):
    result = []
    for item in items:
        if isinstance(item, dict):
            for label, value in item.items():
                if isinstance(value, str):
                    result.append((value, label, parents))
                elif isinstance(value, list):
                    result.extend(walk_nav(value, parents + (label,)))
        elif isinstance(item, str):
            result.append((item, None, parents))
    return result


def parse_front_matter(text: str):
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?", text, re.S)
    if not m:
        return {}, text
    fm_text = m.group(1)
    body = text[m.end():]
    data: dict = {}

    title_m = re.search(r"^title:\s*(.+)$", fm_text, re.M)
    if title_m:
        data["title"] = title_m.group(1).strip().strip("\"'")

    up_m = re.search(r"^up:\s*(.+)$", fm_text, re.M)
    if up_m:
        data["up"] = up_m.group(1).strip().strip("\"'")

    tags: list[str] = []
    inline_m = re.search(r"^tags:\s*\[(.*?)\]\s*$", fm_text, re.M)
    if inline_m:
        tags = [x.strip().strip("\"'") for x in inline_m.group(1).split(",") if x.strip()]
    else:
        blk_m = re.search(r"^tags:\s*\n((?:[ \t]+-[ \t]+.+\n?)+)", fm_text, re.M)
        if blk_m:
            for line in blk_m.group(1).splitlines():
                lm = re.match(r"^[ \t]+-[ \t]+(.+)$", line)
                if lm:
                    tags.append(lm.group(1).strip().strip("\"'"))
    data["tags"] = tags
    return data, body


def resolve_md(src_rel: str, target: str) -> str | None:
    clean = target.split("#", 1)[0].strip()
    if not clean or clean.startswith(("http://", "https://", "mailto:")):
        return None
    if not clean.endswith(".md"):
        return None
    resolved = (DOCS_DIR / src_rel).parent / clean
    try:
        return str(resolved.resolve().relative_to(DOCS_DIR.resolve()))
    except Exception:
        return None


def md_to_url(rel: str) -> str:
    """Convert docs-relative .md path to directory URL (relative to site root)."""
    return rel[:-3] + "/"


def group_key_for(rel: str, depth: int = 2) -> str:
    parts = pathlib.PurePosixPath(rel).parts[:-1]
    return "/".join(parts[:depth])


def main() -> None:
    cfg = tomllib.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    nav_entries = walk_nav(cfg["project"]["nav"])

    formal_meta: dict[str, tuple[str | None, tuple[str, ...]]] = {}
    for rel, nav_label, parents in nav_entries:
        if not rel.endswith(".md"):
            continue
        if pathlib.PurePosixPath(rel).name in EXCLUDED_NAMES:
            continue
        if any(p in EXCLUDED_NAV_SECTIONS for p in parents):
            continue
        if not (DOCS_DIR / rel).exists():
            continue
        formal_meta[rel] = (nav_label, parents)

    formal_set = set(formal_meta.keys())

    # Determine human-readable label for each group from nav parents
    group_label_votes: dict[str, list[str]] = defaultdict(list)
    for rel, (_, parents) in formal_meta.items():
        gk = group_key_for(rel, 2)
        if "/" in gk and len(parents) >= 2:
            group_label_votes[gk].append(parents[1])
        elif parents:
            group_label_votes[gk].append(parents[0])

    group_labels: dict[str, str] = {}
    for gk in sorted(group_label_votes):
        # Pick most frequent nav label
        votes = group_label_votes[gk]
        group_labels[gk] = max(set(votes), key=votes.count)

    # Parse notes and edges
    nodes_by_id: dict[str, dict] = {}
    edges_seen: set[tuple[str, str, str]] = set()
    links: list[dict] = []

    for rel in sorted(formal_set):
        text = (DOCS_DIR / rel).read_text(encoding="utf-8")
        fm, body = parse_front_matter(text)
        nav_label, _ = formal_meta[rel]
        gk = group_key_for(rel, 2)
        title = fm.get("title") or nav_label or pathlib.PurePosixPath(rel).stem

        nodes_by_id[rel] = {
            "id": rel,
            "title": title,
            "url": md_to_url(rel),
            "group": gk,
            "groupLabel": group_labels.get(gk, gk),
            "tags": fm.get("tags", []),
            "inDegree": 0,
            "outDegree": 0,
            "degree": 0,
        }

        # `up` hierarchy edge (parent -> child so direction follows reading order)
        up_val = fm.get("up")
        if up_val:
            up_target = resolve_md(rel, up_val)
            if up_target and up_target in formal_set and up_target != rel:
                key = (up_target, rel, "up")
                if key not in edges_seen:
                    edges_seen.add(key)
                    links.append({"source": up_target, "target": rel, "type": "up"})

        # Body markdown cross-links
        clean_body = FENCE_RE.sub("", body)
        for _, href in LINK_RE.findall(clean_body):
            target = resolve_md(rel, href)
            if target and target in formal_set and target != rel:
                key = (rel, target, "link")
                if key not in edges_seen:
                    edges_seen.add(key)
                    links.append({"source": rel, "target": target, "type": "link"})

    # Compute degrees
    for e in links:
        nodes_by_id[e["source"]]["outDegree"] += 1
        nodes_by_id[e["target"]]["inDegree"] += 1
    for n in nodes_by_id.values():
        n["degree"] = n["inDegree"] + n["outDegree"]

    # Build ordered groups list (sorted by Chinese locale-friendly order / key)
    group_counts: dict[str, int] = defaultdict(int)
    for n in nodes_by_id.values():
        group_counts[n["group"]] += 1

    ordered_groups = []
    for idx, gk in enumerate(sorted(group_counts.keys())):
        ordered_groups.append({
            "id": gk,
            "label": group_labels.get(gk, gk),
            "count": group_counts[gk],
            "colorIndex": idx,
        })

    payload = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "stats": {
            "nodes": len(nodes_by_id),
            "links": len(links),
            "upLinks": sum(1 for e in links if e["type"] == "up"),
            "refLinks": sum(1 for e in links if e["type"] == "link"),
            "groups": len(ordered_groups),
        },
        "groups": ordered_groups,
        "nodes": list(nodes_by_id.values()),
        "links": links,
    }

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(
        f"Generated {OUTPUT_PATH.relative_to(REPO_ROOT)}: "
        f"{payload['stats']['nodes']} nodes, "
        f"{payload['stats']['links']} links "
        f"({payload['stats']['upLinks']} up, {payload['stats']['refLinks']} ref), "
        f"{payload['stats']['groups']} groups."
    )


if __name__ == "__main__":
    main()
