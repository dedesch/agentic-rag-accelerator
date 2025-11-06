# OddParrot Agentic RAG Accelerator

**Beyond retrieval: context engineering.**  
Production‑minded, AWS‑first agentic RAG starter that you can deploy, fork, and extend.

> _“OddParrot Agentic RAG moves beyond naive context stuffing. It’s composite retrieval, semantic metadata, and policy‑aware agents that explain themselves.”_

---

## ✨ Features (MVP)
- **Agent loop (LangGraph-style)**: retrieve → compress → reason → cite (2 iterations).
- **Hybrid search**: vector + keyword via OpenSearch (Serverless by default).
- **AWS-friendly**: Bedrock (Claude 3.5/Haiku) by default, pluggable providers.
- **Ingest pipeline**: S3 watch → parse → chunk → embed.
- **Policy hooks**: simple doc‑level ACL checked on every hop.
- **Eval harness**: seed Q/A + Ragas script (optional).
- **React chat UI**: citations, sources panel, cost meter (placeholder).

## 🗺️ Architecture (MVP)
```
User → React Chat UI → Orchestrator (LangGraph) → Tools:
   ├─ HybridRetriever (OpenSearch: vector+BM25)
   ├─ Compressor (rerank + extractive)
   ├─ PolicyCheck (ACL, allow/deny)
   └─ Bedrock LLM (Claude) for planning + reasoning
Storage: S3 (docs) · OpenSearch (embeddings/index) · DynamoDB (policy/memory)
```

## 🚀 Quickstart (local dev)
Requirements: Python 3.12, Node 20, pnpm or npm, Docker (optional)

```bash
# 1) Orchestrator setup
cd services/orchestrator
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# Set your environment
cp .env.example .env
# Run
python app.py

# 2) Chat UI
cd ../../frontends/chatui
pnpm install  # or: npm install
pnpm dev      # or: npm run dev
```

Then open the UI (printed by Vite) and talk to the agent.
By default the retriever is a stub (local memory). Switch to OpenSearch when AWS is ready.

## ☁️ AWS deploy (skeleton)
- `infra/terraform` stands up VPC, S3 buckets, OpenSearch Serverless, DynamoDB, IAM, and ECS Fargate.
- `helm/` (optional) for EKS.
- Fill in variables in `infra/terraform/variables.tf` and run:
```bash
cd infra/terraform
terraform init && terraform apply
```

## 🧪 Evaluation (optional)
Drop seed Q/A in `eval/datasets/seed_qa.csv` and run `eval/ragas_evaluate.py`.

## 🔐 Security & Policy
- Per-document ACL is enforced before chunks are returned.
- Add your org policies in `services/orchestrator/policy/opa_policies.rego` (placeholder).

## 📦 License
Apache-2.0. See [LICENSE](./LICENSE).

## 🧭 Roadmap
- [ ] OpenSearch hybrid retriever adapter
- [ ] Bedrock tool calling + cost meter
- [ ] SQL retriever (Aurora/pgvector)
- [ ] Knowledge graph (Neptune) + entity cards
- [ ] Multi-tenant namespaces + KMS keys
- [ ] Advanced eval: coverage & freshness

---

### 💼 Consulting / Production Readiness
This accelerator is intentionally minimal.  
**For production deployments (policy-as-code, multi-tenant, observability, KMS, SSO, DR):** contact **OddParrot**.

- Website: https://oddparrot.com
- Email: hello@oddparrot.com
- LinkedIn: https://www.linkedin.com/company/oddparrot
