---
name: optimizer
description: >-
  Standalone headless DuoDiscover RL optimization skill for Google Antigravity
  across macOS, Windows, Linux, iOS, Web, and Backend/API/CLI/ML-RL codebases.
  Enforces goals-first trade-off alignment, existing-benchmark detection or
  custom SHA-256 hash-locked benchmark harness creation, mandatory deep codebase
  study and external SOTA research before proposing targets, untouched >=4x
  baselines with Modest vs. Ambitious ROI forecasting, lossless output-quality
  parity, zero regressions, clean-room hash-chained evaluation, and opt-in Lean
  4 Arm64 equivalence proofs.
---

# Antigravity Optimizer (`/optimizer`)

Runs RL-grounded, evaluation-bottlenecked optimization (**DuoDiscover**, `arXiv:2610.17184` + `/autoresearch` L1–L4 escalation + non-bypassable 5-stage lossless zero-regression parity + opt-in Lean 4 Arm64 kernel-checked equivalence proofs) directly from the command line and chat — zero external Python dependencies, zero UI server required.

> **Absolute Guarantees:**
> 1. **Strict Model Lock (`Model: "inherit"`):** Never silently downgrade or switch away from the user's active model and effort level. Pass `Model: "inherit"` on every `invoke_subagent` call and omit `model` on every `swarm` call across workers, evaluators, critics, analysts, and auditors.
> 2. **Mandatory Optimization Goals & Cloud Baselines FIRST (Phase 00-Pre):** Before running Phase 00A/00B discovery or designing a single benchmark, confirm the user's optimization criteria (`performance`, `efficiency`, `cost`) and tie-breaker priority (`dd_campaign.py record-criteria`) — and whenever **Lower Costs** is selected, gather read-only baselines from signed-in cloud CLIs or transparently agree to published-pricing estimates. Surface oppositional trade-offs honestly whenever criteria pull in opposite directions (especially Speed vs. Lower Cloud Bills).
> 3. **Existing Benchmark Detection & Custom Hash-Locked Benchmark Harness (Phase 00-Bench):** Right after Phase 00-Pre, inspect the repo read-only for existing benchmarks and ask the user whether to reuse them, build a deterministic custom benchmark harness, or combine both (`dd_campaign.py record-benchmark-plan`). When building a custom harness, calibrate across `>= 4` untouched runs (`CV% <= 15%`), get explicit user approval in chat, and SHA-256 hash-lock it read-only via `dd_campaign.py lock-benchmark` BEFORE Phase 00C/Stage 2/Stage 3 — mechanically blocking worker tampering in `init` (`ANTI_GAMING_ALLOWLIST_OVERLAP`) and `cleanroom-audit` (`CUSTOM_BENCHMARK_TAMPERING` / `CUSTOM_BENCHMARK_HASH_MISMATCH`).
> 4. **Mandatory Deep Codebase Study + Very Deep External Research Before Targets (Phase 00A → 00B):** Study the entire scoped codebase (Phase 00A), run deep external SOTA research (Phase 00B: `search_web`, official platform/framework/compiler docs, papers, engineering benchmarks, release notes, and provider caching/pricing docs), and persist the dossier via `dd_campaign.py record-research`. **`dd_campaign.py record-discovery` mechanically blocks until `research_dossier.json` passes validation and every proposed target cites concrete researched mechanisms & authoritative URLs.**
> 5. **Lossless Output-Quality Parity by Default ($I_{\text{qual}}$):** Never degrade visual, audio, numerical, compression, or model/eval output quality without explicit user opt-in (`--allow-quality-degradation`).
> 6. **Zero Regressions ($I_{\text{func}} \land I_{\text{UI}}$):** Any candidate breaking unit tests ($C_{\text{unit}}$), surrounding features ($I_{\text{func}}$), UI parity ($I_{\text{UI}}$), lossless output quality ($I_{\text{qual}}$), or clean-room anti-gaming checks ($A_{\text{cleanroom}}$) is strictly disqualified ($\bot$).
> 7. **Zero Autonomous `git commit`:** Keep git history untouched and signing-safe during optimization. Use isolated git worktrees + `dd_campaign.py snapshot` (SHA-256 content hashes + allowlisted `.patch` files) for all intermediate candidates, handing off clean audited diffs for human-approved signed commits.
> 8. **Default Parallel Multi-Agent Execution (`/swarm` + `/teamwork`):** Unless the user explicitly requests single-agent execution:
>    - **Phase 00A/00B (Codebase Study + Deep Research) & Stage 2 (Untouched Baselines):** Run parallel read-only lens auditors/researchers (`codebase`, `internal-resource`, `external-provider`) via `/swarm` (`workspace: "inherit"`, omitting `model`) or parallel `research` subagents (`Model: "inherit"`).
>    - **Stage 3–4 (DuoDiscover RL Fleet Search & Victory Audit):** Dispatch the full frozen campaign brief (`[skip-interview]` + contract + campaign dir) via `invoke_subagent(TypeName="teamwork", Model="inherit")` by default, falling back cleanly to a native `/swarm` worker fleet (`workspace: "share"` per target + isolated Clean-Room Evaluator, omitting `model`) or self-hosted `define_subagent`/`invoke_subagent` fleet (`Model: "inherit"`).

---

## Platform Playbooks (Load Matching Target Platform)

Detect the target project's platform and read its matching playbook before Phase 00A:
- **macOS Desktop:** [references/platform-macos.md](./references/platform-macos.md) *(includes opt-in Lean 4 Arm64 assembly tier)*
- **Windows Desktop:** [references/platform-windows.md](./references/platform-windows.md) *(includes opt-in Lean 4 ARM64 / Alive2 x86-64 tier)*
- **iOS / iPadOS:** [references/platform-ios.md](./references/platform-ios.md)
- **Web App / SPA / PWA / Workers:** [references/platform-web.md](./references/platform-web.md)
- **Backend / API / CLI / Libraries / Linux:** [references/platform-backend.md](./references/platform-backend.md)
- **ML / RL Training & Stochastic Workloads:** [references/rl-workloads-playbook.md](./references/rl-workloads-playbook.md)
- **Opt-In Formal Assembly Equivalence Proofs (Arm64):** [references/lean-arm64-equivalence.md](./references/lean-arm64-equivalence.md) & [references/macos-desktop-integration.md](./references/macos-desktop-integration.md)

---

## Scope Modes (`entire-app` vs `task-area`)

Confirm scope alongside Phase 00-Pre goals:
- **`entire-app` (Default):** Audit the full application across all 3 optimization lenses: `codebase`, `internal-resource`, and `external-provider`.
- **`task-area` (Focused Module / Feature):** Restrict Phase 00A profiling and `dd_campaign.py init --allowlist` strictly to the user's named files/subsystems, while STILL verifying surrounding features ($I_{\text{func}}$) and UI parity ($I_{\text{UI}}$) across the app to prevent regressions.

---

## Headless CLI Setup

Locate `dd_campaign.py` (global install default or project-local install):
```bash
if [ -f ".agents/skills/optimizer/scripts/dd_campaign.py" ]; then
  OPT_DIR=".agents/skills/optimizer/scripts"
else
  OPT_DIR="$HOME/.gemini/config/skills/optimizer/scripts"
fi
OPT_CLI="$OPT_DIR/dd_campaign.py"
ASM_CLI="$OPT_DIR/lean_asm_gate.py"
python3 "$OPT_CLI" --help
```

> **Git-Clean Campaign Directory:** Place `$CAMPAIGN_DIR` in a scratch path outside the repo (or inside `<repo>/.optimizer` / `<repo>/.duodiscover`, which `dd_campaign.py` automatically registers in `.git/info/exclude` without touching `.gitignore` or dirtying `git status`).

---

## Step-by-Step Headless Workflow

### 0. Phase 00-Pre · Confirm Optimization Goals, Trade-Offs & Cloud Baselines (BEFORE Discovery)

1. **Ask the user via `ask_question` (or concise chat prompt)** to choose 1–3 optimization criteria and a tie-breaker priority when criteria oppose each other:
   - **Improve Performance** (`performance`) — faster latency (`p50`/`p95`/`p99`), cold start, throughput, or frame pacing/FPS.
   - **Improve Efficiency** (`efficiency`) — lower CPU, RAM/VRAM, GPU, battery, disk I/O, or bundle/binary footprint.
   - **Lower Costs** (`cost`) — lower cloud infrastructure and metered API bills while preserving identical or better service & output quality.
   - **Trade-Off Priority (`--tradeoff-priority`):**
     - `pareto-choose` *(Recommended)* — surface explicit side-by-side options (`Option A · Lower Cloud Bill` vs. `Option B · Faster Speed`) on conflicting targets so the user decides per target.
     - `performance` | `efficiency` | `cost` — favor that criterion on ties while still disclosing trade-offs honestly.
   - Also confirm scope (`entire-app` vs. `task-area`) and target platform if ambiguous.
2. **Persist confirmed criteria immediately:**
   ```bash
   python3 "$OPT_CLI" record-criteria \
     --campaign-dir "$CAMPAIGN_DIR" \
     --goals "performance,cost" \
     --tradeoff-priority pareto-choose \
     --notes "<user constraints or SLOs>"
   ```
3. **Mandatory Cloud Baseline Step (whenever `cost` / Lower Costs is selected):**
   - Check Antigravity's connected plugin accounts (`list_plugin_accounts`) and detect signed-in cloud CLIs (`gcloud`, `aws`, `wrangler`, `vercel`, `supabase`, `az`) — see read-only baseline commands in [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md) §1.5.
   - **Live Read-Only Mode (`baselineMode: "live-cloud"`):** Query ONLY official read-only billing/usage telemetry from already-authenticated CLIs or connected official plugins. If a detected provider is not signed in, guide the user cleanly through its official login command (`gcloud auth login`, `aws sso login`, `wrangler login`, `vercel login`, `supabase login`, `az login`) or ask if they prefer modeled estimates.
   - **Estimates-Only Mode (`baselineMode: "estimates-only"`):** Compute cost baselines transparently from codebase call-site/token-volume analysis + published provider pricing + any monthly spend context the user provides, explicitly labeling every dollar figure as a modeled estimate rather than invoice telemetry.
   - **Strict Zero-Secret Rule:** NEVER fabricate cloud bills, NEVER bypass/spoof auth, NEVER read `.env`/credential files/service-account JSONs, and NEVER print or persist secrets, keys, or tokens into `$CAMPAIGN_DIR/cloud_baselines.json`, `MEMORY.md`, or chat. Save only sanitized provider labels, aggregate usage counts, and monthly USD figures to `$CAMPAIGN_DIR/cloud_baselines.json`.

---

### 0b. Phase 00-Bench · Benchmark Detection & Custom Benchmark Harness Offer *(Headless via `ask_question` / Chat)*

Right after Phase 00-Pre goals & cloud baselines are confirmed — and **BEFORE** discarding any target for lacking a benchmark:

1. **Inspect the Repo Read-Only for Existing Benchmarks:**
   - Scan for `package.json` `bench`/`benchmark` scripts, `benchmarks/` or `benches/` directories, `Cargo.toml` `[[bench]]`, `pytest-benchmark` / `asv`, Go `*_test.go` `func Benchmark*`, `BenchmarkDotNet`, Swift/Xcode `XCTMetric`, or existing perf scripts.
2. **Ask the User via `ask_question` (or concise chat choice) How to Benchmark:**
   - **Build a custom benchmark harness** *(Recommended when 0 existing benchmarks are detected)* — auto-designed for the user's confirmed goals & stack, or targeting a specific workflow, dataset, and metric/unit they specify; let them choose whether to save it permanently under `benchmarks/` (`--save-location repo-benchmarks`) or temporarily inside `$CAMPAIGN_DIR` (`--save-location campaign-only`).
   - **Use existing benchmark(s)** *(Recommended when existing benchmarks are detected)* — reuse the selected existing benchmark command(s).
   - **Both** — combine existing benchmark(s) with a newly authored custom benchmark harness.
3. **Persist the Confirmed Benchmark Plan (`record-benchmark-plan`):**
   ```bash
   python3 "$OPT_CLI" record-benchmark-plan \
     --campaign-dir "$CAMPAIGN_DIR" \
     --mode <existing|build-custom|both> \
     --detected-benchmarks @detected_benchmarks.json \
     [--selected-existing "<csv>"] \
     [--custom-name "<name>" --custom-workflow "<workflow>" --custom-metric "<metric>" --custom-unit "<unit>" --custom-direction <minimize|maximize> --custom-workload "<workload>"] \
     --save-location <repo-benchmarks|campaign-only> \
     --status <designing|locked> [--confirmed]
   ```
4. **Design, Calibrate (`>= 4×`, `CV% <= 15%`), Get User Approval & SHA-256 Hash-Lock (when `build-custom` or `both`):**
   - Write a deterministic, realistic, repeatable benchmark script (+ synthetic or pinned fixture if needed) matching the user's goals & platform.
   - Calibrate the harness across **`>= 4` untouched baseline runs** and verify stability (**`CV% <= 15%`**; refine warmups/iterations or isolate noise if variance exceeds `15%`).
   - Present the exact benchmark command, created files, workload/fixture, metric & unit, direction, storage location, and all `>= 4` calibration values + mean/median/`CV%` in chat and **wait for explicit user approval** (or revise if they request adjustments).
   - **SHA-256 Hash-Lock Read-Only BEFORE Phase 00C / Stage 2 / Stage 3:**
     ```bash
     python3 "$OPT_CLI" lock-benchmark \
       --campaign-dir "$CAMPAIGN_DIR" --repo-root "<REPO>" \
       --command "<exact-benchmark-cmd>" \
       --files "<csv-of-repo-relative-script-and-fixture-paths>" \
       --calibration-runs "[r1,r2,r3,r4]" --max-cv-pct 15.0 \
       --name "<name>" --metric "<metric>" --unit "<unit>" \
       --direction <minimize|maximize> --workload "<workload>" \
       --save-location <repo-benchmarks|campaign-only>
     ```
   - **Mechanical Anti-Gaming Protection:** `lock-benchmark` enforces `>= 4` finite untouched calibration runs, checks `CV% <= 15%`, hashes every listed file strictly inside `--repo-root` (rejecting traversal/symlinks), and writes `custom_benchmark.json` (`status: "locked"`). From that point on:
     - `dd_campaign.py init` mechanically rejects (`exit 2`, `ANTI_GAMING_ALLOWLIST_OVERLAP`) any `--allowlist` overlapping locked benchmark files.
     - `dd_campaign.py cleanroom-audit` mechanically rejects (`exit 2`, `CUSTOM_BENCHMARK_TAMPERING` / `CUSTOM_BENCHMARK_HASH_MISMATCH`) any candidate diff or on-disk worktree modification touching locked benchmark files!

---

### 1. Stage 1 (Phase 00A → 00B → 00C) — Codebase Survey, Mandatory Deep External SOTA Research & Evidence-Backed Target Catalog *(NO Budget Committed Yet)*

Read [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md) and inspect exact JSON templates via `python3 "$OPT_CLI" schema record-research` and `python3 "$OPT_CLI" schema record-discovery`.

1. **Phase 00A — Exhaustive Codebase & Architecture Survey:**
   - Map subsystems, hot loops, dependency versions, build/compiler flags, runtime/memory/GPU profiles, and metered external SDK/API call sites across all 3 lenses (`codebase`, `internal-resource`, `external-provider` for `entire-app`; focused module + callers for `task-area`), tailored to the confirmed `optimization_criteria`.
   - Use parallel read-only lens auditors (`/swarm` with `workspace: "inherit"` and omitted `model`, or parallel `research` subagents with `Model: "inherit"`) on multi-module repositories.
2. **Phase 00B — Mandatory Very Deep External SOTA Research:**
   - Research the exact stack, library/runtime/compiler versions, and bottlenecks discovered in Phase 00A using `search_web` (and connected official docs MCP servers if available) across 4 angles:
     1. Official platform, framework, runtime, and compiler optimization docs & latest release features.
     2. Peer-reviewed papers (arXiv, SIGGRAPH, OSDI, VLDB, PLDI) and empirical engineering benchmarks for the exact algorithmic, memory, rendering, or I/O bottlenecks.
     3. Alternative zero-overhead/native/SIMD/GPU/WASM/DB-engine mechanisms and analytical roofline ceilings.
     4. Metered cloud/AI provider optimization docs (prompt/context caching, batch APIs, deduplication, zero-egress tiers) preserving identical output quality.
   - Explicitly document promising-sounding ideas researched and **rejected** (lossy shortcuts, saturated bottlenecks, deprecated APIs).
   - **Pass the Machine Gate (`record-research`):**
     ```bash
     python3 "$OPT_CLI" record-research \
       --campaign-dir "$CAMPAIGN_DIR" \
       --platform <macos|windows|ios|web|backend|linux|core> \
       --scope <entire-app|task-area> \
       --codebase-survey @survey.json \
       --research-findings @findings.json \
       --rejected-ideas @rejected.json
     ```
     *(Mechanically enforces `files_scanned_count >= 1`, mapped subsystems, audited dependencies, all 3 lenses covered for `entire-app`, `>= 2` substantive findings, `>= 3` distinct `queries_run`, `>= 2` cited authoritative URLs, concrete lossless mechanisms, roofline expectations, and pitfalls.)*
3. **Phase 00C — Evidence-Backed Benchmarkable Target Catalog (`record-discovery`):**
   - List ONLY objectively benchmarkable targets — every item MUST cite `research_refs` + `researched_mechanisms` from `research_dossier.json`, annotate `criteria_impacts` (`performance` / `efficiency` / `cost` → `improves` | `neutral` | `tradeoff`), and provide explicit `tradeoff_options` whenever selected criteria conflict.
   - Persist via:
     ```bash
     python3 "$OPT_CLI" record-discovery \
       --campaign-dir "$CAMPAIGN_DIR" \
       --platform <plat> \
       --fleet-size 4 \
       --items @items.json \
       --options @options.json
     ```
     *(On compiled native macOS/Windows/Linux executables only, optionally run a fast `python3 "$ASM_CLI" probe-env` and attach `--assembly-addon` with `enabled_by_default: false`; skip on pure web/JS/TS/Python targets.)*
4. **Present Research Dossier & Target Selection Table in Chat:**
   - Render a clean, scannable Markdown **Research Dossier Summary** (subsystems mapped, key SOTA findings with cited URLs, rejected ideas) followed by a **Benchmarkable Target Menu** table (ID, Lens, Benchmark Metric & Unit, Researched Mechanism, Criteria Impacts, Trade-Off Options, Lossless Flag) and tiered scope presets (Option A / B / C).
   - **STOP and ask the user** which targets (and which trade-off options on conflicting targets) to benchmark — **do NOT commit RL budget or write optimization edits yet!** Save their confirmed selection to `$CAMPAIGN_DIR/benchmark_scope.json` (and update `--per-target-tradeoffs` via `record-criteria` if trade-off picks were made).

---

### 2. Stage 2 (Phase 0 & 0.5) — Untouched `≥ 4×` Baselines & Honest Modest vs. Ambitious ROI Forecast

Read [references/regression-parity-and-repair.md](./references/regression-parity-and-repair.md).

1. **Measure Untouched $x_0$ Baselines ONLY on User-Selected Targets:**
   - Track progress cleanly via `dd_campaign.py baseline-progress --campaign-dir "$CAMPAIGN_DIR" --status running --completed <k> --total <N> --current-project <id> --message "..."`.
   - Run **$\ge 4\times$ untouched baseline repeats** for benchmarks completing in `< 30s` (or $\ge 2\times$ for multi-minute suites) so `df >= 3` avoids `15.95×` chi-squared noise-floor blowup.
   - Capture and verify baseline surrounding functionality ($I_{\text{func}}$), UI/visual/console parity ($I_{\text{UI}}$ when `has_ui=true`), and lossless output-quality hashes/metrics ($I_{\text{qual}}$) on untouched $x_0$, then freeze them via `dd_campaign.py snapshot` + `dd_campaign.py record-baseline`.
2. **Publish Honest Per-Target Gains & Modest vs. Ambitious ROI (`set-goals`):**
   - Run `dd_campaign.py set-goals` with `--project-forecasts` (rating each target `high` / `medium` / `low` / `skip`, explicitly marking already-saturated items `Skip`), plain-English `--modest-rationale` and `--ambitious-rationale`, per-target `criteria_impacts` / `tradeoff_note`, and `--tradeoff-summary` when criteria conflict.
   - Run `dd_campaign.py estimate-budget` to compute transparent wall-clock hours and reference quota ranges (reminding the user to check live headroom with `/usage`).
3. **Present ROI & Budget Confirmation Table in Chat and WAIT for Approval:**
   - Show:
     1. **Measured Baselines & Performance Gains Table** (Target, Untouched Baseline, Modest Target, Ambitious Target, Gain Rating `High Gain` / `Moderate Gain` / `Small Gain` / `Skip`, Trade-Off Note).
     2. **Modest vs. Ambitious Comparison** (plain-English scope tradeoff, estimated wall-clock hours, fleet size, reference weekly quota range).
     3. **Optional Controls:**
        - **Pilot 1 Top Target First:** Offer to run the full clean-room Stage 3–4 loop on the single highest-ROI target first and report real measured speedup & spend before scaling out to the remaining targets.
        - **Hard Caps:** Ask if the user wants `--max-hours`, `--max-true-evals`, `--max-ultra-5x-pct`, or `--max-ultra-20x-pct`.
        - **Lossless Policy:** Confirm strictly lossless quality (`allow_quality_degradation=false`, default) unless the user explicitly opts into controlled trade-offs.
        - **Opt-In Native Assembly Tier (Compiled Native Binaries Only, OFF by default):** Explain clearly what Lean 4 Arm64 / Alive2 verification adds, its extra hours/token cost, and keep it OFF unless explicitly enabled.
   - Lock the user's approved choice via:
     ```bash
     python3 "$OPT_CLI" select-goal --campaign-dir "$CAMPAIGN_DIR" --choice <modest|ambitious|custom> [--custom-target <val>]
     ```
     and save their confirmed scope/caps/pilot flag to `$CAMPAIGN_DIR/user_selection.json`.

---

### 3. Stage 3 (Phases 1–3) — DuoDiscover RL Fleet Search, 5-Stage Clean-Room Gate & Keep-Gains-Fix-Regressions

Read [references/duodiscover-rl-architecture.md](./references/duodiscover-rl-architecture.md), [references/roles-and-prompts.md](./references/roles-and-prompts.md), and [references/cleanroom-antigaming-spec.md](./references/cleanroom-antigaming-spec.md).

1. **Initialize Frozen Contract & Living Memory:**
   ```bash
   python3 "$OPT_CLI" init \
     --campaign-dir "$CAMPAIGN_DIR" \
     --project-name "<NAME>" --platform <plat> --repo-root "<REPO>" \
     --metric-name "<METRIC>" --direction <maximize|minimize> --scale-mode <ratio|additive> \
     --true-eval-cmd "<CMD>" --correctness-cmd "<CMD>" \
     --surrounding-check-cmd "<CMD>" --quality-check-cmd "<CMD>" \
     [--has-ui --ui-check-cmd "<CMD>"] \
     --allowlist <PATH_OR_GLOB...> \
     --budget-hours <H> --fleet-size <N> \
     [--max-hours <H>] [--max-true-evals <M>]
   ```
   Confirm `baseline_manifest.json` is recorded (`record-baseline`) and untouched baseline true evals are logged (`record-eval --target-id baseline`).
2. **Enforce Strict Role Separation & Clean-Room Trust Boundary:**
   - **Workers (`workspace: "share"` / isolated git worktrees):** Profile bottom-up, pick disjoint high-headroom targets $T$ ($w_T$, Amdahl ceiling $1/(1-w_T)$), co-discover 20×–50× faster local yardsticks $g_T$ (`reduced-inputs`, `profiling-harness`, `filtered-tests`, `static-cost-model`) with local regression/quality smoke guards, register via `dd_campaign.py register-yardstick`, log fast inner-loop scores via `dd_campaign.py record-yardstick-eval`, and submit promising milestones via `dd_campaign.py snapshot` (NEVER `git commit`, NEVER write `ledger.jsonl`).
   - **Clean-Room Evaluator (SOLE WRITER to `ledger.jsonl`):** Applies ONLY allowlisted `.patch` onto a pristine baseline worktree; executes all 5 sequential gates (**Stage A** `cleanroom-audit`, **Stage B** unit tests + canonical benchmark, **Stage C** surrounding functionality $I_{\text{func}}$, **Stage D** UI visual/interactive/console parity $I_{\text{UI}}$ when `has_ui=true`, **Stage E** lossless output quality $I_{\text{qual}}$); logs via `dd_campaign.py record-eval`, which automatically runs **Appendix A.1 Eq. 1** (`fidelity-test`: pooled log-residual noise floor $\hat{\sigma}$ at 95% $\chi^2$ UCB, 1% separation floor, noise-filtered Kendall's $\tau \ge 0.5$, one-sided permutation test at $\alpha = 0.05$, and regression/quality false-pass invalidation).
   - **Orchestrator (NEVER edits source files):** Runs `dd_campaign.py bandit-allocate` after every true eval to act on:
     - Bandit arm priorities & worker deduplication (`EXPLORE` overlap ≤ 15–18%)
     - **L1 → L2 → L3 → L4 Strategy Escalation** (with automatic early escalation + read-only **Analyst** summons on 5-eval plateau)
     - **Keep-Gains-Fix-Regressions Repair Loop:** When a high-gain lossless candidate passes Stage A/B/E but fails Stage C ($I_{\text{func}}$) or Stage D ($I_{\text{UI}}$), dispatches a bounded **Regression-Repair Worker** (max 3 attempts) to preserve the speedup while restoring 100% parity — or permanently quarantines it.
     - **Combiner Workers:** Merges confirmed wins from ≥ 2 disjoint targets and re-verifies all 5 clean-room stages.
     - **Hard Cap & Goal Stop Checks:** Halts search cleanly as soon as `cap_status.cap_reached=true` or `goal_status.goal_achieved=true`.
   - **Document Confirmed Wins:** Record each verified win via `dd_campaign.py document-win` and keep `$CAMPAIGN_DIR/MEMORY.md` (≤ 400 lines) and `$CAMPAIGN_DIR/LESSONS.md` (≥ 2 confirming lossless keeps) current across compactions.
   - **Opt-In Native Assembly Tier (ONLY if user explicitly enabled `--enable-assembly-addon`):** Follow [references/lean-arm64-equivalence.md](./references/lean-arm64-equivalence.md) and [references/macos-desktop-integration.md](./references/macos-desktop-integration.md) using `python3 "$ASM_CLI"` (`extract-obj`, `check-eligibility`, `check-security`, `verify-proof --run-kernel`, `ab-benchmark --runs 11`, `record-proof`).

---

### 4. Stage 4 (Phase 4) — Student-$t$ LCB Selection, Independent Victory Auditor & Lock & Learn Closure

1. **Risk-Averse Selection (`select-best`):**
   - Re-evaluate the top zero-regression candidate(s) $\ge 2\text{–}3\times$ in the Clean-Room Evaluator and run `python3 "$OPT_CLI" select-best --campaign-dir "$CAMPAIGN_DIR"` to choose $\arg\max_x \text{LCB}_{0.95}(x)$ and report the **median** re-evaluated score (eliminating winner's curse).
2. **Independent Victory Auditor Gate (`victory-check` + `cleanroom-audit`):**
   - Spawn a fresh-context **Victory Auditor** (`Model: "inherit"`, zero shared worker history) to re-run from scratch on the staged workspace:
     - `python3 "$OPT_CLI" cleanroom-audit --campaign-dir "$CAMPAIGN_DIR" --worktree <STAGED_WS>`
     - Full unit/integration test suite ($C_{\text{unit}}$), repeated canonical benchmarks ($\ge 2\times$), all surrounding functionality checks ($I_{\text{func}}$), all UI parity checks ($I_{\text{UI}}$), and all lossless output-quality checks ($I_{\text{qual}}$).
     - `python3 "$OPT_CLI" victory-check --campaign-dir "$CAMPAIGN_DIR" --worktree <STAGED_WS> --min-reevals 2`
   - **Publish ONLY on `CONFIRM`.** On `REJECT`, never apply the rejected diff — either repair within remaining budget or roll back cleanly to the highest-LCB earlier passing snapshot (or untouched baseline $x_0$).
3. **Headless "Lock & Learn" Closure:**
   - Ensure unit/regression tests lock in every verified optimization and any repaired regression so future edits cannot silently undo the speedup or reintroduce drift.
   - Promote durable insights and proven dead-ends from `$CAMPAIGN_DIR/LESSONS.md` into project `AGENTS.md` (or recommend `/learn` to the user) so future agent sessions inherit the optimization guardrails.
   - Present a concise final report in chat: baseline vs. final median & 95% LCB speedup/efficiency/cost gain, `win_docs.json` summary, verification evidence, allowlisted `files_changed` / `.patch` path, and remind the user to review and create a signed commit when ready.

---

## Optional Proactive Recipe · Weekly Cloud Cost Drift Watch (`/schedule`)

Pair `/optimizer` with Antigravity's native **`/schedule`** command (e.g., weekly on Monday morning — strictly read-only, zero code edits or cloud mutations) to detect cloud cost creep early:
1. Run the read-only baseline inspection commands from [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md) §1.5 against the project's signed-in providers (`gcloud`, `aws`, `wrangler`, `vercel`, `supabase`, `az`).
2. Diff active billable services, warm instance counts, request/read volumes, and 30-day spend against the saved `$CAMPAIGN_DIR/cloud_baselines.json`.
3. Report a concise drift alert in chat whenever spend or cost drivers grow meaningfully, recommending a focused `/optimizer` (**Lower Costs**) run.

---

## References (Load On Demand)

- [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md) — Phase 00-Pre goals/cloud baselines, Phase 00-Bench existing/custom hash-locked benchmarks, Phase 00A/00B research gate, benchmarkability filter, & quota calibration
- [references/regression-parity-and-repair.md](./references/regression-parity-and-repair.md) — Phase 0 baseline manifest, 5-stage clean-room gate, & Keep-Gains-Fix-Regressions repair loop
- [references/duodiscover-rl-architecture.md](./references/duodiscover-rl-architecture.md) — Constrained RL reward, co-discovered yardsticks, Appendix A.1 Eq. 1 fidelity math, bandit ablations, & L1–L4 escalation
- [references/roles-and-prompts.md](./references/roles-and-prompts.md) — `/teamwork` campaign brief template & self-hosted `/swarm` / subagent role contracts
- [references/cleanroom-antigaming-spec.md](./references/cleanroom-antigaming-spec.md) — Clean-Room Trust Boundary, Integrity Modes, anti-gaming checklist, & rollback protocol
- [references/platform-macos.md](./references/platform-macos.md) — macOS desktop optimization playbook
- [references/platform-windows.md](./references/platform-windows.md) — Windows desktop optimization playbook
- [references/platform-ios.md](./references/platform-ios.md) — iOS & iPadOS optimization playbook
- [references/platform-web.md](./references/platform-web.md) — Web app, SPA, PWA & Workers optimization playbook
- [references/platform-backend.md](./references/platform-backend.md) — Backend, API, CLI, Library & Linux optimization playbook
- [references/rl-workloads-playbook.md](./references/rl-workloads-playbook.md) — ML / RL training & stochastic multi-objective playbook
- [references/lean-arm64-equivalence.md](./references/lean-arm64-equivalence.md) — Opt-in Lean 4 kernel-checked Arm64 observational equivalence proofs
- [references/macos-desktop-integration.md](./references/macos-desktop-integration.md) — Native build-time `.s` substitution, paired 11-run A/B timing, & x86-64 Alive2 fallbacks
