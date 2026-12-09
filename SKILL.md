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

Runs RL-grounded optimization (**DuoDiscover**, `arXiv:2610.17184` + `/autoresearch` L1–L4 escalation + 5-stage lossless zero-regression parity + opt-in Lean 4 Arm64 equivalence proofs) headlessly via CLI and chat — zero external Python dependencies.

> **8 Absolute Guarantees:**
> 1. **Strict Model Lock (`Model: "inherit"`):** Never switch away from the user's model/effort. Pass `Model: "inherit"` on `invoke_subagent` and omit `model` on `swarm`.
> 2. **Goals & Cloud Baselines FIRST (Phase 00-Pre):** Confirm `performance`/`efficiency`/`cost` and tie-breaker (`record-criteria`) before discovery/benchmarking. If `cost` is enabled, collect read-only cloud CLI baselines or modeled estimates and disclose trade-offs honestly.
> 3. **User-Wait Benchmark Architect, Loading-Screen Audit & SHA-256 Hash-Lock (Phase 00-Bench):** Scan read-only for existing runnable suites (filtering out helpers/docs and explaining each in `<= 4` plain-English bullets). Offer mix-and-match benchmarks: the **Recommended Unified User-Wait Benchmark Package** authored by `opt-benchmark-architect` (`Model: "inherit"`, timing every non-trivial user wait including **Loading Screens / Splash Screens > 150 ms** end-to-end), existing benchmarks, live-executed external GitHub benchmark URLs, and plain-English custom descriptions. Calibrate `>= 4×` (`CV% <= 15%`), obtain user approval, and SHA-256 hash-lock via `lock-benchmark` before Phase 00C/Stage 2/Stage 3 — blocking tampering in `init`, `record-eval`, `cleanroom-audit`, and `victory-check`.
> 4. **Mandatory Deep Study + External SOTA Research (Phase 00A → 00B):** Survey scoped code, run multi-source external research (`search_web`, official docs, papers, benchmarks, provider pricing), and pass `record-research`. **`record-discovery` blocks (exit `2`) until `research_dossier.json` validates and targets cite mechanisms & URLs.**
> 5. **Lossless Output-Quality Parity ($I_{\text{qual}}$):** Never degrade visual, audio, numerical, compression, or model quality without explicit `--allow-quality-degradation`.
> 6. **Mechanical Zero-Regression Verification per Iteration ($I_{\text{func}} \land I_{\text{UI}}$):** `init` auto-enables `has_ui = True` on GUI platforms (`web`, `macos`, `windows`, `ios`; opt out only via `--no-ui`), requires non-empty `--surrounding-check-cmd` / `--ui-check-cmd`, and `verify-iteration` mechanically runs Stages A–E (`shell=False`, no shell metacharacters) to issue a SHA-256 receipt enforced by `record-eval` and `victory-check`. Any candidate failing $C_{\text{unit}}$, $I_{\text{func}}$, $I_{\text{UI}}$, $I_{\text{qual}}$, or $A_{\text{cleanroom}}$ is disqualified ($\bot$).
> 7. **Zero Autonomous `git commit`:** Use isolated worktrees + `dd_campaign.py snapshot` (SHA-256 + `.patch`); hand off audited diffs for human-signed commits.
> 8. **Default Parallel Multi-Agent Execution (`/swarm` + `/teamwork`):** Unless single-agent mode is requested:
>    - **Phase 00A/00B & Stage 2:** Parallel read-only lens auditors (`codebase`, `internal-resource`, `external-provider`) via `/swarm` (`workspace: "inherit"`, omit `model`) or `research` subagents (`Model: "inherit"`).
>    - **Stage 3–4:** Dispatch frozen brief (`[skip-interview]` + contract + campaign dir) via `invoke_subagent(TypeName="teamwork", Model="inherit")`, falling back to `/swarm` (`workspace: "share"` + isolated Clean-Room Evaluator, omit `model`) or `define_subagent`/`invoke_subagent` (`Model: "inherit"`).

## Platform Playbooks (Load Matching Target Before Phase 00A)

- **macOS Desktop:** [references/platform-macos.md](./references/platform-macos.md) *(opt-in Lean 4 Arm64 tier)*
- **Windows Desktop:** [references/platform-windows.md](./references/platform-windows.md) *(opt-in Lean 4 ARM64 / Alive2 x86-64 tier)*
- **iOS / iPadOS:** [references/platform-ios.md](./references/platform-ios.md)
- **Web / SPA / PWA / Workers:** [references/platform-web.md](./references/platform-web.md)
- **Backend / API / CLI / Linux:** [references/platform-backend.md](./references/platform-backend.md)
- **ML / RL & Stochastic Workloads:** [references/rl-workloads-playbook.md](./references/rl-workloads-playbook.md)
- **Opt-In Formal Assembly Proofs (Arm64):** [references/lean-arm64-equivalence.md](./references/lean-arm64-equivalence.md) & [references/macos-desktop-integration.md](./references/macos-desktop-integration.md)

## Scope Modes & Headless CLI Setup

- **`entire-app` (Default):** Audit all 3 lenses (`codebase`, `internal-resource`, `external-provider`).
- **`task-area`:** Restrict profiling and `init --allowlist` to named files/modules while STILL checking app-wide $I_{\text{func}}$ and $I_{\text{UI}}$.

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

> **Git-Clean Campaign Directory:** Put `$CAMPAIGN_DIR` outside the repo or in `<repo>/.optimizer` / `<repo>/.duodiscover` (auto-excluded via `.git/info/exclude`, never touching `.gitignore`).

---

## Step-by-Step Headless Workflow

### 0. Phase 00-Pre · Goals, Trade-Offs & Cloud Baselines (BEFORE Discovery)

1. **Ask via `ask_question` (or chat)** to confirm 1–3 criteria, tie-breaker priority, scope (`entire-app` vs. `task-area`), and platform:
   - **`performance`** — latency (`p50`/`p95`/`p99`), cold start, throughput, FPS/frame pacing.
   - **`efficiency`** — CPU, RAM/VRAM, GPU, battery, disk I/O, bundle/binary size.
   - **`cost`** — cloud infra and metered API spend at identical or better quality.
   - **`--tradeoff-priority`:** `pareto-choose` *(Recommended — side-by-side options per conflicting target)* | `performance` | `efficiency` | `cost`.
2. **Persist criteria:**
   ```bash
   python3 "$OPT_CLI" record-criteria --campaign-dir "$CAMPAIGN_DIR" \
     --goals "performance,cost" --tradeoff-priority pareto-choose --notes "<SLOs>"
   ```
3. **Cloud Baselines (mandatory when `cost` is selected):**
   - Check connected accounts (`list_plugin_accounts`) and signed-in CLIs (`gcloud`, `aws`, `wrangler`, `vercel`, `supabase`, `az`); see [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md) §1.5.
   - **`live-cloud`:** Query ONLY read-only billing/usage telemetry from authenticated CLIs/plugins (guide through official login commands if signed out, or offer estimates).
   - **`estimates-only`:** Derive transparent modeled baselines from codebase call-sites + published pricing + user spend context, explicitly labeled as estimates.
   - **Zero-Secret Rule:** NEVER fabricate bills, bypass auth, read `.env`/credentials/service-account JSONs, or persist secrets/tokens in `$CAMPAIGN_DIR/cloud_baselines.json`, `MEMORY.md`, or chat.

---

### 0b. Phase 00-Bench · User-Wait Benchmark Architect, Loading-Screen Audit & Hash-Locked Harness

Right after Phase 00-Pre — BEFORE discarding any target for lacking a benchmark (read [references/benchmark-architect.md](./references/benchmark-architect.md)):

1. **Scan Read-Only for Existing Suites:** Check `package.json` bench scripts, `benchmarks/`/`benches/`, `Cargo.toml` `[[bench]]`, `pytest-benchmark`/`asv`, Go `Benchmark*`, `BenchmarkDotNet`, Swift `XCTMetric`, or perf scripts — automatically filtering out helper/doc/report files and explaining each runnable suite in `<= 4` plain-English bullets.
2. **Offer Mix-and-Match Benchmarks via `ask_question` (or chat):** Let the user combine any subset of:
   - **Recommended Unified User-Wait Benchmark Package** *(default)*: Delegate to `opt-benchmark-architect` (`Model: "inherit"`) to study the app's real purpose, inventory every non-trivial moment that makes the user wait — explicitly including a **Loading-Screen, Splash & Blocking-State Audit** for any loader/spinner/splash visible `> 150 ms` — and build one cohesive, end-to-end black-box, anti-cheat, GitHub-publishable suite (`--preset smoke|standard|full`, `--tracks ...`).
   - **Existing benchmark(s)** found in the repository.
   - **External GitHub benchmark repo URL(s)** (shallow-cloned read-only into scratch and **executed live** against the current build — never reading stale cached `summary.json`).
   - **Custom plain-English workflow description** (e.g., *"Opening a large file takes too long"* or *"Switching tabs stalls"*), mapped directly into an end-to-end track.
   - Ask whether custom harness files should live under `benchmarks/<package-slug>/` (`--save-location repo-benchmarks`) or temporarily inside `$CAMPAIGN_DIR` (`--save-location campaign-only`), and whether to optionally prepare a standalone GitHub release at the end (`--publish-to-github-at-end`).
3. **Persist Plan (`record-benchmark-plan`):**
   ```bash
   python3 "$OPT_CLI" record-benchmark-plan --campaign-dir "$CAMPAIGN_DIR" \
     --mode <existing|build-custom|both> --detected-benchmarks @detected.json \
     [--use-recommended-package] [--include-custom] [--external-repos @repos.json] \
     [--user-wait-moments @waits.json] [--selected-existing "<csv>"] \
     [--custom-name "<name>" --custom-workflow "<flow>" --custom-metric "<metric>" \
     --custom-unit "<unit>" --custom-direction <minimize|maximize> --custom-workload "<workload>"] \
     --save-location <repo-benchmarks|campaign-only> [--publish-to-github-at-end] \
     --status <draft|designing|ready-for-approval> [--confirmed]
   ```
   *(Rejects `--status locked` and refuses to overwrite/unlock a locked benchmark unless `--force-unlock` is passed.)*
4. **Calibrate (`>= 4×`, `CV% <= 15%`), Approve & SHA-256 Hash-Lock (`build-custom` / `both`):**
   - **Never fake black-box shipping-app startup/open timing** with `dlopen` / internal library probes, never stop open-to-play at an in-memory Frame-0 copy, and never allow loading-screen optimization by hiding a spinner while leaving the UI blank/unready.
   - Author the cohesive benchmark (+ deterministic seeded synthetic fixtures), run `>= 4` untouched repeats verifying `CV% <= 15%`, and present the **User-Wait Coverage Matrix**, command, files, workload, metric/unit, `<= 4` plain-English bullets, and calibration stats in chat for explicit user approval.
   - **Lock read-only BEFORE Phase 00C / Stage 2 / Stage 3:**
     ```bash
     python3 "$OPT_CLI" lock-benchmark --campaign-dir "$CAMPAIGN_DIR" --repo-root "<REPO>" \
       --command "<cmd>" --files "<csv-repo-relative-paths>" \
       --calibration-runs "[r1,r2,r3,r4]" --max-cv-pct 15.0 \
       --name "<name>" --metric "<metric>" --unit "<unit>" \
       --direction <minimize|maximize> --workload "<workload>" \
       --save-location <repo-benchmarks|campaign-only>
     ```
   - **Anti-Gaming Enforcement:** Canonicalizes & SHA-256 hashes files strictly inside `--repo-root` (rejecting traversal, escaping symlinks, and oscillating zero-mean runs). `init` and `lock-benchmark` reject allowlist overlap (`ANTI_GAMING_ALLOWLIST_OVERLAP`); `record-eval`, `cleanroom-audit`, and `victory-check` fail closed (exit `2`) on unlock or tampering (`CUSTOM_BENCHMARK_TAMPERING` / `CUSTOM_BENCHMARK_HASH_MISMATCH`).

---

### 1. Stage 1 (Phase 00A → 00B → 00C) — Survey, Deep SOTA Research & Target Catalog *(No Budget Yet)*

Read [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md); inspect schemas via `python3 "$OPT_CLI" schema record-research` and `schema record-discovery`.

1. **Phase 00A (Survey):** Map subsystems, hot paths, dependency versions, build/compiler flags, resource profiles, and metered SDK call sites across all 3 lenses (or focused module + callers for `task-area`) via parallel read-only `/swarm` or `research` subagents (`Model: "inherit"`).
2. **Phase 00B (External SOTA Research):** Use `search_web` (and official docs tools if available) across: (1) official platform/runtime/compiler optimization docs & release notes, (2) peer-reviewed papers & empirical benchmarks, (3) native/SIMD/GPU/WASM/DB mechanisms & roofline ceilings, (4) cloud/AI provider caching, batching, and zero-egress docs. Document rejected ideas (lossy shortcuts, saturated paths). Pass the mechanical gate:
   ```bash
   python3 "$OPT_CLI" record-research --campaign-dir "$CAMPAIGN_DIR" \
     --platform <macos|windows|ios|web|backend|linux|core> --scope <entire-app|task-area> \
     --codebase-survey @survey.json --research-findings @findings.json --rejected-ideas @rejected.json
   ```
   *(Requires `files_scanned_count >= 1`, mapped subsystems, audited deps, all 3 lenses for `entire-app`, `>= 2` findings, `>= 3` queries, `>= 2` authoritative URLs, lossless guarantees, and pitfalls.)*
3. **Phase 00C (Target Catalog):** Include ONLY objectively benchmarkable targets citing `research_refs`, `researched_mechanisms`, `criteria_impacts`, and `tradeoff_options` on conflicting criteria:
   ```bash
   python3 "$OPT_CLI" record-discovery --campaign-dir "$CAMPAIGN_DIR" \
     --platform <plat> --fleet-size 4 --items @items.json --options @options.json
   ```
   *(Compiled native macOS/Windows/Linux binaries only: optionally run `python3 "$ASM_CLI" probe-env` and pass `--assembly-addon` with `enabled_by_default: false`.)*
4. **Present Research Dossier & Target Table and STOP:** Summarize subsystems, SOTA findings + URLs, rejected ideas, and a Target Menu table with Option A/B/C scope presets. Ask the user which targets (and trade-off picks) to benchmark — commit NO budget or edits yet. Save scope to `$CAMPAIGN_DIR/benchmark_scope.json` (and update `--per-target-tradeoffs` via `record-criteria` if chosen).

---

### 2. Stage 2 (Phase 0 & 0.5) — Untouched `≥ 4×` Baselines & Modest vs. Ambitious ROI

Read [references/regression-parity-and-repair.md](./references/regression-parity-and-repair.md).

1. **Measure Untouched $x_0$ Baselines on Selected Targets Only:**
   - Track progress via `dd_campaign.py baseline-progress --campaign-dir "$CAMPAIGN_DIR" --status running --completed <k> --total <N> --current-project <id> --message "..."`.
   - Run `>= 4×` untouched repeats for `< 30s` suites (`>= 2×` for multi-minute suites) so `df >= 3` prevents `15.95×` $\chi^2$ noise-floor inflation.
   - Verify baseline $I_{\text{func}}$, $I_{\text{UI}}$ (when `has_ui=true`), and lossless $I_{\text{qual}}$ on untouched $x_0$; freeze via `snapshot` + `record-baseline`.
2. **Publish Honest ROI Forecast (`set-goals` + `estimate-budget`):**
   - Run `set-goals` with `--project-forecasts` (`high|medium|low|skip`, marking saturated items `Skip`), plain-English `--modest-rationale` / `--ambitious-rationale`, per-target `criteria_impacts` / `tradeoff_note`, and `--tradeoff-summary`.
   - Run `estimate-budget` for transparent hours & quota ranges (remind user to check `/usage`).
3. **Present ROI & Budget Confirmation Table and WAIT:**
   - Show measured baselines, Modest vs. Ambitious targets, gain ratings, trade-offs, and estimated hours/quota.
   - Offer: **Pilot 1 Top Target First**, hard caps (`--max-hours`, `--max-true-evals`, `--max-ultra-5x-pct`, `--max-ultra-20x-pct`), **Lossless Policy** (default `false`), and **Opt-In Native Assembly Tier** (compiled binaries only, OFF by default).
   - Lock via `python3 "$OPT_CLI" select-goal --campaign-dir "$CAMPAIGN_DIR" --choice <modest|ambitious|custom> [--custom-target <val>]` and save `$CAMPAIGN_DIR/user_selection.json`.

---

### 3. Stage 3 (Phases 1–3) — DuoDiscover RL Fleet Search, 5-Stage Gate & Repair Loop

Read [references/duodiscover-rl-architecture.md](./references/duodiscover-rl-architecture.md), [references/roles-and-prompts.md](./references/roles-and-prompts.md), and [references/cleanroom-antigaming-spec.md](./references/cleanroom-antigaming-spec.md).

1. **Initialize Frozen Contract & Living Memory:**
   ```bash
   python3 "$OPT_CLI" init --campaign-dir "$CAMPAIGN_DIR" \
     --project-name "<NAME>" --platform <plat> --repo-root "<REPO>" \
     --metric-name "<METRIC>" --direction <maximize|minimize> --scale-mode <ratio|additive> \
     --true-eval-cmd "<CMD>" --correctness-cmd "<CMD>" \
     --surrounding-check-cmd "<CMD>" --quality-check-cmd "<CMD>" \
     [--has-ui --ui-check-cmd "<CMD>"] --allowlist <PATH_OR_GLOB...> \
     --budget-hours <H> --fleet-size <N> [--max-hours <H>] [--max-true-evals <M>]
   ```
   Confirm `record-baseline` (requiring non-empty verified `--surrounding-features`, `--ui-checks` when `has_ui=true`, and `--quality-checks` under lossless mode) and baseline `record-eval --target-id baseline` are recorded. (`init` auto-enables `has_ui=true` on `web`, `macos`, `windows`, and `ios` unless explicit `--no-ui` is passed for a headless CLI/library.)
2. **Strict Role Separation & Clean-Room Trust Boundary:**
   - **Workers (`workspace: "share"` / isolated worktrees):** Profile bottom-up, pick disjoint targets $T$ ($w_T$, Amdahl ceiling $1/(1-w_T)$), co-discover 20×–50× faster local yardsticks $g_T$ (`reduced-inputs`, `profiling-harness`, `filtered-tests`, `static-cost-model`) with mandatory `--includes-regression-smoke` and `--includes-quality-guard` flags, call `register-yardstick`, `record-yardstick-eval`, and `snapshot` (NEVER `git commit`, NEVER write `ledger.jsonl`).
   - **Clean-Room Evaluator (SOLE WRITER to `ledger.jsonl`):** Applies ONLY allowlisted `.patch` onto a pristine baseline worktree; runs **`dd_campaign.py verify-iteration --campaign-dir "$CAMPAIGN_DIR" --snapshot-hash <HASH> --worktree <CLEANROOM_WT>`** to mechanically execute Stage **A** (`cleanroom-audit`), **B** (`correctness_cmd`), **C** (`surrounding_check_cmd`), **D** (`ui_check_cmd` when `has_ui=true`), and **E** (`quality_check_cmd`) with `shell=False` and emit a SHA-256 receipt (`verification_receipts/<HASH>.json`); measures canonical benchmark $R_{\text{perf}}$; and logs via `record-eval` (mechanically enforcing the verification receipt, locked benchmark integrity, and **Appendix A.1 Eq. 1** `fidelity-test`).
   - **Orchestrator (NEVER edits source):** Runs `bandit-allocate` after every true eval for UCB arm priorities (`EXPLORE` overlap ≤ 15–18%), **L1 → L2 → L3 → L4 Escalation** (early escalation + read-only **Analyst** on 5-eval plateau), **Keep-Gains-Fix-Regressions Repair Loop** (max 3 attempts on Stage C/D regressions for high-gain lossless candidates, else quarantine), **Combiner** merges across ≥ 2 disjoint targets, and cap/goal stops (`cap_status.cap_reached` / `goal_status.goal_achieved`).
   - **Living Memory & Wins:** Log wins via `document-win`; maintain `$CAMPAIGN_DIR/MEMORY.md` (≤ 400 lines) and `$CAMPAIGN_DIR/LESSONS.md` (≥ 2 confirming lossless keeps).
   - **Opt-In Native Assembly Tier (ONLY with `--enable-assembly-addon`):** Follow [references/lean-arm64-equivalence.md](./references/lean-arm64-equivalence.md) & [references/macos-desktop-integration.md](./references/macos-desktop-integration.md) via `ASM_CLI` (`extract-obj`, `check-eligibility`, `check-security`, `verify-proof --run-kernel`, `ab-benchmark --runs 11`, `record-proof`).

---

### 4. Stage 4 (Phase 4) — Student-$t$ LCB Selection, Victory Auditor & Lock & Learn

1. **Risk-Averse Selection (`select-best`):** Re-evaluate top zero-regression candidate(s) `>= 2–3×` in Clean-Room Evaluator; run `python3 "$OPT_CLI" select-best --campaign-dir "$CAMPAIGN_DIR"` to choose $\arg\max_x \text{LCB}_{0.95}(x)$ and report the **median** score.
2. **Independent Victory Auditor (`verify-iteration` + `victory-check`):** Spawn a fresh-context Victory Auditor (`Model: "inherit"`, zero shared worker history) to re-run from scratch on the staged workspace:
   - `python3 "$OPT_CLI" verify-iteration --campaign-dir "$CAMPAIGN_DIR" --snapshot-hash <WIN_HASH> --worktree <STAGED_WS>` (mechanically re-runs `cleanroom-audit`, unit tests $C_{\text{unit}}$, $I_{\text{func}}$, $I_{\text{UI}}$, and lossless $I_{\text{qual}}$, refreshing the SHA-256 verification receipt).
   - Repeated canonical benchmarks (`>= 2×`).
   - `python3 "$OPT_CLI" victory-check --campaign-dir "$CAMPAIGN_DIR" --worktree <STAGED_WS> --min-reevals 2` (verifies ledger hash chain, allowlist diff, locked benchmark SHA-256 digests, AND the winning snapshot's SHA-256 verification receipt).
   - **Publish ONLY on `CONFIRM`.** On `REJECT`, repair within remaining budget or roll back cleanly to highest-LCB earlier passing snapshot (or untouched $x_0$).
3. **Lock & Learn Closure + Optional Standalone GitHub Benchmark Release:**
   - Add unit/regression tests locking every verified speedup and repaired regression.
   - Promote durable insights and dead-ends from `$CAMPAIGN_DIR/LESSONS.md` into project `AGENTS.md` (or recommend `/learn`).
   - If `--publish-to-github-at-end` was requested, delegate to `opt-benchmark-architect` (`Model: "inherit"`) to assemble a sanitized standalone benchmark repo (`README.md`, `METHODOLOGY.md`, `CONTRIBUTING.md`, `LICENSE`, `0` secrets/local paths/large binaries) and pause for explicit user approval before creating or pushing any GitHub repository.
   - Report concise bulleted baseline vs. final median & 95% LCB gains, `win_docs.json` summary, verification evidence, and allowlisted `files_changed` / `.patch` path for human-signed commit.

---

## Optional Proactive Recipe · Weekly Cloud Cost Drift Watch (`/schedule`)

Pair `/optimizer` with **`/schedule`** (e.g., weekly Monday morning — strictly read-only, zero edits/mutations):
1. Run read-only checks from [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md) §1.5 against signed-in providers (`gcloud`, `aws`, `wrangler`, `vercel`, `supabase`, `az`).
2. Diff active services, warm instances, request/read volumes, and 30-day spend against `$CAMPAIGN_DIR/cloud_baselines.json`.
3. Report a concise drift alert in chat if spend/drivers grew meaningfully, recommending a focused `/optimizer` (**Lower Costs**) run.

---

## References (Load On Demand)

- [references/benchmark-architect.md](./references/benchmark-architect.md) — User-Wait discovery, Loading-Screen Audit, anti-shortcut rules & GitHub-publishable benchmark packaging
- [references/discovery-and-budgeting.md](./references/discovery-and-budgeting.md) — Phase 00-Pre/Bench/00A/00B gates & quota calibration
- [references/regression-parity-and-repair.md](./references/regression-parity-and-repair.md) — Baseline manifest, 5-stage gate & repair loop
- [references/duodiscover-rl-architecture.md](./references/duodiscover-rl-architecture.md) — Constrained RL reward, yardsticks, Eq. 1 fidelity, bandit & L1–L4 escalation
- [references/roles-and-prompts.md](./references/roles-and-prompts.md) — `/teamwork` brief & `/swarm`/subagent role contracts
- [references/cleanroom-antigaming-spec.md](./references/cleanroom-antigaming-spec.md) — Clean-Room boundary, Integrity Modes, anti-gaming & rollback
- [references/platform-macos.md](./references/platform-macos.md) · [references/platform-windows.md](./references/platform-windows.md) · [references/platform-ios.md](./references/platform-ios.md) — Native desktop & mobile playbooks
- [references/platform-web.md](./references/platform-web.md) · [references/platform-backend.md](./references/platform-backend.md) · [references/rl-workloads-playbook.md](./references/rl-workloads-playbook.md) — Web, backend/CLI/Linux & ML/RL playbooks
- [references/lean-arm64-equivalence.md](./references/lean-arm64-equivalence.md) · [references/macos-desktop-integration.md](./references/macos-desktop-integration.md) — Opt-in Lean 4 Arm64 proofs, build-time `.s` link, 11-run A/B & x86-64 Alive2
