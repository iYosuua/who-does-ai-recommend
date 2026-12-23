#!/usr/bin/env python3
"""¿A quién recomienda la IA? — Korea vs North America, powered by GenRank.

Stdlib-only backend. Serves the static frontend and exposes:
  GET /api/categories            -> featured category list
  GET /api/categories?q=QUERY    -> live category search (ko + en merged)
  GET /api/compare?category=KEY  -> rankings + citations for ko and en

If GENRANK_API_KEY is set in the environment, data comes live from the
GenRank API v2 (key stays server-side, responses cached in memory).
Without a key, real sample data explored on 2026-12-21 is served instead,
so the app works out of the box for reviewers.

Source: GenRank.com
"""
import json
import os
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
STATIC = ROOT / "static"
SAMPLE = json.loads((ROOT / "data" / "sample_data.json").read_text(encoding="utf-8"))

API_BASE = "https://www.genrank.com/api/v2"
API_KEY = os.environ.get("GENRANK_API_KEY", "").strip()
PORT = int(os.environ.get("PORT", "8000"))
CACHE_TTL = int(os.environ.get("CACHE_TTL_SECONDS", str(6 * 3600)))  # 6 hours
MIN_CALL_GAP = 2.1  # contest key limit is 30/min -> space calls ~2s

_cache = {}
_cache_lock = threading.Lock()
_last_call = [0.0]
_call_lock = threading.Lock()


def genrank_get(path):
    """One authenticated GET to GenRank, respecting the rate limit."""
    with _call_lock:
        wait = MIN_CALL_GAP - (time.time() - _last_call[0])
        if wait > 0:
            time.sleep(wait)
        req = urllib.request.Request(API_BASE + path)
        req.add_header("Authorization", "Bearer " + API_KEY)
        req.add_header("Accept", "application/json")
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.loads(resp.read().decode("utf-8"))
        finally:
            _last_call[0] = time.time()


def normalize_region(rankings_payload, citations_payload):
    rankings = []
    for item in (rankings_payload.get("rankings") or [])[:10]:
        rankings.append({
            "rank": item.get("rank"),
            "name": item.get("name"),
            "score": item.get("score"),
            "previous_rank": item.get("previous_rank"),
        })
    domains = []
    for d in (citations_payload.get("domains") or [])[:5]:
        domains.append({
            "domain": d.get("domain"),
            "type": d.get("type"),
            "responses": d.get("responses"),
        })
    return {
        "edition": rankings_payload.get("week_start"),
        "methodology": rankings_payload.get("methodology_version"),
        "total_brands": rankings_payload.get("total"),
        "rankings": rankings,
        "citations": domains,
    }


_search_cache = {}


def live_search(query):
    """Search categories in both indexes and merge by key (same keys)."""
    cache_key = query.lower()
    with _cache_lock:
        hit = _search_cache.get(cache_key)
        if hit and time.time() - hit[0] < 3600:
            return hit[1]
    merged = {}
    for lang in ("ko", "en"):
        payload = genrank_get(
            "/categories?language=" + lang + "&q=" + urllib.parse.quote(query))
        for cat in payload.get("categories") or []:
            entry = merged.setdefault(cat["key"], {
                "key": cat["key"],
                "name_ko": cat.get("name_ko") or cat["key"],
                "name_en": cat.get("name_en") or cat["key"],
                "name_es": cat.get("name_en") or cat["key"],
                "brands": cat.get("brands"),
                "questions": cat.get("questions"),
            })
            if cat.get("name_ko"):
                entry["name_ko"] = cat["name_ko"]
            if cat.get("name_en"):
                entry["name_en"] = cat["name_en"]
                if entry["name_es"] == entry["key"]:
                    entry["name_es"] = cat["name_en"]
    result = list(merged.values())[:24]
    with _cache_lock:
        _search_cache[cache_key] = (time.time(), result)
    return result


def live_compare(category_key):
    key = urllib.parse.quote(category_key, safe="")
    regions = {}
    regions_meta = {}
    for lang in ("ko", "en"):
        rankings = genrank_get(f"/categories/{key}/rankings?language={lang}&limit=10")
        citations = genrank_get(f"/categories/{key}/citations?language={lang}&limit=5&urls=0")
        regions[lang] = normalize_region(rankings, citations)
        if rankings.get("category"):
            regions_meta.update({k: v for k, v in rankings["category"].items() if v})
    meta = next((c for c in SAMPLE["categories"] if c["key"] == category_key), {})
    return {
        "category": category_key,
        "name_en": meta.get("name_en") or regions_meta.get("name_en", category_key),
        "name_ko": meta.get("name_ko") or regions_meta.get("name_ko", category_key),
        "name_es": meta.get("name_es") or regions_meta.get("name_en", category_key),
        "live": True,
        "regions": regions,
        "source": "GenRank.com",
    }


def compare(category_key):
    if not API_KEY:
        sample = SAMPLE["comparisons"].get(category_key)
        if sample is None:
            return None
        return dict(sample, live=False, source="GenRank.com")
    with _cache_lock:
        hit = _cache.get(category_key)
        if hit and time.time() - hit[0] < CACHE_TTL:
            return hit[1]
    try:
        data = live_compare(category_key)
    except (urllib.error.URLError, TimeoutError, ValueError):
        # Fall back to the sample snapshot rather than showing an error page.
        sample = SAMPLE["comparisons"].get(category_key)
        if sample is None:
            raise
        return dict(sample, live=False, source="GenRank.com")
    with _cache_lock:
        _cache[category_key] = (time.time(), data)
    return data


CONTENT_TYPES = {".html": "text/html; charset=utf-8",
                 ".css": "text/css; charset=utf-8",
                 ".js": "text/javascript; charset=utf-8",
                 ".json": "application/json; charset=utf-8"}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):  # keep logs quiet
        pass

    def send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        if path == "/api/categories":
            params = urllib.parse.parse_qs(parsed.query)
            query = (params.get("q") or [""])[0].strip()
            if query and API_KEY:
                try:
                    found = live_search(query)
                except Exception as exc:
                    self.send_json({"error": f"upstream error: {exc}"}, 502)
                    return
                self.send_json({"categories": found, "live": True,
                                "query": query, "source": "GenRank.com"})
                return
            self.send_json({"categories": SAMPLE["categories"],
                            "live": bool(API_KEY), "source": "GenRank.com"})
            return
        if path == "/api/compare":
            params = urllib.parse.parse_qs(parsed.query)
            category = (params.get("category") or [""])[0]
            if not category:
                self.send_json({"error": "category parameter required"}, 400)
                return
            try:
                data = compare(category)
            except Exception as exc:  # upstream failure with no sample fallback
                self.send_json({"error": f"upstream error: {exc}"}, 502)
                return
            if data is None:
                self.send_json({"error": "unknown category"}, 404)
                return
            self.send_json(data)
            return
        # Static files (frontend). Only files inside static/ are served.
        rel = "index.html" if path in ("/", "") else path.lstrip("/")
        target = (STATIC / rel).resolve()
        if STATIC.resolve() not in target.parents and target != STATIC.resolve():
            self.send_response(403); self.end_headers(); return
        if not target.is_file():
            self.send_response(404); self.end_headers(); return
        body = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type",
                         CONTENT_TYPES.get(target.suffix, "application/octet-stream"))
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    mode = "live GenRank API" if API_KEY else "sample data (no GENRANK_API_KEY)"
    print(f"Serving on http://localhost:{PORT}  [{mode}]")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
