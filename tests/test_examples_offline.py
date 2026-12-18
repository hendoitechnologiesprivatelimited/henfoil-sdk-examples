import importlib.util
from pathlib import Path

PY_EXAMPLES = Path(__file__).resolve().parents[1] / "python" / "examples"

def test_trust_summary_helper():
    from henfoil import trust_summary
    s = trust_summary({"summary": {"cl": 1.0}, "holdCodes": []})
    assert isinstance(s, dict)

def test_example_generate_runs(mock_client):
    path = PY_EXAMPLES / "generate.py"
    spec = importlib.util.spec_from_file_location("ex_generate", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    out = mod.main()
    assert isinstance(out, dict)

def test_example_predict_runs(mock_client):
    path = PY_EXAMPLES / "predict.py"
    spec = importlib.util.spec_from_file_location("ex_predict", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    out = mod.main()
    assert isinstance(out, dict)

def test_example_compare_runs(mock_client):
    path = PY_EXAMPLES / "compare.py"
    spec = importlib.util.spec_from_file_location("ex_compare", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    out = mod.main()
    assert isinstance(out, dict)
