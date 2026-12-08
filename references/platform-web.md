# Web App & Full-Stack RL Optimization (`optimizer` · Web Playbook)

Specialized web application optimization playbook for Antigravity **`/optimizer`** ([SKILL.md](../SKILL.md)) covering React, Next.js, Vue, Svelte, SPA/PWA, and Node/Bun/Cloudflare Workers, running with strict model inheritance (`Model: "inherit"`).

> **Hard Guarantees:**
> 1. **Strict Model Lock (`Model: "inherit"`):** Never silently downgrade or switch models across subagents, `/swarm`, or `/teamwork` roles.
> 2. **Mandatory Phase 00A/00B Deep Codebase Survey + Deep External Research FIRST:** Study the entire scoped web codebase, then conduct deep external research (`search_web` + web.dev/framework/bundler/DB/cloud docs & benchmarks) and run `dd_campaign.py record-research` BEFORE `record-discovery`.
> 3. **Lossless Visual, Media & Output Quality by Default:** Never silently degrade image/video compression quality (WebP/AVIF lossy drops), remove visual polish/animations, strip accessibility (`aria-*`), or drop features to boost Lighthouse/LCP without explicit user opt-in.
> 4. **Zero Web UI, Responsive & Runtime Regressions:** Desktop (`1440×900`) and mobile (`390×844`) layouts, interactive flows, auth/cookies, SSR hydration, a11y landmarks, and zero new console/network errors must remain 100% intact.
> 5. **No Native Assembly Tier on Pure Web Targets:** Skip `lean_asm_gate.py` / `--assembly-addon` on web JS/TS/SPA/PWA apps (the assembly optimizer applies strictly to compiled native executables/kernels).

---

## 1. Headless Engine & Playbooks

All scripts live in the installed skill directory (`OPT_DIR="$HOME/.gemini/config/skills/optimizer/scripts"`, or `.agents/skills/optimizer/scripts` for project-local installs):
- Campaign CLI: `"$OPT_DIR/dd_campaign.py"` (pass `--platform web`; run `schema record-research` and `schema record-discovery` for exact JSON templates)
- Companion Playbooks: [discovery-and-budgeting.md](./discovery-and-budgeting.md), [regression-parity-and-repair.md](./regression-parity-and-repair.md), [roles-and-prompts.md](./roles-and-prompts.md)

---

## 2. Stage 1 (Phase 00A → 00B → 00C) — Full Codebase Study, Deep Research & Scope Selection *(NO BUDGET COMMITTED YET)*

1. **Phase 00A — Exhaustive Web Codebase Survey:**
   - **`codebase`:** Core Web Vitals (**LCP** ms, **INP** ms, **CLS**, **TTFB** ms), Lighthouse Performance score, JS/CSS gzipped bundle size (`KB`), SSR/hydration time, React/Vue/Svelte re-render count & main-thread long tasks, client canvas/WebGL/WASM FPS, API/GraphQL/SQL query p95 latency.
   - **`internal-resource`:** Browser JS heap growth & detached-DOM memory leaks (pair with `memory-leak-debugging`), server/Worker CPU-ms per request, build/HMR compile time, Redis/DB connection pool saturation.
   - **`external-provider`:** Paid LLM/AI API token spend, serverless/edge invocation & CPU billing, cloud DB read/write units (Firestore/BigQuery/Postgres), CDN/storage egress `MB` per session, paid third-party API calls & uncached polling/retries.
2. **Phase 00B — Mandatory Very Deep Web Optimization Research (`record-research`):**
   - Use `search_web` (and parallel read-only `research` subagents with `Model: "inherit"` on large codebases) to research the **exact stack & versions** found in Phase 00A:
     - `web.dev` / Chrome DevTools / V8 optimization guidance (LCP preload/fetchpriority, INP `scheduler.yield()`/content-visibility, zero-CLS layout containment, streaming SSR, code-splitting, tree-shaking).
     - Exact framework/bundler/runtime release docs (React Compiler/Server Components, Next.js/Vite/Rollup/esbuild, Cloudflare Workers/D1/R2/KV caching, Node/Bun/Postgres query planner & indexing).
     - Metered cloud/AI provider docs (context/prompt caching, batching, deduplication, edge CDN cache headers, read-unit reduction) with strict output parity.
     - Pitfalls & lossy shortcuts to reject (e.g., aggressive lossy image drops or hydration-breaking deferral).
   - Persist `research_dossier.json` via `"$OPT_DIR/dd_campaign.py" record-research --campaign-dir "$CAMPAIGN_DIR" --platform web --scope <entire-app|task-area> --codebase-survey @survey.json --research-findings @findings.json --rejected-ideas @rejected.json`.
3. **Phase 00C — Register Evidence-Backed Catalog & Present Target Menu in Chat:**
   - Use a git-clean `--campaign-dir` (scratch/temp or `.git/info/exclude`).
   - Run `"$OPT_DIR/dd_campaign.py" record-discovery --campaign-dir "$CAMPAIGN_DIR" --platform web --items @items.json --options @options.json` (each item citing `research_refs` + `researched_mechanisms`).
   - Present the Research Dossier summary and Target Selection table (including `criteria_impacts` and `tradeoff_options`) in chat. **Do NOT ask for budget or RL launch confirmation yet!** Wait for the user to confirm which targets & trade-off choices to benchmark.

---

## 3. Stage 2 & 3 (Phase 0, 0.5 & 0.75) — Baselines, Per-Project ROI Forecast & Budget Confirmation

1. **Run Untouched $x_0$ Baselines ONLY on User-Selected Options:**
   - Track progress via `dd_campaign.py baseline-progress --campaign-dir "$CAMPAIGN_DIR" --status running ...`.
   - **Unit & Integration Tests ($C_{\text{unit}}$):** Vitest / Jest / Bun test / pytest / Go test.
   - **Surrounding Web Features ($I_{\text{func}}$):** Every route, form submission, auth/session cookie flow, search/filter/sort, export/download, multi-tab sync (`BroadcastChannel`/IndexedDB), API response schema.
   - **Web UI, Responsive & A11y Parity ($I_{\text{UI}}$):** Playwright + Chrome DevTools MCP + Antigravity `browser` subagent (`Model: "inherit"`) capturing baseline screenshots at **`1440×900`** and **`390×844`**, computed layout/overflow checks, ARIA/keyboard-focus parity (pair with `a11y-debugging`), **0 new console errors**, **0 uncaught page errors**, **0 hydration mismatches**, and **0 new `>=400` network responses**.
   - **Lossless Visual & Output Quality ($I_{\text{qual}}$):** Pixel/visual diff within strict anti-aliasing tolerance, lossless image/export/canvas fidelity, unchanged LLM/API output quality on held-out evals.
   - **Statistical Repeat Count:** Run **≥ 4 baseline repeats** for `< 30s` evals (or ≥ 2 for slow Lighthouse/E2E suites) so `df ≥ 3` avoids `15.95×` noise-floor blowup.
2. **Publish Per-Project Measured ROI Comparison & Modest vs. Ambitious Goals:**
   - Run `dd_campaign.py set-goals --project-forecasts '<JSON>' ...` and present the Measured Baselines & Expected Lossless ROI Table (with `Skip` flags on low-ROI items) plus calibrated Modest vs. Ambitious comparison and optional Pilot 1 Top Target First in chat.
3. **Confirm Budget & Launch RL Optimization (ONLY After Reviewing Baselines & ROI):**
   - Wait for user confirmation (`dd_campaign.py select-goal`, optional Hard Caps, lossless policy) before freezing `contract.json` via `dd_campaign.py init` and launching RL search (Mode A `/teamwork` or Mode B `/swarm`/self-hosted fleet).

---

## 4. Phase 1–4 — DuoDiscover RL Loop, Repair Loop & Victory Gate

1. **Fast Inner Loop Yardsticks:** Build fast local proxies (single-route Playwright trace, isolated component/query microbenchmark, bundle-size analyzer, or static SQL/API cost model) with a fast smoke assertion so broken UI edits die in seconds.
2. **Five-Stage Clean-Room Gate & Keep-Gains-Fix-Regressions Repair Loop:**
   - Enforce `C_unit ∧ I_func ∧ I_UI ∧ I_qual ∧ A_cleanroom` on every true evaluation (`record-eval`).
   - If a high-speedup edit (e.g., aggressive memoization, SSR streaming, virtualization, or lazy loading) breaks a modal, responsive layout, hydration, or adjacent route, route it through the bounded **Regression-Repair Worker** (max 3 attempts) to preserve the speedup while restoring 100% parity — or quarantine it!
   - Record crisp `"What Changed & Why"` win records via `dd_campaign.py document-win`.
3. **Phase 4 Victory Auditor Gate:**
   - Re-run full unit tests, repeated canonical benchmarks/Lighthouse traces ($\ge 2\text{–}3\times$ for Student-$t$ LCB), full Playwright E2E + visual screenshot diffing at desktop & mobile viewports, zero console/hydration/network errors, lossless quality checks, and `dd_campaign.py victory-check` before publishing.
