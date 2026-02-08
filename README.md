# Mitchopolis Core (Legacy)

This folder contains legacy scaffolding and an older copy of `legal_ai_engine` kept for reference only. The active services live at the repo root:

- FastAPI Evidence Engine: `evidence_engine/`
- Express Legal AI Engine: `legal_ai_engine/`

Do not develop new features in `mitchopolis_core/legal_ai_engine`; prefer the root services and remove duplication over time.

## Scope and Boundaries

- Legacy reference only. No active runtime or automation should point here.
- If you need behavior, use the root services and `_core` scripts instead.

## Documentation

- Procedures and operational rules: `../docs/README.md`
