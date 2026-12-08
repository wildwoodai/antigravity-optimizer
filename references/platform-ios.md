# iOS & iPadOS RL Optimization (`optimizer` · iOS Playbook)

Specialized iOS and iPadOS optimization playbook for Antigravity **`/optimizer`** ([SKILL.md](../SKILL.md)) covering SwiftUI, UIKit, Metal, AVFoundation, and CoreML/ANE, running with strict model inheritance (`Model: "inherit"`).

> **Hard Guarantees:**
> 1. **Strict Model Lock (`Model: "inherit"`):** Never silently downgrade or switch models across subagents, `/swarm`, or `/teamwork` roles.
> 2. **Mandatory Phase 00A/00B Deep Codebase Survey + Deep External Research FIRST:** Study the entire scoped iOS codebase, then conduct deep external research (`search_web` + Apple WWDC/SwiftUI/Metal/CoreML/Jetsam docs) and run `dd_campaign.py record-research` BEFORE `record-discovery`.
> 3. **Lossless Visual & Output Quality by Default:** Never degrade rendered media, Retina resolution, HDR/Display P3 accuracy, animation smoothness, or exported outputs without explicit user opt-in.
> 4. **Zero iOS UI, Touch & Lifecycle Regressions:** Multi-touch gestures, `@MainActor` responsiveness, navigation stacks/modals, Dynamic Type, Dark Mode, Split View/rotation, and background/Jetsam state restoration must work identically.

---

## 1. Headless Engine & Playbooks

All scripts live in the installed skill directory (`OPT_DIR="$HOME/.gemini/config/skills/optimizer/scripts"`, or `.agents/skills/optimizer/scripts` for project-local installs):
- Campaign CLI: `"$OPT_DIR/dd_campaign.py"` (pass `--platform ios`; run `schema record-research` and `schema record-discovery` for exact JSON templates)
- Companion Playbooks: [discovery-and-budgeting.md](./discovery-and-budgeting.md), [regression-parity-and-repair.md](./regression-parity-and-repair.md), [roles-and-prompts.md](./roles-and-prompts.md)

---

## 2. Stage 1 (Phase 00A → 00B → 00C) — Full Codebase Study, Deep Research & Scope Selection *(NO BUDGET COMMITTED YET)*

1. **Phase 00A — Exhaustive iOS/iPadOS Codebase Survey:**
   - **`codebase`:** Scroll/playback FPS & hitch rate (`ms/s` on 60/120 Hz ProMotion via `CADisplayLink` / Instruments Animation Hitches), cold & warm app launch latency (`ms` via `OSSignposter` / XCTMetric), SwiftUI view diffing/re-render storms, CoreData/SwiftData/SQLite query latency, AVFoundation/Metal pipeline latency, CoreML/ANE inference time.
   - **`internal-resource`:** Peak physical memory footprint vs. **Jetsam kill limit** (`XCTMemoryMetric` / `phys_footprint`), GPU/Metal utilization, battery & thermal state (`ProcessInfo.thermalState`), disk I/O & IPA download/install binary size (`MB`).
   - **`external-provider`:** Paid backend/AI API token spend, redundant cellular/Wi-Fi payload egress, uncached image/media fetches, background refresh polling.
2. **Phase 00B — Mandatory Very Deep iOS Optimization Research (`record-research`):**
   - Use `search_web` (and parallel read-only `research` subagents with `Model: "inherit"`) to deeply research the **exact iOS stack & bottlenecks** found in Phase 00A: Apple WWDC Animation Hitches / `CADisplayLink` 120Hz budgeting, SwiftUI `@Observable` / view identity / `EquatableView` diff reduction, `ImageIO` downsampling without visual loss, Metal TBDR memoryless render targets, CoreML/ANE compute units, and Jetsam physical footprint limits.
   - Persist `research_dossier.json` via `"$OPT_DIR/dd_campaign.py" record-research --campaign-dir "$CAMPAIGN_DIR" --platform ios --scope <entire-app|task-area> --codebase-survey @survey.json --research-findings @findings.json --rejected-ideas @rejected.json`.
3. **Phase 00C — Register Evidence-Backed Catalog & Present Target Menu in Chat:**
   - Use a git-clean `--campaign-dir` (scratch/temp or `.git/info/exclude`).
   - Run `"$OPT_DIR/dd_campaign.py" record-discovery --campaign-dir "$CAMPAIGN_DIR" --platform ios --items @items.json --options @options.json` (each item citing `research_refs` + `researched_mechanisms`).
   - Present the Research Dossier summary and Target Selection table in chat. **Do NOT ask for budget or RL launch confirmation yet!** Wait for the user to confirm which targets & trade-off choices to benchmark.

---

## 3. Stage 2 & 3 (Phase 0, 0.5 & 0.75) — Baselines, Per-Project ROI Forecast & Budget Confirmation

1. **Run Untouched $x_0$ Baselines ONLY on User-Selected Options:**
   - Track progress via `dd_campaign.py baseline-progress --campaign-dir "$CAMPAIGN_DIR" --status running ...`.
   - **Unit & Performance Tests ($C_{\text{unit}}$):** `swift test` / `xcodebuild test` (`XCTMetric`: `XCTClockMetric`, `XCTMemoryMetric`, `XCTCPUMetric`, `XCTOSSignpostMetric`).
   - **Surrounding iOS Features ($I_{\text{func}}$):** Offline caching, Keychain/UserDefaults/SwiftData persistence, push/deep-link routing, share/export extensions, background/Jetsam kill state restoration (`simctl terminate` + relaunch).
   - **iOS UI & Visual Parity ($I_{\text{UI}}$):** XCUITest flows on iOS Simulator (`simctl`) capturing baseline screenshots across iPhone + iPad orientations, Light/Dark Mode, Dynamic Type accessibility sizes, multi-touch/scroll/modal/sheet interactions, and zero `@MainActor` runtime warnings/crashes.
   - **Lossless Output Quality ($I_{\text{qual}}$):** Bit-exact rendered frames/exports, lossless image/audio fidelity, Display P3/HDR integrity.
   - **Statistical Repeat Count:** Run **≥ 4 baseline repeats** for `< 30s` evals (or ≥ 2 for slow Simulator suites) so `df ≥ 3` avoids `15.95×` noise-floor blowup.
2. **Publish Per-Project Measured ROI Comparison & Modest vs. Ambitious Goals:**
   - Run `dd_campaign.py set-goals --project-forecasts '<JSON>' ...` and present the Measured Baselines & Expected Lossless ROI Table (with `Skip` flags on low-ROI items) plus calibrated Modest vs. Ambitious comparison and optional Pilot 1 Top Target First in chat.
3. **Confirm Budget & Launch RL Optimization (ONLY After Reviewing Baselines & ROI):**
   - Wait for user confirmation (`dd_campaign.py select-goal`, optional Hard Caps, lossless policy) before freezing `contract.json` via `dd_campaign.py init` and launching RL search (Mode A `/teamwork` or Mode B `/swarm`/self-hosted fleet).

---

## 4. Phase 1–4 — DuoDiscover RL Loop, Repair Loop & Victory Gate

1. **Fast Inner Loop Yardsticks:** Prefer Tier-1 SwiftPM microbenchmarks (`profiling-harness` / `reduced-inputs` / `filtered-tests`) running in seconds before spending full `xcodebuild` Simulator/device true evaluations.
2. **Five-Stage Clean-Room Gate & Keep-Gains-Fix-Regressions Repair Loop:**
   - Enforce `C_unit ∧ I_func ∧ I_UI ∧ I_qual ∧ A_cleanroom` on every true evaluation (`record-eval`).
   - Salvage high-gain lossless candidates that trigger SwiftUI layout/gesture/modal regressions via the bounded Regression-Repair Worker (max 3 attempts), or quarantine if unrepairable.
   - Record crisp `"What Changed & Why"` win records via `dd_campaign.py document-win`.
3. **Phase 4 Victory Auditor Gate:**
   - Re-run full XCTest + XCUITest + Simulator visual/restoration checks + repeated benchmark runs ($\ge 2\text{–}3\times$ for Student-$t$ LCB) + `dd_campaign.py victory-check` before publishing. *(Note: if profiling uncovers a pure CPU C/Rust/Swift Arm64 loop inside a compiled native binary, the user may optionally invoke the Lean 4 Arm64 equivalence flow from [lean-arm64-equivalence.md](./lean-arm64-equivalence.md) with explicit budget approval.)*
