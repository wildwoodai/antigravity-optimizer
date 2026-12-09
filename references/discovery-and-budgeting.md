# 3-Stage Research-Backed, Benchmark-First Discovery, Expected ROI Forecasting, Lossless Quality & Quota Budgeting

Before writing a single optimization edit — and **BEFORE running discovery or presenting any candidate optimization list to the user** — Antigravity **`/optimizer`** follows a **Goals-First, Research-Backed, Benchmark-First Flow** driven cleanly through `dd_campaign.py` and structured chat tables:
0. **Phase 00-Pre (Optimization Goals, Trade-Offs & Cloud Usage Baselines — BEFORE Discovery):** Confirm the user's criteria (`performance`, `efficiency`, `cost`) and tie-breaker (`tradeoffPriority`) via `ask_question` / chat and persist via `dd_campaign.py record-criteria`. When **`Lower Costs`** is selected, inspect connected plugin accounts (`list_plugin_accounts`) and signed-in cloud CLIs (`gcloud`, `aws`, `wrangler`, `vercel`, `supabase`, `az`) to pull real read-only usage baselines (`baselineMode: "live-cloud"`) or explicitly agree to modeled code/pricing estimates (`baselineMode: "estimates-only"`), persisting sanitized summaries to `$CAMPAIGN_DIR/cloud_baselines.json`.
0b. **Phase 00-Bench (User-Wait & Loading-Screen Audit, Mix-and-Match Benchmark Harness & SHA-256 Lock — Headless via `opt-benchmark-architect` + Chat):** Inspect the repository read-only for existing benchmark suites (filtering out helper/doc/report files and explaining runnable suites in ≤ 4 plain-English bullets). Offer the user any mix of: **(1) Recommended Unified User-Wait Benchmark Package** built by `opt-benchmark-architect` (`Model: "inherit"`, studying what makes the user wait — including **Loading Screens, Splash Screens & Blocking Spinners > 150 ms** — and combining discovered end-to-end wait moments into one modular GitHub-publishable suite; see [benchmark-architect.md](./benchmark-architect.md)), **(2) Existing benchmark(s)**, **(3) External GitHub benchmark repo URL(s)** (cloned read-only and executed live against the current build — never stale cached `summary.json`), and **(4) Custom plain-English workflow description**. Calibrate across `>= 4` untouched runs (`CV% <= 15%`), present the **User-Wait Coverage Matrix**, command, files, and stats in chat for explicit user approval, and **SHA-256 hash-lock it read-only** via `dd_campaign.py lock-benchmark` BEFORE Phase 00C / Stage 2 / Stage 3. Optionally offer standalone GitHub publishing (`--publish-to-github-at-end`) once optimization concludes.
1. **Stage 1 (Phase 00A → 00B → 00C — Deep Codebase Study, Mandatory Deep External Research & Scope Selection):**
   - **Phase 00A (Exhaustive Codebase Study):** Study the entire scoped codebase, runtime configs, dependencies, build/compiler flags, memory/GPU/I/O hot paths, and external SDK/API clients across all 3 lenses (`codebase`, `internal-resource`, `external-provider`), tailored to the confirmed `optimization_criteria`.
   - **Phase 00B (Mandatory Very Deep External Research):** After finishing the codebase study, run deep multi-source external research (`search_web`, official platform/runtime/compiler docs, papers, engineering benchmarks, release notes, and provider caching/pricing docs — using parallel read-only `research` subagents with `Model: "inherit"` on large stacks) specifically tailored to the bottlenecks and versions discovered in Phase 00A. Persist the complete survey & cited findings via **`dd_campaign.py record-research`**.
   - **Phase 00C (Evidence-Backed Target Menu):** Call **`dd_campaign.py record-discovery`** (mechanically gated on `research_dossier.json` and valid `research_refs` + `researched_mechanisms` per item, with `criteria_impacts` and explicit `tradeoff_options` wherever selected criteria oppose each other!). Present *everything worthwhile, researched, and benchmarkable* in chat with a structured Research Dossier summary right above the Target Selection table. **Do NOT ask for budget/RL confirmation yet!** Wait for the user to review the research, pick any per-target trade-offs, and confirm which targets to benchmark, then save `$CAMPAIGN_DIR/benchmark_scope.json` (including `perTargetTradeoffs`).
2. **Stage 2 (Phase 0 & 0.5 — Measure Baselines & Forecast Expected ROI):** Run untouched $x_0$ baselines (`≥ 4×` repeats for `< 30s` evals so `df ≥ 3` avoids `15.95×` noise-floor blowup) ONLY on the user's selected options, update `dd_campaign.py baseline-progress`, compute honest per-project expected ROI forecasts (`--project-forecasts`, explicitly flagging low-ROI items to skip) + Modest vs. Ambitious goals via `dd_campaign.py set-goals`, and present the measured ROI & Goals table in chat.
3. **Stage 3 (Phase 0.75 — Review ROI, Set Budget & Launch RL):** ONLY AFTER seeing real measured baselines and expected ROI does the user choose their Modest/Ambitious/Custom goal (`dd_campaign.py select-goal`), optionally select **Pilot 1 Top Target First**, set Time Budgets, Fleet Worker counts, Hard Caps, Lossless Quality policy, and opt-in Assembly policy (compiled native binaries only — OFF by default), saving `$CAMPAIGN_DIR/user_selection.json` before `dd_campaign.py init` launches RL search.

> **Git Hygiene:** Always place `--campaign-dir` in a scratch/temp folder outside the git repo (e.g. `<scratch>/duodiscover`) OR add `.duodiscover/` to `.git/info/exclude` so campaign artifacts never dirty `git status`.

---

## 1. Strict Model Lock (`Model: "inherit"`)

- Every subagent, `/teamwork` brief, and `/swarm` worker MUST inherit the user's currently selected model and effort level (`Model: "inherit"` on `invoke_subagent`; omit `model` on `swarm` calls).
- **Never** silently downgrade workers, evaluators, critics, or auditors to a weaker model tier.
- If a quota or capacity error occurs, stop and report it to the user rather than switching models automatically.

---

## 1.5. Phase 00-Pre — Optimization Criteria, Honest Trade-Offs & Cloud Usage Baselines

Never start Phase 00A/00B discovery or invent benchmark metrics before `optimization_criteria` is confirmed with the user and persisted via `dd_campaign.py record-criteria --campaign-dir "$CAMPAIGN_DIR" --goals <csv> --tradeoff-priority <priority>`.

### Tailoring Phase 00A/00B Lenses to Confirmed `optimization_criteria`

| Confirmed Criterion | Primary Discovery Lenses | Primary Benchmark Metrics & Phase 00B Research Focus |
|---|---|---|
| **`performance`** *(Improve Speed)* | `codebase` (primary), `internal-resource` | Latency (`p50`/`p95`/`p99` ms), cold start, LCP/INP, throughput (`ops/s`), frame pacing/FPS; research SOTA lossless algorithms, SIMD/GPU offload, concurrency, zero-copy pipelines, compiler/JIT flags. |
| **`efficiency`** *(Less Hardware)* | `internal-resource` (primary), `codebase` | Peak & steady-state RAM/VRAM MB, CPU utilization/wattage, battery/thermal draw, disk read/write amplification, binary/bundle KB, thread/pool footprint; research compact layouts (SoA/arenas), streaming I/O, backpressure, idle eviction. |
| **`cost`** *(Lower Cloud Bills)* | `external-provider` (primary), `internal-resource` | Metered \$ per 1k requests/jobs or projected \$/month across cloud compute, DB reads/writes, storage egress, and AI/API tokens (with **same or better** service & quality); research prompt/context caching, batch APIs, deduplication, query/egress elimination, zero-egress tiers, right-sized serverless/caching. |

- **When 2 or all 3 criteria are checked (Honest Trade-Off Rule):**
  - **You can usually maximize 1 criterion — sometimes 2 — at once.** Never pretend an optimization is a "free win" across all 3 when it trades one against another (e.g., always-warm replicas or larger RAM caches speed up responses while raising monthly cloud bills or memory footprint; request batching or heavier compression cuts bills while adding tail latency).
  - Always check `tradeoffPriority`:
    - `pareto-choose` *(Recommended)*: Present explicit side-by-side `tradeoff_options` on conflicting targets so the user picks Option A vs. Option B case-by-case.
    - `performance` / `efficiency` / `cost`: Favor that winning criterion on ties, while still surfacing explicit `tradeoff_options` whenever a high-impact alternative exists in the opposite direction.
  - Record per-target `criteria_impacts` and `tradeoff_options` in `dd_campaign.py record-discovery`, and propagate the user's `perTargetTradeoffs` into `dd_campaign.py set-goals` (`criteria_impacts`, `tradeoff_note`, and `--tradeoff-summary`).

### Concrete `record-discovery` JSON Example (`criteria_impacts` & `tradeoff_options`)

```json
{
  "id": "api_inference_tier",
  "title": "Document Enrichment Pipeline — Caching, Batching & Provisioning",
  "category": "external-provider",
  "benchmarkable": true,
  "benchmark_metric": "cost_usd_per_1k_docs_and_p95_ms",
  "benchmark_unit": "USD/1k docs & ms",
  "benchmark_direction": "lower_is_better",
  "benchmark_summary": "Measures metered API + cloud compute USD per 1,000 documents alongside end-to-end p95 response latency (ms) on a fixed 200-document fixture asserting byte-identical structured JSON outputs.",
  "researched_mechanisms": [
    "Content-hash deduplication + provider prompt/context caching for shared system prefixes",
    "Async micro-batching on provider batch endpoint vs. always-warm low-latency pool"
  ],
  "research_refs": ["res_provider_caching_01"],
  "criteria_impacts": {
    "performance": "tradeoff",
    "efficiency": "improves",
    "cost": "improves"
  },
  "tradeoff_summary": "Batching + scale-to-zero cuts monthly cloud & API bills by ~55%, whereas keeping warm workers + synchronous calls cuts p95 latency by ~45% at higher monthly spend.",
  "tradeoff_options": [
    {
      "id": "opt_lower_bill",
      "label": "Option A · Lower Cloud Bill",
      "favors": "cost",
      "gains": "Cuts metered API + compute spend ~55% via prompt caching, batch endpoint, and scale-to-zero workers with identical output quality.",
      "tradeoff": "Adds ~400–900 ms cold/batch wait time on uncached requests."
    },
    {
      "id": "opt_faster_speed",
      "label": "Option B · Faster Speed",
      "favors": "performance",
      "gains": "Cuts p95 latency ~45% via warm worker instances, in-memory prefix cache, and parallel fan-out.",
      "tradeoff": "Keeps warm-instance billing active (+~$90/mo vs. Option A) and increases steady-state RAM."
    }
  ]
}
```
*(Schema constraints enforced by `dd_campaign.py`: `criteria_impacts` keys must be in `{"performance", "efficiency", "cost"}` and values in `{"improves", "neutral", "tradeoff"}`; each entry in `tradeoff_options` requires unique non-empty `id`, `label`, `favors` in `{"performance", "efficiency", "cost", "balanced"}`, `gains`, and `tradeoff`.)*

### Safe, Read-Only Cloud Usage Baseline Commands & Zero-Secret Hygiene

When **`Lower Costs`** is selected and `baselineMode === "live-cloud"`:
1. **Check connected Antigravity plugins first:** Call `list_plugin_accounts` to see which cloud/SaaS providers are already authenticated via Plugins Manager OAuth (e.g., Cloudflare, Stripe, Google Cloud).
2. **Inspect project configs and signed-in cloud CLIs (`gcloud`, `aws`, `wrangler`, `vercel`, `supabase`, `az`)**, then run ONLY official **read-only** CLI queries for signed-in providers to gather real 30-day usage & spend telemetry before proposing cost benchmarks:
   - **GCP / Firebase (Cloud Billing, BigQuery, Firestore, Cloud Storage):**
     ```bash
     gcloud auth list --filter=status:ACTIVE --format="value(account)"
     gcloud config get-value project
     gcloud beta billing projects describe "<PROJECT_ID>" --format="yaml(billingAccountName,billingEnabled)"
     # If BigQuery Billing Export is configured (read-only query on user's export table):
     bq query --use_legacy_sql=false --nouse_cache \
       'SELECT service.description, ROUND(SUM(cost), 2) AS usd_30d FROM `<PROJECT_ID>.<BILLING_DATASET>.gcp_billing_export_v1_*` WHERE usage_start_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY) GROUP BY 1 ORDER BY 2 DESC LIMIT 15'
     # Read-only service usage metrics (e.g. Firestore reads, Storage egress, Cloud Run requests):
     gcloud monitoring time-series list --project="<PROJECT_ID>" --filter='metric.type="firestore.googleapis.com/document/read_count"' --interval-start-time="<ISO8601_30D_AGO>" --format=json
     ```
   - **Cloudflare (Workers, R2, D1, KV):**
     ```bash
     wrangler whoami
     # For Workers/R2/D1 analytics & request volumes, prefer the connected Cloudflare MCP plugin (if signed in via list_plugin_accounts) or read-only Wrangler inspection (`wrangler deployments list`, `wrangler d1 info <DB>`).
     ```
   - **AWS (Cost Explorer & STS):**
     ```bash
     aws sts get-caller-identity --output json
     aws ce get-cost-and-usage \
       --time-period Start=YYYY-MM-DD,End=YYYY-MM-DD \
       --granularity MONTHLY \
       --metrics UnblendedCost UsageQuantity \
       --group-by Type=DIMENSION,Key=SERVICE
     ```
   - **Vercel / Supabase / Metered AI & SaaS APIs (OpenAI, Anthropic, Gemini API, Stripe, etc.):**
     ```bash
     vercel whoami && vercel ls --limit 10
     supabase projects list
     # For metered AI/SaaS APIs without a read-only billing CLI, combine codebase call-site/token-volume instrumentation + published per-token/per-call pricing + user-provided monthly spend notes.
     ```
3. **If a provider is NOT signed in:** Never bypass auth or read credential files. Guide the user cleanly through the official login flow (`gcloud auth login`, `aws sso login`, `wrangler login`, `vercel login`, `supabase login`, `az login`, or Plugins Manager OAuth), then re-verify CLI auth status.
4. **If `baselineMode === "estimates-only"`:** Compute cost baselines transparently from code call counts + published provider pricing + user monthly spend notes saved in `$CAMPAIGN_DIR/cloud_baselines.json`, and state explicitly in Targets & ROI that dollar figures are **modeled estimates** rather than live invoice telemetry.
5. **Strict Zero-Secret Hygiene:**
   - **NEVER** read `.env`, `.env.local`, service-account JSON keys, `~/.aws/credentials`, or OAuth tokens to pull billing data.
   - **NEVER** print, log, or persist API keys, bearer tokens, cookies, full account secrets, or raw credentials into `cloud_baselines.json`, `MEMORY.md`, or chat replies. Record only safe public labels (e.g., masked AWS account `****1234`, GCP project ID, service names, aggregate counts, and monthly USD totals).

---

## 1.6. Phase 00-Bench — Existing Benchmark Detection & Custom Hash-Locked Benchmark Harness (Headless)

Immediately after Phase 00-Pre goals & cloud baselines are confirmed, establish a reliable, tamper-proof benchmark foundation before Phase 00C / Stage 2 / Stage 3:

1. **Read-Only Existing Benchmark Inspection:**
   - Scan the repository read-only for existing benchmark harnesses: `package.json` `bench`/`benchmark` scripts, `benchmarks/` or `benches/` directories, `Cargo.toml` `[[bench]]`, `pytest-benchmark` / `asv`, Go `*_test.go` `func Benchmark*`, `BenchmarkDotNet`, Swift/Xcode `XCTMetric`, or existing perf runners.
2. **Headless User Choice (`ask_question` or Concise Chat Choice):**
   - Present what was detected (including explicitly stating when `0` benchmarks were found) and offer 3 choices:
     1. **Build a custom benchmark harness** *(Recommended when 0 existing benchmarks found)* — auto-designed for the user's goals & stack, or targeting a specific workflow, dataset, and metric/unit the user names; ask whether to store it permanently under `benchmarks/` (`repo-benchmarks`) or temporarily inside `$CAMPAIGN_DIR` (`campaign-only`).
     2. **Use existing benchmark(s)** *(Recommended when existing benchmarks are detected)* — run the chosen existing benchmark command(s).
     3. **Both** — combine existing benchmark(s) with a newly authored custom benchmark harness.
   - Persist the choice via `dd_campaign.py record-benchmark-plan`:
     ```bash
     OPT_CLI="$HOME/.gemini/config/skills/optimizer/scripts/dd_campaign.py"
     python3 "$OPT_CLI" record-benchmark-plan \
       --campaign-dir "$CAMPAIGN_DIR" \
       --mode <existing|build-custom|both> \
       --detected-benchmarks @detected_benchmarks.json \
       [--selected-existing "<csv>"] \
       [--custom-name "<name>" --custom-workflow "<workflow>" --custom-metric "<metric>" --custom-unit "<unit>" --custom-direction <minimize|maximize> --custom-workload "<workload>"] \
       --save-location <repo-benchmarks|campaign-only> \
       --status <designing|locked> [--confirmed]
     ```
3. **Design, Calibrate (`>= 4×`, `CV% <= 15%`), Approve & SHA-256 Hash-Lock (`dd_campaign.py lock-benchmark`):**
   - Author a deterministic, realistic, repeatable benchmark script (+ synthetic or pinned fixture if needed) tailored to the confirmed goals and platform.
   - Calibrate across **`>= 4` untouched baseline runs** and verify **`CV% <= 15%`** (if variance exceeds `15%`, increase warmups/iterations or isolate system noise before presenting).
   - Show the exact command, file list, workload/fixture, metric & unit, direction, storage location, and all `>= 4` calibration values + mean/median/`CV%` in chat, and wait for the user's approval.
   - Lock the approved benchmark read-only BEFORE Phase 00C / Stage 2 / Stage 3:
     ```bash
     python3 "$OPT_CLI" lock-benchmark \
       --campaign-dir "$CAMPAIGN_DIR" --repo-root "<REPO>" \
       --command "<exact repeatable command>" \
       --files "<csv of repo-relative script & fixture paths>" \
       --calibration-runs "[r1,r2,r3,r4]" --max-cv-pct 15.0 \
       --name "<name>" --metric "<metric>" --unit "<unit>" \
       --direction <minimize|maximize> --workload "<workload>" \
       --save-location <repo-benchmarks|campaign-only>
     ```
4. **Mechanical Anti-Gaming Enforcement:**
   - `lock-benchmark` rejects `< 4` finite calibration runs, rejects `CV% > --max-cv-pct` (default `15.0%`), rejects path traversal or symlinks escaping `--repo-root`, and writes `custom_benchmark.json` (`status: "locked"`) with SHA-256 digests of every listed script & fixture file.
   - `dd_campaign.py init` mechanically rejects (`exit 2`, `ANTI_GAMING_ALLOWLIST_OVERLAP`) any `--allowlist` overlapping locked benchmark files.
   - `dd_campaign.py cleanroom-audit` mechanically rejects (`exit 2`, `CUSTOM_BENCHMARK_TAMPERING` / `CUSTOM_BENCHMARK_HASH_MISMATCH`) any candidate `.patch` or on-disk worktree modification touching locked benchmark files!

---

## 2. Phase 00A — Exhaustive Codebase Study Across 3 Optimization Lenses

Before running any research query or listing a single target, study the **entire scoped repository** (every subsystem, entry point, hot loop, dependency manifest, build/compiler configuration, profiler/benchmark fixture, and external SDK/API client) across **three lenses**:

| Category (`category`) | What to Scan For | Concrete Examples |
|---|---|---|
| **`codebase`** *(Always included)* | Compute hot paths, startup/load time, latency, throughput, memory allocations, DB queries/indexes, bundle/binary size, lock contention, render loops | API/SQL query p95; Web LCP/INP & bundle KB; cold start ms; parser/job throughput; UI frame pacing or video FPS |
| **`internal-resource`** | Expensive local compute & hardware resources: RAM/heap/VRAM spikes, CPU/GPU/battery/thermal burn, disk I/O thrashing, redundant background threads/caches | Peak heap/RAM MB; CPU/wattage under load; DB connection saturation; disk read amplification; worker pool idle memory |
| **`external-provider`** | Paid external services & metered usage: LLM/AI API token spend, redundant external API calls, uncached cloud DB/storage/egress queries, polling loops, excessive retries, cloud GPU/compute hours | Paid LLM/transcription API \$ per 100 jobs; redundant cloud DB reads/sec; S3/GCS egress MB per session; paid third-party webhook/geocoding calls |

*(In `entire-app` scope, `record-research` requires ALL 3 lenses to be explicitly audited and listed in `lenses_covered` — if a lens has no opportunities, e.g., an offline app with zero paid APIs, record that confirmation explicitly in `lens_notes` rather than silently skipping it.)*

---

## 2.5. Phase 00B — Mandatory Very Deep External Research (BEFORE Showing Targets!)

**NEVER rely solely on static memory or quick guesswork.** Once Phase 00A has mapped the real codebase architecture, exact library/compiler/SDK versions, and concrete bottlenecks, conduct **very deep, multi-angle external research** BEFORE running `record-discovery`:

1. **Research Every Major Bottleneck & Stack Dependency Deeply:**
   - Use `search_web` directly — and for large codebases or ≥ 3 distinct bottlenecks, fan out parallel read-only **`research` subagents** (`Model: "inherit"`, never downgraded) to investigate separate subsystems simultaneously!
   - Search across at least **4 authoritative angles**:
     1. **Official Platform / Framework / Runtime Docs & Release Notes:** Latest zero-copy APIs, compiler/JIT/AOT flags (e.g., Metal 3 `MTLHeap`, `.NET` Dynamic PGO / NativeAOT, Swift `Span`/ownership, React Compiler / streaming SSR, Cloudflare Workers/R2/D1 caching).
     2. **SOTA Lossless Algorithms, Data Structures & Papers:** Recent academic papers (arXiv/SIGGRAPH/OSDI/VLDB/PLDI), engineering deep dives, SIMD/vectorization, lock-free structures, cache-conscious layouts (SoA, arena/slab pools, incremental indexing).
     3. **Hardware / Browser / Engine Roofline Ceilings & Empirical Benchmarks:** What theoretical throughput or latency floor the target hardware/runtime can actually achieve, and which widely-cited tricks actually fail or regress in practice.
     4. **External Provider Efficiency & Pricing Docs (if applicable):** Context/prompt caching, batch APIs, deduplication, streaming, local pre-filtering (VAD/hashing), query batching, and egress-free storage tiers that keep output quality 100% identical.
2. **Document Rejected / Lossy Ideas Explicitly:**
   - Record promising-sounding ideas you researched and intentionally **rejected** (e.g., lossy downscaling, unsafe shortcuts, already-saturated I/O bottlenecks, or deprecated APIs) in `--rejected-ideas` so the user gets full transparency and workers don't waste search budget re-discovering dead ends.
3. **Pass the Machine Gate (`dd_campaign.py record-research`):**
   ```bash
   OPT_CLI="$HOME/.gemini/config/skills/optimizer/scripts/dd_campaign.py"
   python3 "$OPT_CLI" record-research \
     --campaign-dir "$CAMPAIGN_DIR" \
     --platform <backend|web|macos|windows|ios|linux|core> \
     --scope <entire-app|task-area> \
     --codebase-survey @/path/to/survey.json \
     --research-findings @/path/to/findings.json \
     --rejected-ideas @/path/to/rejected.json
   ```
   *(The CLI mechanically enforces: `files_scanned_count >= 1`, mapped subsystems, audited dependencies, all 3 lenses covered for `entire-app`, substantive `survey_summary`, `>= 2` deep research findings, `>= 3` distinct `queries_run`, `>= 2` cited authoritative `sources` with valid URLs, concrete `key_techniques`, `expected_impact`, `lossless_guarantees`, and `pitfalls_and_tradeoffs`. Supports inline JSON or `@path/to/file.json`.)*

### Hard Benchmarkability & Research-Provenance Filter (Phase 00C)
- **NEVER list anything that cannot be objectively benchmarked** with a repeatable, automated scalar (or multi-objective geometric mean) command.
- **NEVER silently drop a worthwhile high-impact target just because the repository lacks a pre-existing benchmark suite!** Whenever a compelling bottleneck has no existing benchmark, offer in **Phase 00-Bench** to build, calibrate (`>= 4×`, `CV% <= 15%`), and SHA-256 hash-lock a custom benchmark harness (`dd_campaign.py record-benchmark-plan` + `dd_campaign.py lock-benchmark`) so it is measured repeatably and protected from tampering.
- **NEVER list an item without linking it to Phase 00B research:** Every item passed to `record-discovery` MUST include `researched_mechanisms` (≥ 1 concrete lossless technique discovered in Phase 00B) and `research_refs` (≥ 1 valid finding ID from `research_dossier.json`).
- Skip vague hygiene items ("cleaner code", "better readability", "general refactoring") unless they directly move a measurable benchmark.
- Every listed item MUST include a **brief, plain-English explanation of what will be benchmarked** (exact metric, unit, direction, workload/fixture, and how it is measured):
  - *Examples across app types:*
    1. **Web / SaaS — Largest Contentful Paint & Bundle Size** (`codebase`) — *Benchmarked on:* median LCP (`ms`) and gzipped main-bundle `KB` on built production preview under identical visual/DOM parity.
    2. **Backend / API — Order Search p95 Latency** (`codebase`) — *Benchmarked on:* p95 SQL + JSON response latency (`ms`) on a realistic 500k-row fixture asserting byte-identical query results.
    3. **Desktop / Native — Cold Launch & Document Open Latency** (`internal-resource`) — *Benchmarked on:* elapsed milliseconds from process launch / document open to interactive window ready, with identical UI & file fidelity.

---

## 3. Tiered Scope-vs-Cost Options (Option A / B / C / Optimize Everything)

Always present **both**:
1. **Individual benchmarkable items** (so the user can cherry-pick specific items OR choose **"Optimize Everything"**), AND
2. **Tiered Depth / Architecture Options** showing incremental scope against estimated **wall-clock hours** and **% of weekly quota for Gemini Ultra 5× and Ultra 20×**:

*Illustrative Example (Backend / Data App):*

| Option | Scope | Est. Hours | Ultra 5× Weekly % | Ultra 20× Weekly % |
|---|---|---|---|---|
| **Option A** *(Recommended baseline)* | Query plans, indexing, connection pooling & benchmarking candidate DB engines (`codebase` + `internal-resource`) | ~1.5 h | ~12% *(10–14%)* | ~3.0% *(2.5–3.5%)* |
| **Option B** | **Everything in Option A** + rewriting the hot query/ingest engine in Rust with FFI benchmarks | ~4.0 h | ~32% *(27–37%)* | ~8.0% *(6.7–9.3%)* |
| **Option C — Optimize Everything** | Option B + paid external API call caching & token-spend reduction (`external-provider`) | ~5.5 h | ~44% *(37–51%)* | ~11.0% *(9.2–12.8%)* |

Validate and compute exact estimates automatically using `dd_campaign.py record-discovery` (after `record-research` has passed!):
```bash
OPT_CLI="$HOME/.gemini/config/skills/optimizer/scripts/dd_campaign.py"
python3 "$OPT_CLI" record-discovery \
  --campaign-dir "$CAMPAIGN_DIR" \
  --fleet-size 4 \
  --items @/path/to/items.json \
  --options @/path/to/options.json
```
*(The CLI blocks with exit code 2 if `research_dossier.json` is missing, or if any item is missing `benchmark_metric`, `benchmark_unit`, `benchmark_summary`, `researched_mechanisms`, valid `research_refs`, or is marked `benchmarkable: false`.)*

---

## 4. Gemini 4 Neon Quota Calibration (Ultra 5× & Ultra 20×) & User Caps

Use `dd_campaign.py estimate-budget` to compute transparent, calibrated estimates before asking the user for approval:

```bash
OPT_CLI="$HOME/.gemini/config/skills/optimizer/scripts/dd_campaign.py"
python3 "$OPT_CLI" estimate-budget \
  --hours 4.0 --fleet-size 4 --num-targets 1
```

### Reference Table (4-Agent Gemini 4 Neon Fleet, ~85% Prompt Cache Hit Rate, 1.15× Orchestrator/Evaluator Overhead)

| Wall-Clock Budget | Est. API-Equiv (Gemini 4 Neon) | Est. Ultra 5× Weekly Limit | Est. Ultra 20× Weekly Limit | Typical Campaign Scope |
|---|---|---|---|---|
| **1.0 hour** | ~\$28 | ~8% *(6.7–9.4%)* | ~2.0% *(1.7–2.3%)* | Single focused bottleneck / quick L1–L2 pass |
| **2.0 hours** | ~\$56 | ~16% *(13–19%)* | ~4.0% *(3.4–4.7%)* | Standard single-feature DuoDiscover run |
| **4.0 hours** | ~\$113 | ~32% *(27–38%)* | ~8.0% *(6.7–9.4%)* | Multi-target optimization or targeted native rewrite |
| **8.0 hours** | ~\$225 | ~64% *(54–75%)* | ~16.1% *(13.4–18.8%)* | Full deep DuoDiscover campaign across codebase |

*Calibration transparency:* Derived from Gemini 4 Neon published API rates (\$3.00 / \$0.15 / \$15.00 per 1M uncached input / cached input / output tokens) and DuoDiscover Appendix F.3 multi-agent turn volume. Because Google AI Ultra weekly pools are dynamic, **always remind the user to verify current headroom with `/usage`** and **explicitly ask if they want to set a hard cap** (`--max-hours`, `--max-true-evals`, `--max-ultra-5x-pct`, or `--max-ultra-20x-pct`). Once set in `contract.json`, `dd_campaign.py bandit-allocate` automatically halts search and triggers Phase 4 Victory Audit as soon as the cap is reached.

---

## 5. Strict Zero-Output-Quality-Degradation Policy (Lossless by Default)

- **Default Rule = ALWAYS NO** to any optimization that degrades output quality — visual fidelity, rendered frames, color/HDR accuracy, audio quality, model/LLM output quality, compression quality, or numerical precision.
- For example, whether optimizing a web app, backend service, or desktop app:
  - **ALLOWED:** Better algorithms, query indexing/batching, caching with exact invalidation, zero-copy memory/texture reuse, reduced lock contention, SIMD/compiler tuning, and code-splitting that produce **identical visual, functional, and data output**.
  - **STRICTLY FORBIDDEN (unless explicitly approved by the user):** Lossy image/media downscaling, dropping frames, skipping validation/a11y/error guards, loosening numerical tolerances, or returning approximate results.
- During the Phase 00 selection prompt, **flag any discovered item where `may_affect_output_quality=true`** and state:
  > *"By default, all optimizations will be strictly lossless (zero degradation to visual, audio, numerical, or exported output quality). Would you like to keep lossless quality strictly enforced (Recommended), or are you open to any controlled quality trade-offs on specific items?"*
- Only pass `--allow-quality-degradation` to `dd_campaign.py init` if the user explicitly opts in; otherwise `allow_quality_degradation=false` is frozen in `contract.json` and machine-enforced by `record-eval`, `fidelity-test`, `cleanroom-audit`, `select-best`, and `victory-check`.

---

## 6. Headless Chat Presentation & Persistent Campaign State

Instead of requiring a local web server or external GUI, `/optimizer` presents crisp, structured Markdown tables directly in chat while persisting every stage as inspectable JSON/Markdown files inside `$CAMPAIGN_DIR`:

- **Phase 00-Pre (`optimization_criteria.json` & `cloud_baselines.json`):** User confirms 1–3 optimization criteria (`performance`, `efficiency`, `cost`), `tradeoffPriority`, and (when `cost` is checked) live read-only cloud baselines vs. published-pricing estimates.
- **Phase 00-Bench (`custom_benchmark.json`):** Scans read-only for existing benchmark suites; lets the user pick existing benchmarks, build a deterministic custom benchmark harness (`repo-benchmarks` vs. `campaign-only`), or both (`record-benchmark-plan`); calibrates custom harnesses across `>= 4` untouched runs (`CV% <= 15%`), confirms with the user in chat, and SHA-256 hash-locks them read-only (`lock-benchmark`) with mechanical anti-tampering checks in `init` and `cleanroom-audit`.
- **Stage 1 (`research_dossier.json`, `discovery_catalog.json`, `benchmark_scope.json`):** Present a concise **Codebase Survey & Research Dossier** (files scanned, subsystems mapped, cited SOTA techniques + URLs, rejected ideas) directly above the **Benchmarkable Target Menu** (with `criteria_impacts` and side-by-side **Trade-Off Options** on conflicting targets). Zero budget sliders yet — wait for the user to select targets & trade-off choices to benchmark.
- **Stage 2 (`baseline_manifest.json`, `baseline_progress.json`, `goals.json`):** Run `≥ 4×` untouched clean-room baselines, then render the **Measured Baselines & Expected Lossless ROI Table** (explicitly marking low-ROI targets `Skip`), calibrated **Modest vs. Ambitious** comparison, optional **Pilot 1 Top Target First** choice, and (for compiled native executables only, OFF by default) a plain-English 3-point **Assembly-Level Optimization Explainer**.
- **Stage 3 (`user_selection.json`, `contract.json`, `ledger.jsonl`, `win_docs.json`):** After user confirmation (`dd_campaign.py select-goal`), freeze `contract.json`, run the DuoDiscover RL fleet + Clean-Room Evaluator + Regression-Repair loop, append mid-run user steering notes cleanly to `MEMORY.md`, and report progress + `dd_campaign.py status` / `document-win` summaries at natural milestones.
- **Stage 4 (`victory-check`, `LESSONS.md`, allowlisted `.patch`):** Independent Victory Auditor confirms all 5 stages from scratch before handing off clean diffs and Lock & Learn guardrails.
