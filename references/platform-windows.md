# Windows Desktop RL Optimization (`optimizer` · Windows Playbook)

Specialized Windows desktop optimization playbook for Antigravity **`/optimizer`** ([SKILL.md](../SKILL.md)) covering WinUI 3, WPF, WinForms, Win32/C++/Rust, .NET, Windows Electron/Tauri, plus Direct3D/DX12 for graphics & media apps, running with strict model inheritance (`Model: "inherit"`).

> **Hard Guarantees:**
> 1. **Strict Model Lock (`Model: "inherit"`):** Never silently downgrade or switch models across subagents, `/swarm`, or `/teamwork` roles.
> 2. **Mandatory Phase 00A/00B Deep Codebase Survey + Deep External Research FIRST:** Study the entire scoped Windows codebase, then conduct deep external research (`search_web` + Microsoft/DX12/.NET/LLVM docs & benchmarks) and run `dd_campaign.py record-research` BEFORE `record-discovery`.
> 3. **Lossless Visual & Output Quality by Default:** Never degrade rendered visual quality, frame accuracy, color/HDR output, DPI sharpness, or exported files without explicit user opt-in.
> 4. **Zero Windows App/UI Regressions:** High-DPI scaling (`100%/125%/150%/200%`), DispatcherQueue/STA responsiveness, modal z-order, Win32 file locking (`ERROR_SHARING_VIOLATION`), and surrounding features must work identically.
> 5. **Assembly / Low-Level Verification Tier is Explicitly Opt-In:** Never spend additional time/tokens on assembly-level formal verification unless the user explicitly enables the add-on.

---

## 1. Headless Engine & Playbooks

All scripts live in the installed skill directory (`OPT_DIR="$HOME/.gemini/config/skills/optimizer/scripts"`, or `.agents/skills/optimizer/scripts` for project-local installs):
- Campaign CLI: `"$OPT_DIR/dd_campaign.py"` (pass `--platform windows`; run `schema record-research` and `schema record-discovery` for exact JSON templates)
- Assembly / Timing Gate (Opt-In Native Binaries Only): `"$OPT_DIR/lean_asm_gate.py"` (`probe-env`, `scan-asm`, `check-eligibility`, `check-security`, `verify-proof`, `ab-benchmark`)
- Companion Playbooks: [discovery-and-budgeting.md](./discovery-and-budgeting.md), [regression-parity-and-repair.md](./regression-parity-and-repair.md), [roles-and-prompts.md](./roles-and-prompts.md), [lean-arm64-equivalence.md](./lean-arm64-equivalence.md), [macos-desktop-integration.md](./macos-desktop-integration.md)

---

## 2. Stage 1 (Phase 00A → 00B → 00C) — Full Codebase Study, Deep Research & Scope Selection *(NO BUDGET COMMITTED YET)*

1. **Phase 00A — Exhaustive Windows Codebase Survey:**
   - **`codebase`:** Cold/warm app launch (MSIX / Win32 / .NET AOT), UI responsiveness & frame pacing (`ms`/frame), file-open/save/query latency, native C++/Rust/C# hot paths, IPC/serialization overhead (and DXGI/D3D12/MediaFoundation FPS for graphics/media apps).
   - **`internal-resource`:** Working-set RAM spikes, CPU utilization & DispatcherQueue UI-thread blocking (PerfView / ETW / `wpr`), NTFS file I/O & handle contention (and DXGI VRAM / PIX GPU timings for GPU-heavy apps).
   - **`external-provider`:** Paid external AI/cloud API spend, Azure/AWS/GCS egress & DB reads, uncached polling/retries.
2. **Phase 00B — Mandatory Very Deep Windows Optimization Research (`record-research`):**
   - Use `search_web` (and parallel read-only `research` subagents with `Model: "inherit"`) to deeply research the **exact Windows stack & bottlenecks** from Phase 00A: .NET Dynamic PGO / `Span<T>` / `Vector256`/`Vector512` / NativeAOT, MSVC/Clang-CL LTO/PGO, WinUI 3 / WPF layout virtualization, NTFS async overlapped I/O, and (for graphics/media apps) DXGI flip-model & D3D12 descriptor/heap pooling.
   - Persist `research_dossier.json` via `"$OPT_DIR/dd_campaign.py" record-research --campaign-dir "$CAMPAIGN_DIR" --platform windows --scope <entire-app|task-area> --codebase-survey @survey.json --research-findings @findings.json --rejected-ideas @rejected.json`.
3. **Fast Low-Level / Assembly Tier Probe *(Defer Heavy Disassembly Until User Opts In!)*:**
   - Run ONLY `lean_asm_gate.py probe-env` to detect **Windows ARM64 (Snapdragon X / ARM64EC)** vs. **Windows x86-64 (Intel/AMD)** (and use 1-command `lean_asm_gate.py scan-asm` only if an ARM64 `.s` file already exists):
     - **Windows ARM64:** Full **Lean 4 Arm64 kernel-checked observational equivalence** + Clang-CL/MSVC build-time `.s` substitution.
     - **Windows x86-64:** Route to **LLVM-IR / Clang-CL + Alive2 (`alive-tv`) translation validation + Lean 4 `bv_decide`** on pure straight-line/AVX2/bit-manipulation kernels.
   - Run `"$OPT_DIR/dd_campaign.py" record-discovery --campaign-dir "$CAMPAIGN_DIR" --platform windows --items @items.json --options @options.json --assembly-addon '<JSON>'` (linking every item's `research_refs` & `researched_mechanisms`).
4. **Present Research Dossier & Target Selection Table in Chat:**
   - Render the Research Dossier summary and Target Selection table (including `criteria_impacts` and `tradeoff_options`) in chat.
   - **Do NOT ask for budget or RL launch confirmation yet!** Wait for the user to confirm which targets & trade-off choices to benchmark.

---

## 3. Stage 2 & 3 (Phase 0, 0.5 & 0.75) — Baselines, Per-Project ROI Forecast & Budget Confirmation

1. **Run Untouched $x_0$ Baselines ONLY on User-Selected Options:**
   - Track progress via `dd_campaign.py baseline-progress --campaign-dir "$CAMPAIGN_DIR" --status running ...`.
   - **Unit & Integration Tests ($C_{\text{unit}}$):** `dotnet test` / `ctest` / `cargo test` / MSBuild test suite.
   - **Surrounding Windows Features ($I_{\text{func}}$):** File open/save/export without `ERROR_SHARING_VIOLATION` lock leaks, MSIX packaging/registry/AppData persistence, shortcuts, tray/menu actions.
   - **Windows UI & Visual Parity ($I_{\text{UI}}$):** FlaUI UIA3 automated UI flows + multi-DPI (`100%/150%`) layout checks + modal z-order & focus restoration (plus continuous frame/temporal glitch checks for graphics/media apps).
   - **Lossless Output Quality ($I_{\text{qual}}$):** Bit-exact rendered frame/output hashes or strict lossless visual/audio/data parity.
   - **Statistical Repeat Count:** Run **≥ 4 baseline repeats** for `< 30s` evals (or ≥ 2 for slow suites) so `df ≥ 3` avoids `15.95×` noise-floor blowup.
2. **Publish Per-Project Measured ROI Comparison & Modest vs. Ambitious Goals:**
   - Run `dd_campaign.py set-goals --project-forecasts '<JSON>' ...` and present in chat:
     - The side-by-side **Measured Baselines & Expected Lossless ROI Table** (explicitly flagging low-ROI targets `Skip`)
     - Calibrated **Modest Goal** vs. **Ambitious Goal** comparison (wall-clock hours, fleet size, quota estimates, optional **Pilot 1 Top Target First**)
     - A brief plain-English **Assembly-Level Optimization Explainer** (OFF by default)
3. **Confirm Budget & Launch RL Optimization (ONLY After Reviewing Baselines & ROI):**
   - Wait for user confirmation of target scope, Modest/Ambitious/Custom goal (`dd_campaign.py select-goal`), optional Hard Caps, and opt-in Assembly policy before freezing `contract.json` via `dd_campaign.py init` and launching RL search (via Mode A `/teamwork` or Mode B `/swarm`/self-hosted fleet).

---

## 4. Phase 1–4 — DuoDiscover RL Loop, Repair Loop & Opt-In Assembly Tier

1. **Standard DuoDiscover + Teamwork RL Search (Phases 1–3):**
   - Execute full [core protocol](../SKILL.md) (co-discovered yardsticks, Eq. 1 fidelity testing, L1–L4 escalation, Keep-Gains-Fix-Regressions repair loop, and `dd_campaign.py document-win` summaries).
2. **Opt-In Assembly / Low-Level Verification Pass *(Native compiled executables ONLY, if user explicitly enabled `assembly_addon` and approved extra budget!)*:**
   - Read [lean-arm64-equivalence.md](./lean-arm64-equivalence.md) and [macos-desktop-integration.md](./macos-desktop-integration.md) (§3 Windows/x86-64).
   - **On Windows ARM64:** Rewrite eligible pure-CPU Arm64 function → prove Lean 4 kernel equivalence → run `lean_asm_gate.py check-security` & `verify-proof --run-kernel` → build-time `.s` link (preserving Authenticode signing) → confirm speedup via `lean_asm_gate.py ab-benchmark --runs 11` (`gain > 2 × control_spread`).
   - **On Windows x86-64:** Optimize hot pure-CPU C/C++/Rust/AVX2 kernel → formally verify equivalence via **`alive-tv` (LLVM-IR Alive2)** and/or **Lean 4 `bv_decide`** → confirm speedup via `lean_asm_gate.py ab-benchmark --runs 11` (`gain > 2 × control_spread`).
3. **Phase 4 Victory Auditor Gate:**
   - Re-run tests, benchmarks ($\ge 2\text{–}3\times$ for Student-$t$ LCB), surrounding Windows features, FlaUI/DPI UI parity, lossless output-quality checks, and `dd_campaign.py victory-check` before publishing.
