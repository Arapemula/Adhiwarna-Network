# AGENTS.md — Guidelines & Rules for AI Coding Assistants

Welcome to the **Adhiwarna Network** repository. This document defines mandatory guidelines, architectural boundaries, coding conventions, and workflow rules for all AI agents (Antigravity, Gemini, Copilot, etc.) working on this codebase.

---

## 1. Project Overview & Core Tech Stack

- **Project Name**: Adhiwarna Network — Multi-Branch Business Network & Monitoring System
- **Frontend Stack**: React 18/19 + TypeScript + Vite + Tailwind CSS (v4) + Lucide Icons + Recharts + Canvas Confetti
- **Design Aesthetic**: **Zentra Soft Violet Design System** (Pastel purple/lavender `#f0eeff`, `#635bff` primary accent, rounded 2xl/3xl cards, Plus Jakarta Sans typography, clean glassmorphism).
- **Backend Architecture Blueprint**: NestJS + Neon Serverless Postgres (PostGIS) + Redis + Socket.io + BullMQ (refer to `Architecture.md`).

---

## 2. Mandatory Rules for AI Agents

### Rule 1: TypeScript Strictness & Type-Only Imports
- Always enforce strict TypeScript mode.
- When importing types or interfaces, **MUST use `import type { ... }`** syntax due to `verbatimModuleSyntax` configuration in `tsconfig.json`.
  ```typescript
  // CORRECT
  import type { Branch, Product } from './types';

  // INCORRECT (Will break build)
  import { Branch, Product } from './types';
  ```

### Rule 2: Design Aesthetics Consistency
- All UI components MUST adhere to the Zentra visual design guidelines.
- Do NOT use plain default browser colors (e.g. basic `#ff0000` or `#0000ff`). Use curated Tailwind theme tokens (`zentra-primary`, `zentra-pillBg`, soft slate tints).
- Always ensure hover states, active states, soft borders (`border-purple-100/60`), and rounded corners (`rounded-2xl` or `rounded-3xl`) are included.

### Rule 3: Zero Build Error Policy
- NEVER state a task or refactoring is finished without verifying TypeScript compilation (`npm run build`).
- Ensure no unused imports, variables, or invalid PostCSS configurations exist.

### Rule 4: Data Integriy & Offline-First Strategy
- When modifying POS or Transaction logic, preserve the **Client-side UUID v4 generation** and **Idempotency Key** handling.
- Never hardcode static pixel layout heights or bypass tenant/branch isolation checks.

---

## 3. Directory Layout & Key File Locations

```
Adhiwarna Network/
├── PRD.md                  # Product Requirement Document
├── AGENTS.md               # AI Agent Guidelines & Rules (This file)
├── Architecture.md         # Full Technical & System Architecture Blueprint
├── TODO.md                 # Project Task Roadmap & Development Backlog
├── Workflow.md             # Development, Offline Sync, & Deployment Workflow
├── Security.md             # Multi-Tenant RBAC & Keamanan Data Matrix
├── Memory.md               # Architectural Decisions (ADR) & Domain Glossary
├── index.html              # HTML Entry Point with Plus Jakarta Sans Font
├── package.json            # Project Dependencies & Scripts
├── tailwind.config.js      # Custom Theme Colors & Tokens
├── vite.config.ts          # Vite + @tailwindcss/vite Configuration
└── src/
    ├── App.tsx             # Root Application Container & Global State
    ├── main.tsx            # App Mounting Point
    ├── index.css           # Tailwind v4 @import Directive & Glass Styles
    ├── types/
    │   └── index.ts        # Core TypeScript Data Interfaces
    ├── data/
    │   └── mockData.ts     # Indonesian Business Network Seed Dataset
    └── components/
        ├── Sidebar.tsx     # Zentra-style Left Navigation Bar
        ├── HeaderBanner.tsx # Sky Cloud Header & Context Switcher
        └── views/
            ├── DashboardOverview.tsx  # HQ Financial Overview & Stat Cards
            ├── GISAnalyticsView.tsx   # Interactive GIS Branch Map & Leaderboard
            ├── HQMasterDataView.tsx   # Catalog & Multi-Zone Pricing Matrix
            ├── BranchPOSView.tsx      # Terminal POS Kasir & E-Receipt
            ├── BranchOpsView.tsx      # Shift Reconciliation & Petty Cash
            ├── SupplyChainView.tsx    # Stock Transfer & Safety Stock Alert
            └── CommunicationHubView.tsx # Central Broadcast & Helpdesk
```

---

## 4. Useful Commands

```bash
# Start local development server
npm run dev

# Run TypeScript compilation check and production build
npm run build

# Preview production build locally
npm run preview
```
