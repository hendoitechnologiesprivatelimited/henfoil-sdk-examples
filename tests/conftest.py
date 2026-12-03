"""Offline pytest fixtures — mock HENFOIL HTTP."""
import os
import sys
from pathlib import Path
from unittest.mock import MagicMock, patch

import pytest

ROOT = Path(__file__).resolve().parents[1]
PY_EXAMPLES = ROOT / "python" / "examples"
sys.path.insert(0, str(ROOT / "python"))

os.environ.setdefault("HENFOIL_API_KEY", "offline-mock-key")
os.environ.setdefault("LIVE_API", "0")

MOCK_RESPONSE = {
    "ok": True,
    "mock": True,
    "summary": {"cl": 0.82, "cd": 0.018},
    "decisionGate": "PROCEED",
    "holdCodes": [],
    "coordinates": [{"x": 0.0, "y": 0.0}, {"x": 1.0, "y": 0.001}],
}


@pytest.fixture(autouse=True)
def _offline_env(monkeypatch):
    monkeypatch.setenv("LIVE_API", "0")


@pytest.fixture
def mock_client():
    with patch("henfoil.client.Client._post", return_value=MOCK_RESPONSE.copy()), \
         patch("henfoil.client.Client._get", return_value=MOCK_RESPONSE.copy()):
        yield
