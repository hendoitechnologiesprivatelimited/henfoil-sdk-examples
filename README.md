# henfoil-sdk-examples

Official public examples for the **HENFOIL** SDK — airfoil geometry, polars, comparison,
optimization, mesh/CFD/FEA suite calls, wing pipeline screening, and Engineering Trust.

- Python: `pip install henfoil==0.3.8`
- JavaScript / TypeScript: `npm install @hendoi/henfoil@0.1.8`
- Product: [henfoil.hendoi.com](https://henfoil.hendoi.com)
- API docs: [api.hendoi.com](https://api.hendoi.com)

## Create an account and API key

1. Register / sign in at [hendoi.com/login](https://hendoi.com/login)
2. Open the HENFOIL console → Developers
3. Create an API key (`hfk_…`) and set `HENFOIL_API_KEY` in a local `.env` (from `.env.example`)
4. Track spend with `Client().usage()` / `sdk_budget()` — respect plan compute credits

Never commit real keys. Live calls consume subscription usage meters.

## Screening disclaimer

Examples are for **early design screening** and SDK integration only. They are **not**
certification-grade CFD, FEA, or loads analysis. Always read Trust / HOLD (`holdCodes`,
`decisionGate`, `trust_summary`) before design decisions.

## Numbered Python starters

| Script | Level | Verified method |
|--------|-------|-----------------|
| `python/01_generate_airfoil.py` | Beginner | `generate` |
| `python/02_airfoil_polar.py` | Beginner | `polar` (`aoa=(start,end,step)`) |
| `python/03_compare_airfoils.py` | Intermediate | `compare` |
| `python/04_optimization.py` | Intermediate | `optimize` |
| `python/05_wing_analysis.py` | Advanced | `wing_pipeline` |
| `python/06_trust_assessment.py` | Advanced | `trust_summary` helper |

Additional method demos live under `python/examples/`, `javascript/examples/`, and `typescript/examples/`.

## Layout

| Path | Purpose |
|------|---------|
| `python/` | Numbered starters + `examples/` + `requirements.txt` |
| `javascript/` | ESM `.mjs` samples |
| `typescript/` | TypeScript samples |
| `notebooks/` | Jupyter research / teaching notebooks |
| `datasets/` | Sample NACA `.dat` geometry |
| `results/` | Local JSON/CSV/plots (gitignored except README) |
| `tests/` | Offline pytest (mocked HTTP) |
| `docs/` | Getting started, authentication, troubleshooting |

## Verified Python surface used here

`generate`, `polar`, `compare`, `optimize`, `batch`, `select`, `export_polar`, `suite_mesh`,
`flow_rans`, `suite_fea`, `wing_pipeline`, `usage`, `sdk_budget`, plus module helper
`trust_summary(payload)`.

## Live vs offline

- Default `pytest` uses **offline mocks** (no API key).
- Live runs: `.env` with `HENFOIL_API_KEY`, then `LIVE_API=1` only when you intend to spend credits.

## Quick start

```bash
cd python
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python 01_generate_airfoil.py
```

## License

Example code is MIT-licensed (see `LICENSE`). HENDOI product software, solvers, and APIs
remain proprietary. Examples demonstrate public SDK clients only.

## HENDOI TECHNOLOGIES PRIVATE LIMITED

| | |
|---|---|
| **Company** | HENDOI TECHNOLOGIES PRIVATE LIMITED |
| **Website** | https://hendoi.com |
| **API docs** | https://api.hendoi.com |
| **Support** | support@hendoi.com |
| **Phone / WhatsApp** | +91-9677261485 |
