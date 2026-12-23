# AI는 누구를 추천할까? — Who does AI recommend?

GenRank 개발·영상 공모전 2027 (Development Track) entry.
Participant 0109 · deadline 2027-01-11 23:59 KST.

A web app that compares, for the same category, which brands AI recommends in
**Korea** (`language=ko`, weekly index) versus **North America**
(`language=en`, monthly index), together with the sources each region's AI
answers cite. Built from the perspective of a foreign resident in Korea:
how does AI "see" Korea compared with another market?

Scores are only comparable within a region, so the UI compares **ranks and
presence**, with bars normalized to each region's leader (= 100). Edition date
and methodology version are shown per region, because the two indexes are not
the same snapshot.

**Source: GenRank.com** (attribution shown in the app footer).

## Run locally

No dependencies — Python 3 standard library only.

```sh
python3 server.py
# open http://localhost:8000
```

Without an API key the app serves real sample data explored on 2026-12-21
(8 categories, top 5 per region), so it works out of the box.

## Live data

Set the GenRank API key as an environment variable **on the server only**
(never in the browser, never in this repo):

```sh
GENRANK_API_KEY=grk_... python3 server.py
```

The backend then calls `https://www.genrank.com/api/v2`
(`GET /categories?q=` search merged across `ko`/`en`, plus
`/categories/{key}/rankings` top 10 with previous-rank movement and
`/citations` for `ko` and `en`,
`Authorization: Bearer <key>`), spacing calls ~2 s apart (contest limit
30/min) and caching each category in memory for 6 hours
(`CACHE_TTL_SECONDS` to change), so visitors never spend the key's quota.
If the upstream call fails, it falls back to the sample snapshot.

## Deploy

Any host that runs a Python process works (Render, Railway, Fly.io, a VPS…):

- Start command: `python3 server.py`
- Environment: `GENRANK_API_KEY` (secret), optionally `PORT`
  (most hosts inject it automatically; default 8000).

The deployed URL must open without login, as the contest requires.

## Structure

```
server.py               stdlib backend: static files + /api/categories + /api/compare
static/index.html       screens 1 (category picker), 2 (comparison) and 3 (brand sheet)
static/style.css        responsive styling, demo-video friendly
static/app.js           UI logic, ko/en/es interface strings
data/sample_data.json   real snapshot explored 2026-12-21 (fallback / no-key mode)
.env.example            environment variables template (no real key)
Procfile                start command for Procfile-based hosts
render.yaml             Render Blueprint (key entered in dashboard, never in git)
```

## AI tools declaration

Development was assisted by AI coding tools (Muse), as declared to the
contest: code generation and data exploration support. The idea, product
decisions and final review are the participant's.
