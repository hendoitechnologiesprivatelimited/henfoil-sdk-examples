# SDK Examples Validation Report

Generated for the five public example repositories under `sdk-examples/`.
Offline pytest (mocked HTTP): **16 passed** (henfoil 4 · henflow 3 · henmesh 3 · henstruct 3 · hensynth 3).

## Published package pins

| Repository | PyPI | npm |
|------------|------|-----|
| `henfoil-sdk-examples` | `henfoil==0.3.8` | `@hendoi/henfoil@0.1.8` |
| `henflow-sdk-examples` | `henflow==0.1.2` | `@hendoi/henflow@0.1.8` |
| `henmesh-sdk-examples` | `henmesh==0.1.2` | `@hendoi/henmesh@0.1.8` |
| `henstruct-sdk-examples` | `henstruct==0.1.2` | `@hendoi/henstruct@0.1.8` |
| `hensynth-sdk-examples` | `hensynth==0.1.2` | `@hendoi/hensynth@0.1.8` |

## Verified methods used in examples

### HENFOIL (Python Client + helpers)
`generate`, `polar`, `compare`, `optimize`, `batch`, `select`, `export_polar`, `suite_mesh`, `flow_rans`, `suite_fea`, `wing_pipeline`, `usage`, `sdk_budget`, module helper `trust_summary(payload)`.

### HENFOIL (JS / TS)
`generate`, `polar`, `compare`, `flowRans`, `suiteMesh`, `suiteFea`, `wingPipeline`, `usage`, `batch`, `select`, `exportPolar`.

### HENFLOW
`create_project`, `cfd_2d_panel`, `cfd_2d_viscous`, `cfd_2d_euler`, `cfd_2d_ns_sa`, `cfd_2d_ns_sst`, `cfd_3d_ns_wing`, `usage`, `methods`.

### HENMESH
`create_project`, `mesh_2d_airfoil`, `mesh_2d_section`, `mesh_2d_quality`, `mesh_2d_independence`, `mesh_3d_wing`, `cad_formats`, `usage`.

### HENSTRUCT
`create_project`, `fea_2d_plate`, `fea_2d_panel`, `fea_linear_static`, `fea_what_if`, `fea_verification`, `fea_export`, `usage`.

### HENSYNTH
`create_project`, `synthesize`, `analyze`, `mission_run`, `optimize`, `trade_study`, `aircraft_library`, `usage`.

## Recommended catalogue vs SDK support

Items below were requested in the product example catalogue. Only **verified** SDK methods were implemented. Unsupported catalogue items are listed so they are not invented.

### HENFOIL catalogue

| # | Requested example | Status |
|---|-------------------|--------|
| 1 | Generate NACA airfoil | **Supported** — `generate` |
| 2 | Import custom DAT airfoil | **Partial** — datasets include `.dat`; no dedicated SDK import method; coords passed to analysis APIs |
| 3 | Single-point aerodynamic analysis | **Supported** — `polar` |
| 4 | Airfoil polar analysis | **Supported** — `polar` / `export_polar` |
| 5 | Compare multiple airfoils | **Supported** — `compare` |
| 6 | Reynolds number sensitivity | **Partial** — use `polar` sweeps or Client `sensitivity` (available on Client; not all JS clients expose it) |
| 7 | Airfoil shape optimization | **Supported** — `optimize` |
| 8 | Airfoil mesh generation | **Supported** — `suite_mesh` |
| 9 | 2D RANS CFD analysis | **Supported** — `flow_rans` |
| 10 | 3D wing aerodynamic screening | **Supported** — `wing_pipeline` / `flow_rans_3d` on Client |
| 11 | Wing structural screening | **Supported** — `suite_fea` |
| 12 | Engineering Trust assessment | **Supported** — `trust_summary` helper |

### HENFLOW catalogue

| # | Requested example | Status |
|---|-------------------|--------|
| 1–5 | Panel / Cp / L-D / AoA / Re studies | **Supported** via `cfd_2d_*` family (body fields; no separate named SDK methods for “Cp only”) |
| 6 | CFD convergence monitoring | **Partial** — job polling via `job` / await; no dedicated convergence-stream API in SDK |
| 7 | 2D flow field visualization | **Partial** — results export + local matplotlib; no dedicated viz endpoint |
| 8 | 3D wing CFD screening | **Supported** — `cfd_3d_ns_wing` |
| 9 | Automated CFD parameter study | **Partial** — client-side loops over verified methods |
| 10 | CFD results export | **Partial** — write SDK JSON locally; no separate `cfd_export` on henflow Client |

Additional Client methods present but not always wrapped as numbered demos: `cfd_2d_ns_rke`, `cfd_2d_ns_rsm`, `cfd_2d_ns_trans_sst`.

### HENMESH catalogue

| # | Requested example | Status |
|---|-------------------|--------|
| 1–2 | C-grid / O-grid | **Not exposed as named methods** — use `mesh_2d_airfoil` / `mesh_2d_section` with topology fields the API accepts; do not invent topology helpers |
| 3–4 | BL mesh / first-cell height | **Partial** — inputs on mesh bodies where API documents them |
| 5 | Mesh quality | **Supported** — `mesh_2d_quality` (+ `mesh_3d_quality` on Client) |
| 6 | Mesh refinement study | **Supported** — `mesh_2d_independence` |
| 7 | 3D wing mesh | **Supported** — `mesh_3d_wing` |
| 8 | Grid independence | **Supported** — `mesh_2d_independence` |
| 9–10 | SU2 / VTK export | **Not a dedicated SDK method** on henmesh Client — use API/result payloads or CAD helpers (`cad_formats` / `cad_import`) without inventing exporters |

Also on Client but optional in demos: `mesh_fsi_map`.

### HENSTRUCT catalogue

| # | Requested example | Status |
|---|-------------------|--------|
| 1–2 | Plate / panel | **Supported** — `fea_2d_plate`, `fea_2d_panel` |
| 3–4 | Stress / displacement | **Partial** — returned in FEA payloads; no separate stress-only / displacement-only methods |
| 5–6 | Material / thickness studies | **Partial** — `fea_what_if` |
| 7 | Margin of safety | **Partial** — interpret payload fields; no `margin_of_safety` method |
| 8 | Load sensitivity | **Partial** — vary body inputs client-side |
| 9 | CFD pressure load integration | **Not a dedicated method** — handoff is product workflow; do not invent `integrate_cfd_loads` |
| 10 | Structural results export | **Supported** — `fea_export` |

### HENSYNTH catalogue

| # | Requested example | Status |
|---|-------------------|--------|
| 1–2 | Conceptual design / UAV sizing | **Supported** — `create_project` + `synthesize` |
| 3–5 | Weight / wing loading / endurance | **Partial** — via `analyze` / `mission_run` payloads |
| 6–7 | Mission feasibility / performance | **Supported** — `mission_run`, `analyze` |
| 8 | Stability and control screening | **Not a dedicated SDK method** — do not invent `stability_screen` |
| 9 | Configuration trade study | **Supported** — `trade_study` |
| 10 | Design optimization | **Supported** — `optimize` |

Also on Client: `sensitivity`, `sweep`, `envelope`, `robust`, `aircraft_import`, `aircraft_validate`.

## Safety / publication constraints

- No real API keys in repos (`.env.example` only; `LIVE_API=1` gates live tests).
- No proprietary C++ solvers or private backend source.
- Screening disclaimer required in every README.
- Offline CI uses mocked HTTP only.

## Frontend links

Product landings link to:

- https://github.com/hendoitechnologiesprivatelimited/henfoil-sdk-examples
- https://github.com/hendoitechnologiesprivatelimited/henflow-sdk-examples
- https://github.com/hendoitechnologiesprivatelimited/henmesh-sdk-examples
- https://github.com/hendoitechnologiesprivatelimited/henstruct-sdk-examples
- https://github.com/hendoitechnologiesprivatelimited/hensynth-sdk-examples

## Publication status (2026-12-03)

All five repositories are **public** under `hendoitechnologiesprivatelimited`:

| Repository | URL |
|------------|-----|
| henfoil-sdk-examples | https://github.com/hendoitechnologiesprivatelimited/henfoil-sdk-examples |
| henflow-sdk-examples | https://github.com/hendoitechnologiesprivatelimited/henflow-sdk-examples |
| henmesh-sdk-examples | https://github.com/hendoitechnologiesprivatelimited/henmesh-sdk-examples |
| henstruct-sdk-examples | https://github.com/hendoitechnologiesprivatelimited/henstruct-sdk-examples |
| hensynth-sdk-examples | https://github.com/hendoitechnologiesprivatelimited/hensynth-sdk-examples |

Offline pytest: **16 passed**. Live API tests remain gated behind `LIVE_API=1`.

**Note:** GitHub Actions CI (`.github/workflows/ci.yml`) is published on all five repos after refreshing the OAuth token with `workflow` scope.

## Publish / update steps

```powershell
gh auth login
gh auth refresh -h github.com -s workflow
cd sdk-examples
.\push_all_repos.ps1
```

## HENDOI TECHNOLOGIES PRIVATE LIMITED

| | |
|---|---|
| **Company** | HENDOI TECHNOLOGIES PRIVATE LIMITED |
| **Website** | https://hendoi.com |
| **API docs** | https://api.hendoi.com |
| **Support** | support@hendoi.com |
| **Phone / WhatsApp** | +91-9677261485 |
