<div align="center">

![CareAuth AI Hero Banner](docs/images/hero_banner.svg)

[![CI](https://github.com/moaaz9222/CareAuth-AI/actions/workflows/ci.yml/badge.svg)](https://github.com/moaaz9222/CareAuth-AI/actions/workflows/ci.yml)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI_%2B_SQLModel-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js_15-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

> **Demonstration Prototype Notice:** CareAuth AI uses synthetic patient, payer, and policy records with no production security controls. It must **not** be used with real Protected Health Information (PHI).

---

## Overview

**CareAuth AI** is a multi-agent prior-authorization workflow assistant for hospital authorization coordinators. It evaluates a prior-authorization request against insurance policy corpora via RAG, verifies every mandatory attachment deterministically, blocks incomplete submissions with section-level policy citations, and generates structured packets and payer rejection remediation checklists.

![CareAuth AI Prior Authorization & Policy Citation Workspace](docs/screenshots/careauth_dashboard.png)

---

## Multi-Agent Architecture

```mermaid
flowchart LR
    UI["Next.js 15 Workspace<br/>(Dashboard, Review, Payer Portal)"] --> API["FastAPI REST API<br/>(SQLModel + SQLite)"]
    API --> ORCH["Async Orchestrator<br/>(asyncio.gather)"]
    ORCH --> COV["Coverage Agent<br/>RAG Policy Retrieval + Rules Engine"]
    ORCH --> DOC["Documentation Agent<br/>Deterministic Gap Gate"]
    API --> COMM["Communication Agent<br/>Submission Packet & Rejection Resolution"]
    API --> PAYER["Mock Payer Simulator<br/>Scripted + Manual Adjudication"]
```

### Core Capabilities

- **Parallel Multi-Agent Orchestration (`app/agents/orchestrator.py`)** — Executes `CoverageAgent` and `DocumentationAgent` concurrently via `asyncio.gather` with retry and fail-safe degradation (`ready_for_submission` never defaults to optimistic on agent failure).
- **RAG Policy Citation Grounding (`app/agents/rag/rag_pipeline.py`)** — Retrieves verbatim policy clauses (e.g., `ABC Insurance MRI Authorization Policy §4.2`, `§4.3`, `§6.1`) and scores evidence strength (`HIGH` / `MEDIUM` / `LOW`).
- **Deterministic Submission Blocking (`app/agents/documentation/documentation_agent.py`)** — Enforces mandatory document matrices (`insurance_card`, `physician_order`, `clinical_notes`, `prior_imaging_report`) before unlocking submission.
- **Payer Rejection Resolution (`app/agents/communication/communication_agent.py`)** — Compiles `PA-{YYYYMMDD}-{seq}` submission packets and converts payer denial notices into actionable coordinator checklists.
- **Frozen Cross-Stack Contracts (`contracts/contracts.py`, `contracts/contracts.ts`)** — Synchronized Pydantic v2 and TypeScript schemas across backend and frontend.

---

## Quick Start

### 1. Backend (FastAPI + SQLite)

```bash
pip install -r requirements.txt
cp .env.example .env
# Add OPENAI_API_KEY (or GEMINI_API_KEY + OPENAI_BASE_URL) in .env
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend (Next.js 15)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000** for the coordinator workspace, **http://localhost:3000/payer** for the payer portal, and **http://localhost:8000/docs** for the interactive FastAPI OpenAPI specification.

---

## Project Structure

```text
CareAuth-AI/
├── app/
│   ├── agents/           # Coverage, Documentation, Communication, RAG & Orchestrator
│   ├── api/              # FastAPI endpoints & lifecycle routing
│   ├── mock_payer/       # Scripted & manual payer decision simulator
│   ├── models/           # SQLModel database entities
│   ├── seed/policies/    # Sample insurance coverage & authorization markdown policies
│   └── services/         # Authorization state machine
├── contracts/            # Frozen Python (Pydantic) & TypeScript API contracts
├── frontend/             # Next.js 15 + Tailwind CSS + shadcn/ui application
├── docs/                 # Hero banner & UI review workspace screenshots
├── LIVE_DEMO_KIT/        # Synthetic sample PDFs & coordinator walkthrough script
└── .github/workflows/    # Continuous integration compilation & contract checks
```

---

## Safety Boundary

*CareAuth AI determines whether an administrative prior-authorization packet is complete and consistent with the loaded policy text. It does not determine clinical appropriateness or issue binding coverage determinations.*

## License

Distributed under the **MIT License**. See [LICENSE](LICENSE).
