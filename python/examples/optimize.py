#!/usr/bin/env python3
"""Example: optimize — HENFOIL SDK 0.3.8."""
"""
Problem
    Demonstrate `optimize` for early screening workflows.

Inputs / units
    Geometry and flight parameters use SI unless noted (m, m/s, Pa, kg).

Run steps
    1. Load API key from environment (offline tests mock the HTTP layer).
    2. Build the request body in `main()`.
    3. Invoke the verified SDK entry point for `optimize`.
    4. Write JSON/CSV under `results/` and inspect Trust / HOLD.

Interpret results
    Read `summary`, force/mesh metrics, and any `holdCodes` before decisions.

Assumptions
    Screening defaults; not certification analysis.

Trust / HOLD
    Use `trust_summary` (HENFOIL) or payload `decisionGate` / `holdCodes`; treat HOLD as block.
"""
import json
import os
from pathlib import Path

from henfoil import Client

RESULTS = Path(__file__).resolve().parents[2] / "results"
RESULTS.mkdir(parents=True, exist_ok=True)


def main() -> dict:
    api_key = os.environ.get("HENFOIL_API_KEY", "offline-mock-key")
    client = Client(api_key=api_key)
    gen = client.generate(code='naca4:2412', n=80)
    coords = gen.get('coordinates', [])
    out = client.optimize(coords, body={'objective': 'max_ld'}, await_job=False)
    (RESULTS / "optimize.json").write_text(json.dumps(out, indent=2, default=str))
    return out


if __name__ == "__main__":
    main()
