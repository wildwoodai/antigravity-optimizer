# Antigravity Optimizer (`/optimizer`)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Python 3 Stdlib · Zero Pip Deps](https://img.shields.io/badge/Python%203-Stdlib%20Only%20(Zero%20Deps)-3776AB.svg)](./scripts/dd_campaign.py)
[![Google Antigravity Skill](https://img.shields.io/badge/Google%20Antigravity-%2Foptimizer%20Skill-4285F4.svg)](./SKILL.md)
[![Companion GUI](https://img.shields.io/badge/Companion%20GUI-Builder%20Suite-0F766E.svg)](https://github.com/wildwoodai/Builder-Suite-for-Google-Antigravity)

A **standalone, headless Google Antigravity `/skill`** for autonomous, evidence-backed codebase optimization across **macOS, Windows, Linux, iOS, Web, and Backend/API/CLI/ML-RL** projects.

Built around a **zero-dependency Python 3 stdlib engine** (`scripts/dd_campaign.py`) implementing **DuoDiscover multi-fidelity RL optimization** (`arXiv:2610.17184`), **Google Antigravity Teamwork clean-room isolation**, **`/autoresearch` L1–L4 escalation & living memory**, **non-bypassable 5-stage lossless zero-regression parity**, and an **opt-in Lean 4 kernel-checked Arm64 machine-code equivalence proof gate** (`scripts/lean_asm_gate.py`).

> **Prefer a visual dashboard?** If you want an interactive multi-screen GUI across the 4-tool suite (**Feature Builder**, **Optimizer**, **Error Checker**, and **Security Audit**), see the companion plugin: [**Builder Suite for Google Antigravity**](https://github.com/wildwoodai/Builder-Suite-for-Google-Antigravity). This repository is the **100% standalone, headless `/optimizer` skill** — zero UI server, zero MCP dependencies, zero external pip packages.

---

## Why Optimizer?

Naive agent optimization loops fail on real production software in four predictable ways:
1. **The Evaluation Bottleneck:** Running a real benchmark takes minutes to hours ($c_f$), starving single-loop agents of reward signal.
2. **Goodhart's Law & Reward Hacking:** Static proxy metrics drift (41–45% of initially valid proxies invert under optimization), or agents silently cut corners — dropping visual quality, skipping edge cases, or breaking adjacent UI/API flows to shave milliseconds.
3. **Blind Guessing Without Research:** Agents immediately edit the first hot loop they see without surveying the entire repository, auditing cloud spend, or researching state-of-the-art lossless algorithms, compiler flags, and roofline ceilings.
4. **Winner's Curse & Noisy Benchmarks:** Single-run spikes look like speedups when they are measurement jitter.

**`/optimizer` solves all four mechanically** via hard CLI gates, statistical noise-floor testing, isolated clean-room verification, and bounded regression repair.

---

## How It Works

```mermaid
flowchart TD
    P0["Phase 00-Pre: Confirm Goals (Performance / Efficiency / Cost), Trade-Off Priority & Read-Only Cloud Baselines"]
    P0B["Phase 00-Bench: opt-benchmark-architect User-Wait & Loading-Screen Audit -> Mix-and-Match, Calibrate (>= 4x, CV% <= 15%) & SHA-256 Lock"]
    P1["Phase 00A & 00B: 3-Lens Codebase Survey + Deep External SOTA Research (Mechanical Gate: record-research)"]
    P2["Phase 00C: Evidence-Backed Target Menu & Trade-Off Options (record-discovery -> User Picks Benchmark Scope)"]
    S2["Stage 2: Untouched >= 4x Clean-Room Baselines (I_func, I_UI, I_qual) -> Modest vs Ambitious ROI & 1-Target Pilot"]
    S3A["Stage 3 Workers: Isolated Worktrees + Co-Discovered Yardsticks g_T (Smoke/Quality Guarded + SHA-256 .patch)"]
    S3B["Clean-Room Evaluator (Sole Ledger Writer): verify-iteration SHA-256 Receipt (shell=False, Auto-UI) + 5-Stage Gate & Eq. 1 Fidelity"]
    S3C["Orchestrator Bandit (bandit-allocate): L1-L4 Escalation, Transfer, Combine, Cap Checks & Bounded Repair Loop"]
    S4A["Stage 4 Selection: Student-t 95% LCB & Median Re-Eval Score (select-best)"]
    S4B["Independent Victory Auditor: Fresh 5-Stage Re-Execution + Receipt Check (victory-check --min-reevals 2 + cleanroom-audit)"]
    S4C["Opt-In Native Assembly Tier (Compiled Binaries Only, OFF by Default): Lean 4 Arm64 Proof + PAC/BTI + 11-Run A/B"]
    DONE["Lock & Learn Closure: Regression Tests + LESSONS.md + Clean Allowlisted .patch for Human-Signed Commit"]

    P0 --> P0B
    P0B --> P1
    P1 --> P2
    P2 --> S2
    S2 -->|User Approves Goal & Budget| S3A
    S3A -->|SHA-256 Snapshot| S3B
    S3B -->|Hash-Chained Ledger| S3C
    S3C -->|Next Dispatch / Repair / Combine| S3A
    S3C -->|Goal Reached or Cap Hit| S4A
    S4A --> S4B
    S4B -->|Optional Explicit Opt-In| S4C
    S4B -->|CONFIRM| DONE
    S4C -->|Verified Build-Time Link| DONE
```

*(Note: Diagram uses standard Mermaid `flowchart TD`; all steps execute headlessly via CLI + Antigravity chat.)*

Let's summarize the **8 Absolute Guarantees**:
1. **Strict Model Lock (`Model: "inherit"`):** Never silently downgrades or switches away from your active model and effort level across workers, evaluators, critics, analysts, or auditors (passes `Model: "inherit"` on subagents and omits `model` on `/swarm`).
2. **Goals & Cloud Baselines FIRST (Phase 00-Pre):** You choose 1–3 criteria (**Improve Performance**, **Improve Efficiency**, **Lower Costs**) and your tie-breaker priority (`pareto-choose`, `performance`, `efficiency`, `cost`) before discovery runs. When **Lower Costs** is enabled, read-only cloud CLI baselines (`gcloud`, `aws`, `wrangler`, `vercel`, `supabase`, `az`) or transparent published-pricing estimates are captured first — zero fabricated invoices, zero secret reads.
3. **Existing Benchmark Detection & Custom Hash-Locked Benchmark Harness (Phase 00-Bench):** Zero pre-existing benchmarks required. Right after Phase 00-Pre, Optimizer scans your repo read-only for existing suites and offers to reuse them, build & calibrate (`>= 4×`, `CV% <= 15%`) a custom deterministic benchmark harness, or combine both — SHA-256 hash-locking custom harness files read-only via `dd_campaign.py lock-benchmark` so `init` and `cleanroom-audit` mechanically prevent worker tampering.
4. **Mandatory Deep Research Gate (Phase 00A → 00B):** `dd_campaign.py record-discovery` mechanically blocks (exit code `2`) until `record-research` validates a complete codebase survey and multi-source external SOTA research dossier (`>= 2` substantive findings, `>= 3` distinct search queries, `>= 2` cited authoritative URLs, concrete lossless mechanisms, pitfalls, and rejected ideas).
5. **Honest Benchmark-First ROI (Stage 2):** Measures `>= 4x` untouched baseline repeats before proposing a budget, compares **Modest vs. Ambitious** goals in plain English, flags already-saturated targets as `Skip`, and offers **Pilot 1 Top Target First**.
6. **Lossless Output-Quality Parity by Default ($I_{\text{qual}}$):** Zero degradation to pixels, frames, HDR/color spaces, audio, compression fidelity, numerical accuracy, or model eval quality unless you explicitly pass `--allow-quality-degradation`.
7. **Zero Regressions + Keep-Gains-Fix-Regressions ($I_{\text{func}} \land I_{\text{UI}}$):** Every candidate passes a 5-stage Clean-Room Gate. High-gain lossless candidates that break a surrounding feature or UI view are NEVER promoted — instead they enter a bounded **Regression-Repair Worker** loop (max 3 attempts) to preserve the speedup while restoring 100% parity, or are permanently quarantined.
8. **Zero Autonomous `git commit`:** All intermediate exploration uses isolated git worktrees and content-hashed snapshots (`dd_campaign.py snapshot` SHA-256 + allowlisted `.patch`), keeping your git history clean and hardware-signing/YubiKey friendly.

### User-Wait Benchmark Architect, Loading-Screen Audit & SHA-256 Hash-Lock (Zero Pre-Existing Benchmarks Required)

Most real-world repositories do not ship with a ready-made benchmark suite (or only have scattered micro-benchmarks). Instead of skipping high-impact targets or letting optimization workers invent ad-hoc timings mid-run, **Phase 00-Bench** includes the dedicated **`opt-benchmark-architect`** specialist subagent (`agents/opt-benchmark-architect.md` + `references/benchmark-architect.md`):

1. **Read-Only Existing Suite Detection (Plain-English):** Scans `package.json` bench scripts, `benchmarks/`/`benches/`, `Cargo.toml` `[[bench]]`, `pytest-benchmark`/`asv`, Go `Benchmark*`, `BenchmarkDotNet`, and `XCTMetric`, filtering out helper/doc/report files and explaining each runnable suite in `<= 4` non-jargon bullets.
2. **Phase 0 User-Wait & Loading-Screen Audit Across All App Types:** Studies what the app actually does for humans and inventories every non-trivial wait moment — open-to-ready / open-to-live-playback, **loading screens, splash screens & blocking spinners visible `> 150 ms`**, interactive actions, heavy exports/builds, sustained stability, and metered cloud costs. Primary tracks are measured strictly end-to-end against the real shipping app (never faked with `dlopen` micro-probes, in-memory Frame-0 copies, or hiding a spinner while leaving the UI blank).
3. **Mix-and-Match Benchmark Sources (`record-benchmark-plan`):** Combine any subset of the **Recommended Unified User-Wait Benchmark Package**, existing repository benchmarks, **external GitHub benchmark repo URLs** (shallow-cloned read-only and executed live against the current build), and plain-English custom descriptions. Optionally mark `--publish-to-github-at-end` to assemble a sanitized standalone GitHub benchmark repo once optimization concludes.
4. **Deterministic Calibration (`>= 4×`, `CV% <= 15%`) & SHA-256 Hash-Lock (`lock-benchmark`):** Calibrates across `>= 4` untouched runs, presents the **User-Wait Coverage Matrix** and stability stats for your approval, and writes `custom_benchmark.json` (`status: "locked"`) with SHA-256 digests strictly inside `--repo-root`:
   - `dd_campaign.py init` mechanically rejects (`exit 2`, `ANTI_GAMING_ALLOWLIST_OVERLAP`) any `--allowlist` overlapping locked benchmark files.
   - `dd_campaign.py cleanroom-audit` and `victory-check` mechanically reject (`exit 2`, `CUSTOM_BENCHMARK_TAMPERING` / `CUSTOM_BENCHMARK_HASH_MISMATCH`) any candidate touching locked benchmark files!

### Mechanical Per-Iteration Feature, UI & Lossless Quality Verification (`verify-iteration`)

Every optimization iteration is mechanically verified — zero honor-system skipping:
- **Auto-UI on GUI Platforms:** `init` automatically enables `has_ui = True` on `web`, `macos`, `windows`, and `ios` (only `--no-ui` opts out for genuine headless CLIs) and rejects missing `--surrounding-check-cmd` or `--ui-check-cmd`.
- **Mandatory Verification Receipts (`verify-iteration`):** Executes Stage A (`cleanroom-audit`), Stage B (`correctness_cmd`), Stage C (`surrounding_check_cmd`), Stage D (`ui_check_cmd`), and Stage E (`quality_check_cmd`) safely with `shell=False` against the exact `snapshot_hash`, writing a tamper-evident SHA-256 receipt (`verification_receipts/<HASH>.json`) required by both `record-eval` and `victory-check`.
- **Worker Yardstick Smoke Guards:** `register-yardstick` requires `--includes-regression-smoke` (and `--includes-quality-guard` under lossless mode) so regressions are caught immediately during fast inner-loop edits.

---

## Supported Platforms & Scope Modes

| Platform (`--platform`) | Playbook | Key Benchmarks & Parity Tooling | Opt-In Formal Assembly Tier |
|---|---|---|---|
| **macOS Desktop** (`macos`) | [platform-macos.md](./references/platform-macos.md) | `os_signpost`, `CVDisplayLink`/`CAMetalDisplayLink`, `vmmap`/`footprint`, `powermetrics`, XCUITest/AX, `codesign --verify --deep --strict` | **Yes** — Lean 4 Arm64 kernel proofs + build-time `.s` substitution (OFF by default) |
| **Windows Desktop** (`windows`) | [platform-windows.md](./references/platform-windows.md) | .NET Dynamic PGO/NativeAOT, ETW/PerfView, DXGI/PIX, FlaUI UIA3, multi-DPI (`100%–200%`), `ERROR_SHARING_VIOLATION` | **Yes** — Lean 4 ARM64 or LLVM-IR Alive2 (`alive-tv`) + `bv_decide` on x86-64 (OFF by default) |
| **iOS / iPadOS** (`ios`) | [platform-ios.md](./references/platform-ios.md) | 60/120 Hz ProMotion hitches, `XCTMetric`, Jetsam `phys_footprint`, Metal/CoreML/ANE, `simctl` + XCUITest restoration | Optional for pure C/Rust/Swift Arm64 native hot loops |
| **Web / SPA / PWA / Workers** (`web`) | [platform-web.md](./references/platform-web.md) | Core Web Vitals (LCP/INP/CLS/TTFB), Lighthouse, gzip bundle KB, Playwright (`1440×900` & `390×844`), Chrome DevTools MCP, 0 console/hydration errors | Excluded (JS/TS targets) |
| **Backend / API / CLI / Linux** (`backend`, `linux`) | [platform-backend.md](./references/platform-backend.md) | p50/p95/p99 latency, throughput, SQL `EXPLAIN ANALYZE`, RSS/GC (`pprof`/`perf`/`py-spy`), byte-identical outputs, cloud API/egress spend | **Yes** — Linux Arm64 Lean 4 / x86-64 Alive2 for C/C++/Rust native binaries (OFF by default) |
| **ML / RL & Stochastic Systems** (`core`, `backend`) | [rl-workloads-playbook.md](./references/rl-workloads-playbook.md) | Steps/sec, PPO/GRPO/SAC kernels, held-out multi-seed returns (`--scale-mode additive`), multi-objective SLO geometric mean | Optional for native C++/Rust env kernels |

### Scope Modes (`--scope`)
- **`entire-app` (Default):** Audits the entire repository across all 3 optimization lenses — `codebase` (latency/throughput/algorithms), `internal-resource` (RAM/CPU/GPU/battery/disk), and `external-provider` (cloud bills, DB reads, egress, metered AI APIs).
- **`task-area`:** Restricts profiling and `init --allowlist` strictly to specific modules/files while STILL enforcing app-wide surrounding functionality ($I_{\text{func}}$) and UI parity ($I_{\text{UI}}$) checks.

---

## Installation & Usage

### Option 1: Clone & Run the Zero-Dependency Installer (Recommended — Installs Skill + `opt-benchmark-architect` Agent)

Requires only Node.js (built-in modules, zero `npm install`) and Python 3.9+ (stdlib only):

```bash
git clone https://github.com/wildwoodai/antigravity-optimizer.git
cd antigravity-optimizer

# Global install (~/.gemini/config/skills/optimizer + ~/.gemini/config/agents/opt-benchmark-architect.md) — default
node scripts/install.mjs

# Or project/team install (<repo>/.agents/skills/optimizer + <repo>/.agents/agents/opt-benchmark-architect.md)
node scripts/install.mjs --project /path/to/your-repo
```

### Option 2: Direct `git clone`

```bash
git clone https://github.com/wildwoodai/antigravity-optimizer.git \
  ~/.gemini/config/skills/optimizer
mkdir -p ~/.gemini/config/agents
cp ~/.gemini/config/skills/optimizer/agents/opt-benchmark-architect.md \
  ~/.gemini/config/agents/
```

### Activate in Google Antigravity

1. Run `/skills reload` in Antigravity chat.
2. Invoke `/optimizer` inside any workspace (for example: *"`/optimizer` — cut our API p95 latency and lower our monthly GCP/LLM spend without changing output quality"*).
3. *(Optional)* Pair with Antigravity's native **`/schedule`** command for a read-only **Weekly Cloud Cost Drift Watch** (recipe in [SKILL.md](./SKILL.md)).

### CLI Reference

#### Campaign Engine (`scripts/dd_campaign.py`)

```bash
OPT_CLI="$HOME/.gemini/config/skills/optimizer/scripts/dd_campaign.py"
python3 "$OPT_CLI" --help
```

| Subcommand | Stage | Purpose |
|---|---|---|
| `record-criteria` | Phase 00-Pre | Persist confirmed optimization criteria (`performance`, `efficiency`, `cost`), `tradeoff-priority`, and per-target trade-off picks |
| `record-benchmark-plan` | Phase 00-Bench | Persist mix-and-match benchmark plan (`existing \| build-custom \| both`), unified package selection, `--external-repos` GitHub URLs, `--user-wait-moments`, `--publish-to-github-at-end`, and storage choice |
| `lock-benchmark` | Phase 00-Bench | Enforce `>= 4` finite untouched calibration runs (`CV% <= 15%`), SHA-256 hash-lock custom benchmark scripts/fixtures strictly inside `--repo-root` (`custom_benchmark.json`), and arm `init` & `cleanroom-audit` anti-tampering gates |
| `record-research` | Phase 00A/00B | Mechanical gate validating codebase survey + deep external SOTA research dossier (`>= 2` findings, `>= 3` queries, `>= 2` URLs) |
| `record-discovery` | Phase 00C | Validate & save research-backed benchmarkable targets (`research_refs`, `criteria_impacts`, `tradeoff_options`) & tiered Option A/B/C budget estimates |
| `estimate-budget` | Stage 1–2 | Estimate wall-clock hours, API-equivalent token burn, and weekly quota ranges |
| `baseline-progress` | Stage 2 | Track live untouched baseline progress (`starting \| running \| completed \| idle`) |
| `set-goals` / `select-goal` | Stage 2 | Publish measured baselines, per-target ROI verdicts (`high \| medium \| low \| skip`), and Modest vs. Ambitious goals; lock user's selection |
| `init` | Stage 3 | Freeze `contract.json` (auto-enabling `has_ui` on GUI platforms unless `--no-ui` passed; enforcing `--surrounding-check-cmd`, `--ui-check-cmd`, allowlist bounds & `ANTI_GAMING_ALLOWLIST_OVERLAP`) and scaffold `MEMORY.md` & `LESSONS.md` |
| `record-baseline` | Stage 2–3 | Freeze verified untouched $x_0$ surrounding-feature, UI, and lossless output-quality manifest (`baseline_manifest.json`) |
| `snapshot` | Stage 3 | Capture SHA-256 content-hashed snapshot + allowlisted `.patch` (no `git commit`) |
| `register-yardstick` / `record-yardstick-eval` | Stage 3 | Register target $T$ + fast local proxy $g_T$ ($w_T$, $c_g$, $c_f$; requiring `--includes-regression-smoke` & `--includes-quality-guard` in lossless mode) and log fast inner-loop scores |
| `verify-iteration` | Stage 3–4 | Mechanically execute Stages A–E (`cleanroom-audit`, `correctness_cmd`, `surrounding_check_cmd`, `ui_check_cmd`, `quality_check_cmd`) safely with `shell=False` and write a tamper-evident SHA-256 receipt (`verification_receipts/<HASH>.json`) |
| `record-eval` | Stage 3 | Clean-Room Evaluator sole-writer append to SHA-256 hash-chained `ledger.jsonl` (requires valid `verify-iteration` receipt + $C_{\text{unit}} \land I_{\text{func}} \land I_{\text{UI}} \land I_{\text{qual}} \land A_{\text{cleanroom}}$ + triggers `fidelity-test`) |
| `fidelity-test` | Stage 3 | Run exact Appendix A.1 Eq. 1 noise-filtered Kendall's $\tau$ + one-sided permutation test |
| `bandit-allocate` | Stage 3 | Compute UCB/headroom arm priorities, L1–L4 strategy escalation, regression-repair dispatches, Combiner triggers, and hard cap stops |
| `document-win` | Stage 3 | Record crisp "What Changed & Why" provenance for confirmed lossless wins |
| `select-best` | Stage 4 | Student-$t$ 95% LCB candidate selection reporting median re-evaluated score |
| `cleanroom-audit` | Stage 4 | Verify ledger SHA-256 chain, allowlist bounds, anti-gaming & anti-quality-downgrade static audit |
| `victory-check` | Stage 4 | Independent Victory Auditor release gate (`--min-reevals 2` → `CONFIRM` / `REJECT`) |
| `status` / `schema` / `wait-for-selection` | Utility | Live campaign JSON status, zero-guess CLI flag JSON schemas, and selection-file watcher |

#### Opt-In Formal Assembly Gate (`scripts/lean_asm_gate.py`)

```bash
ASM_CLI="$HOME/.gemini/config/skills/optimizer/scripts/lean_asm_gate.py"
python3 "$ASM_CLI" --help
```

| Subcommand | Purpose |
|---|---|
| `probe-env` | Detect host OS/arch, Lean 4 / Lake, Clang/LLVM, `otool`/`objdump`/`nm`, `codesign`, and `alive-tv` (x86-64 fallback) |
| `scan-asm` / `check-eligibility` | Filter pure-CPU Arm64 leaf candidates against formal model boundaries (rejecting jump tables, `svc`, non-tail recursion, unwind blocks) |
| `extract-obj` | Extract exact little-endian 32-bit Arm64 machine words & SHA-256 from compiled Mach-O/ELF `.o` files (rejecting unresolved relocations) |
| `check-security` | Audit PAC (`paciasp`/`autiasp`/`retab`), BTI landing pads, zero writes below `sp` (signal-handler safety), and optional `--constant-time` |
| `verify-proof` | Strip comments, verify exact `.o` machine-word bindings, generate isolated `_AuditHarness.lean` against `scripts/lean_arm64/Arm64Semantics.lean` (or external `--lake-dir` LNSym), run `lake env lean`, and verify `#print axioms` contains ONLY Lean core axioms (`propext`, `Classical.choice`, `Quot.sound`) |
| `ab-benchmark` | Run Tacit Research Footnote 9's paired 11-run alternating A/B vs. A/A control spread test (`(median_speedup - 1.0) > 2 × control_spread`) |
| `record-proof` | Append verified proof + security + byte-match + A/B result to hash-chained `.lean-asm-opt/proof_ledger.jsonl` |

### Running the Unit Test Suite

All 40 unit tests (covering statistical special functions, Eq. 1 fidelity, custom benchmark calibration/SHA-256 hash-locking & anti-tampering gates, `verify-iteration` SHA-256 receipts & auto-`has_ui`, yardstick smoke/quality guards, research-dossier gating, trade-off schemas, clean-room tamper detection, repair loops, and real Lean 4 / Arm64 assembly verification harnesses) run with zero external packages:

```bash
python3 -m unittest discover -s scripts -p 'test_*.py' -v
```

---

## The Research Behind Optimizer

Every quantitative threshold, role boundary, and statistical test inside `/optimizer` is grounded in peer-reviewed research and published production systems rather than ad-hoc prompting.

### 1. DuoDiscover: Scaling Autonomous Discovery Beyond the Evaluation Bottleneck

> **Paper:** Shubham Agarwal, Akshat Gupta, Mike Heddes, Dilara Soylu, Rui Meng, Patrick Tser Jern Kon, Jiefeng Chen, Mert Cemri, Shu Liu, Abe Gonzalez, Akanksha Jain, Bhavana Dalvi Mishra, Linfeng Song, Vilobh Meshram, Xiangru Tang, Jinsung Yoon, Aditya Parameswaran, Ion Stoica, Vahab Mirrokni, Burak Gokturk, Parthasarathy Ranganathan, Tomas Pfister, Nanyun Peng, and Chun-Liang Li, *"DuoDiscover: Scaling Autonomous Discovery Beyond the Evaluation Bottleneck,"* [`arXiv:2610.17184v1`](https://arxiv.org/abs/2610.17184), October 12, 2026 (Google Research, UC Berkeley, Stanford University).

- **Per-Target Co-Discovered Yardsticks vs. Task-Wide Proxies (Tables 14–15):** Trimming an entire benchmark into a single task-wide proxy distorts relative Amdahl weights across code regions — validating on only **21–33%** of tasks while still costing **18–29%** of $c_f$. By contrast, bottom-up **per-target yardsticks** $g_T$ co-discovered alongside high-headroom targets $T$ (with Amdahl share $w_T$ and maximum end-to-end speedup ceiling $1 / (1 - w_T)$) validate **58–73%** of the time at just **2–4%** of $c_f$ (**22×–53× faster**). Four empirical yardstick families are supported: `reduced-inputs` (67–75% validation, 20–63× faster), `profiling-harness` (58–81%, 11–28×), `filtered-tests` (51–69%, 31–78×), and `static-cost-model` (18–32%, 52–89×).
- **Why Continuous Statistical Fidelity Testing Is Mandatory (Tables 3–4):** Roughly **41–45%** of initially valid yardsticks eventually drift as agents optimize against them, and running with untested proxies performs **worse than using no proxy at all** (10.33× vs. 12.85× baseline on SWE-fficiency).
- **Exact Noise-Filtered Fidelity Test (Appendix A.1, Eq. 1):** `dd_campaign.py fidelity-test` implements the paper's exact statistical formulation:
  1. Pool all snapshots (by SHA-256 content hash) with $\ge 2$ valid clean-room evaluations and compute the pooled sum of squared log-residuals $\text{SSR}$ (or raw residuals in `additive` mode) with $\nu = \sum (n_k - 1)$ degrees of freedom.
  2. Compute the **95% chi-squared upper confidence bound** on measurement noise:
     $$\hat{\sigma} = \sqrt{\frac{\text{SSR}}{\chi^2_{0.05,\;\nu}}}$$
     *(This is also why Stage 2 runs $\ge 4\times$ untouched baseline repeats on fast benchmarks: $\nu = 1$ inflates $\hat{\sigma}$ by $\approx 15.95\times$!)*
  3. Filter to **noise-resolved pairs** separated beyond both measurement noise and a hard **1% separation floor**, then compute restricted **Kendall's $\tau$**:
     $$P_{\hat{\sigma}}(S) = \left\{(i, j) : i < j,\; |f(x_i) - f(x_j)| > \max(2\hat{\sigma}, 0.01)\,\bar{f}_{ij}\right\}, \qquad \tau(g_T, f) = \frac{n_c - n_d}{n_c + n_d}$$
  4. Run a two-direction one-sided permutation test at $\alpha = 0.05$ (exact over all $n!$ permutations for $n \le 8$; 10,000 seeded Monte Carlo permutations for $n > 8$): validate when $\tau \ge 0.5$ and $p_+ \le 0.05$; trigger `INVALIDATED_SWITCH_KIND` when $\tau < 0$ and $p_- \le 0.05$; immediately invalidate on any unit-test, regression, or lossless-quality false pass.
- **Load-Bearing Fleet Orchestration (Tables 4–5):** Every Orchestrator directive in `dd_campaign.py bandit-allocate` maps to an empirically validated mechanism from the paper's ablations: **Spawn & Terminate** (retiring stalled arms without interrupting mid-rewrite/mid-eval), **Allocate by Progress** (multi-armed bandit over UCB/headroom/lift while keeping `EXPLORE` target overlap $\le 15\text{–}18\%$), **Brief** (verbal-RL fleet digests), **Transfer** (cross-seeding peer branches from verified best snapshots), and **Combine** (merging confirmed disjoint gains).
- **Risk-Averse Student-$t$ LCB Final Selection (§3):** Re-evaluates top zero-regression candidates $\ge 2\text{–}3\times$, selects $\arg\max_x \text{LCB}_{0.95}(x)$ via Student-$t$ lower confidence bounds (`select-best`), and reports the **median** re-evaluated score to eliminate winner's curse.

### 2. Google Antigravity Teamwork Codebase Optimization

> **Article:** Google Antigravity Team, *"Autonomous Codebase Optimization with Teamwork,"* [antigravity.google/blog/autonomous-codebase-optimization-with-teamwork](https://antigravity.google/blog/autonomous-codebase-optimization-with-teamwork/), December 3, 2026.

- Enforces a strict **Clean-Room Trust Boundary** separating **Sentinel** (frozen contract & baseline manifest), **Orchestrator** (read-only over source code), **Branched Workers** (isolated worktrees, no ledger writes), **Combiner**, read-only **Critic** & **Analyst**, an isolated **Clean-Room Evaluator** (sole writer to SHA-256 hash-chained `ledger.jsonl`), and a fresh-context **Victory Auditor** that re-executes every gate from scratch before publishing.
- Implements tiered **Integrity Modes** (`development`, `demo`, `benchmark`) guarding against test tampering, benchmark memorization, timer spoofing, and unapproved delegation.

### 3. Strategy Escalation & Living Memory (`/autoresearch`)

> **Project:** `AndrewK404/autoresearch-v2` (MIT License).

- Integrates the **L1 → L2 → L3 → L4 Strategy Escalation Ladder** (low-hanging fruit → algorithmic swaps → data-layout/pipeline overhauls → radical architectural rethinking) with automatic early escalation on a 5-eval plateau.
- Enforces **pre-evaluation numeric falsifiers** on queued hypotheses and maintains cold-startable living memory (`MEMORY.md` capped at 400 lines with archive snapshots + `LESSONS.md` promoted only after $\ge 2$ confirming lossless keeps) so multi-hour runs survive context compactions cleanly.

### 4. Kernel-Checked Machine-Code Equivalence Proofs (Opt-In Native Tier)

> **Primary Work:** Tacit Research, *"Optimizing beyond the compiler with kernel-checked equivalence proofs,"* [tacitresearch.com/blog/proved-faster-machine-code](https://tacitresearch.com/blog/proved-faster-machine-code/), December 4, 2026.
> **Foundations:** Google DeepMind & AWS Automated Reasoning **Lean 4 Arm64 / LNSym / `s2n-bignum`** formal semantics; **Lean FRO** (Lean 4 kernel); **Alive2** (Nuno Lopes, Juneyoung Lee, Chung-Kil Hur, Zhengyang Liu, John Regehr, *PLDI 2021*) for LLVM-IR translation validation on x86-64.

- Proves one fixed observational equivalence theorem checked from scratch by Lean 4's kernel — requiring **zero human-written functional specifications**:
  $$\forall s.\;\; s \Downarrow_O t_1 \;\Longrightarrow\; \exists t_2.\;\; s \Downarrow_R t_2 \;\wedge\; t_1 \approx t_2$$
- `scripts/lean_asm_gate.py` extracts exact 32-bit Arm64 machine words directly from compiled `.o` binaries, audits PAC/BTI/signal-stack/constant-time invariants, independently runs Lean 4's kernel against `scripts/lean_arm64/Arm64Semantics.lean` (or an external `--lake-dir` LNSym project), checks `#print axioms` to ban `sorryAx`/`native_decide`/custom axioms, links cleanly via **build-time `.s` substitution** (Footnote 5 — preserving macOS Hardened Runtime, Code Signing & Notarization), and gates performance with **Footnote 9's paired 11-run alternating A/B vs. A/A control spread test** (`(median_speedup - 1.0) > 2 × control_spread`).
- For x86-64 native targets, routes cleanly to **Alive2 (`alive-tv`)** and Lean 4 **`bv_decide`** instead of fabricating unsound x86-64 ISA semantics.

### 5. Foundational RL Overoptimization, Goodhart's Law, Verbal RL & Multi-Fidelity Bandits

- **Reward Overoptimization & Goodhart's Law:** Leo Gao, John Schulman, Jacob Hilton, *"Scaling Laws for Reward Model Overoptimization"* (ICML 2023); Joar Skalse, Nikolaus H. R. Howe, Dmitrii Krasheninnikov, David Krueger, *"Defining and Characterizing Reward Hacking"* (NeurIPS 2022); Jacek Karwowski, Oliver Hayman, Xingjian Bai, Klaus Kiendlhofer, Charlie Griffin, Joar Skalse, *"Goodhart's Law in Reinforcement Learning"* (ICLR 2024).
- **Verbal RL & Test-Time Evolution:** Noah Shinn, Federico Cassano, Ashwin Gopinath, Karthik Narasimhan, Shunyu Yao, *"Reflexion: Language Agents with Verbal Reinforcement Learning"* (NeurIPS 2023); Mert Yuksekgonul et al., *"Optimizing generative AI by backpropagating language model feedback"* (TextGrad, *Nature* 2025); Wang et al., *"ThetaEvolve: Test-Time Learning on Open Problems"* (ICML 2026).
- **Multi-Fidelity Bandits, Rank Statistics & Speedup Bounds:** Kirthevasan Kandasamy, Gautam Dasarathy, Junier Oliva, Jeff Schneider, Barnabás Póczos, *"Gaussian Process Bandit Optimisation with Multi-Fidelity Evaluations"* (NeurIPS 2016); Lisha Li, Kevin Jamieson, Giulia DeSalvo, Afshin Rostamizadeh, Ameet Talwalkar, *"Hyperband: A Novel Bandit-Based Approach to Hyperparameter Optimization"* (JMLR 2018); Maurice G. Kendall, *"A New Measure of Rank Correlation"* (*Biometrika*, 1938); Gene M. Amdahl, *"Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities"* (AFIPS 1967).

---

## Repository Structure

```text
antigravity-optimizer/
├── SKILL.md                                 # Standalone headless /optimizer Antigravity skill
├── README.md                                # Documentation, CLI reference & research foundations
├── NOTICE                                   # Academic, open-source & upstream attributions
├── LICENSE                                  # MIT License
├── agents/
│   └── opt-benchmark-architect.md           # Specialist User-Wait & Loading-Screen Benchmark Architect (model: inherit)
├── references/
│   ├── benchmark-architect.md               # Phase 0 User-Wait & Loading-Screen Audit + GitHub package standards
│   ├── platform-macos.md                    # macOS Desktop profiling, parity & opt-in Lean 4 Arm64 playbook
│   ├── platform-windows.md                  # Windows Desktop profiling, parity & Alive2/Arm64 playbook
│   ├── platform-ios.md                      # iOS / iPadOS ProMotion, Jetsam & Metal/ANE playbook
│   ├── platform-web.md                      # Web / SPA / PWA Core Web Vitals, bundle & Playwright parity playbook
│   ├── platform-backend.md                  # Backend / API / CLI / Linux latency, SQL & cloud-spend playbook
│   └── rl-workloads-playbook.md             # ML / RL & stochastic multi-seed workload playbook
└── scripts/
    ├── install.mjs                          # Zero-dependency global & project-local skill + agent installer
    ├── dd_campaign.py                       # DuoDiscover RL campaign engine, verify-iteration receipts & gates
    ├── lean_asm_gate.py                     # Opt-in Lean 4 kernel-checked Arm64 proof & 11-run A/B gate
    ├── lean_arm64/Arm64Semantics.lean       # Built-in Lean 4 Arm64 semantics harness
    ├── test_dd_campaign.py                  # Unit tests for campaign engine, receipts, lock & fidelity gates
    └── test_lean_asm_gate.py                # Unit tests for Arm64 extraction, security, Lean proof & A/B gate
```

---

## Companion GUI Plugin, Credits & License

- **Companion Visual Suite:** Looking for a native interactive GUI workflow across the 4-tool suite (**Feature Builder**, **Optimizer**, **Error Checker**, and **Security Audit**)? See [**Builder Suite for Google Antigravity**](https://github.com/wildwoodai/Builder-Suite-for-Google-Antigravity).
- **Attributions & Sources:** Full academic, open-source, and research attributions are documented in [NOTICE](./NOTICE).
- **License:** Released under the [MIT License](./LICENSE) © 2026 Wildwood AI.
