#!/usr/bin/env python3
"""Example: trust_summary — HENFOIL SDK 0.3.8."""
"""
Problem
    Demonstrate `trust_summary` for early screening workflows.

Inputs / units
    Geometry and flight parameters use SI unless noted (m, m/s, Pa, kg).

Run steps
    1. Load API key from environment (offline tests mock the HTTP layer).
    2. Build the request body in `main()`.
    3. Invoke the verified SDK entry point for `trust_summary`.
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

from henfoil import Client, trust_summary

RESULTS = Path(__file__).resolve().parents[2] / "results"
RESULTS.mkdir(parents=True, exist_ok=True)


def main() -> dict:
    api_key = os.environ.get("HENFOIL_API_KEY", "offline-mock-key")
    client = Client(api_key=api_key)
    gen = client.generate(code='naca4:2412', n=80)
    coords = gen.get('coordinates', [])
    polar = client.polar(coords, re=3e6, mach=0.1, aoa=(0.0, 4.0, 2.0))
    out = trust_summary(polar)
    (RESULTS / "trust_summary.json").write_text(json.dumps(out, indent=2, default=str))
    return out


if __name__ == "__main__":
    main()
