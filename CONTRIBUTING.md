# Contributing

Thanks for your interest in improving the OddParrot Agentic RAG Accelerator!

## Workflow
1. Fork the repo and create a feature branch.
2. Write tests where applicable.
3. Run lint & type checks.
4. Open a Pull Request with a clear description and screenshots where relevant.

## Local Checks
```bash
# Python
ruff check .
mypy services/orchestrator

# JS/TS
cd frontends/chatui && pnpm lint && pnpm typecheck
```

## Commit Style
Use clear, conventional commits (e.g., `feat:`, `fix:`, `docs:`).
