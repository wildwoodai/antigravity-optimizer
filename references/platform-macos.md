# macOS Desktop RL Optimization (`optimizer` · macOS Playbook)

Specialized macOS desktop optimization playbook for Antigravity **`/optimizer`** ([SKILL.md](../SKILL.md)) covering AppKit, SwiftUI macOS, Mac Catalyst, .NET/Uno/Avalonia, Electron/Tauri, native C/C++/Rust/Swift, plus Metal/VideoToolbox for media & graphics apps, running with strict model inheritance (`Model: "inherit"`).

> **Hard Guarantees:**
> 1. **Strict Model Lock (`Model: "inherit"`):** Never silently downgrade or switch models across subagents, `/swarm`, or `/teamwork` roles.
> 2. **Mandatory Phase 00A/00B Deep Codebase Survey + Deep External Research FIRST:** Study the entire scoped macOS codebase, then conduct deep external research (`search_web` + official Apple/framework/compiler docs & papers) and run `dd_campaign.py record-research` BEFORE `record-discovery`.
> 3. **Lossless Visual & Output Quality by Default:** Never drop frames, downscale resolution/Retina backing scale, disable HDR/EDR/color-space fidelity, or degrade exported media without explicit user opt-in.
> 4. **Zero macOS App/UI Regressions:** Menus, `Cmd` shortcuts, multi-window `NSDocument` lifecycles, sheets, resize/fullscreen transitions, and surrounding features must work identically.
> 5. **Assembly Tier is Explicitly Opt-In:** Never spend additional time/tokens on Lean 4 Arm64 assembly proofs unless the user explicitly enables the add-on.

---

## 1. Headless Engine & Playbooks

All scripts live in the installed skill directory (`OPT_DIR="$HOME/.gemini/config/skills/optimizer/scripts"`, or `.agents/skills/optimizer/scripts` for project-local installs):
- Campaign CLI: `"$OPT_DIR/dd_campaign.py"` (pass `--platform macos`; run `schema record-research` and `schema record-discovery` for exact JSON templates)
- Lean 4 Assembly Gate (Opt-In Native Binaries Only): `"$OPT_DIR/lean_asm_gate.py"` (`probe-env`, `scan-asm`, `check-eligibility`, `check-security`, `verify-proof`, `ab-benchmark`)
- Companion Playbooks: [discovery-and-budgeting.md](./discovery-and-budgeting.md), [regression-parity-and-repair.md](./regression-parity-and-repair.md), [roles-and-prompts.md](./roles-and-prompts.md), [lean-arm64-equivalence.md](./lean-arm64-equivalence.md), [macos-desktop-integration.md](./macos-desktop-integration.md)

---

## 2. Stage 1 (Phase 00A → 00B → 00C) — Full Codebase Study, Deep Research & Scope Selection *(NO BUDGET COMMITTED YET)*

1. **Phase 00A — Exhaustive macOS Codebase Survey:**
   - **`codebase`:** Cold/warm launch time (`os_signpost`), UI interaction & scroll responsiveness (`CVDisplayLink` / `CAMetalDisplayLink`), file-open/save/search/indexing latency (`ms`), parser/serializer/codec throughput, Swift/C++/Rust/.NET/Electron hot paths (and sustained render/video FPS for graphics/media apps).
   - **`internal-resource`:** Unified Memory / RAM spikes (`vmmap` / `footprint`), CPU/thermal/wattage draw (`powermetrics` / `sample`), disk read/write amplification, MainActor/thread lock contention (and Metal GPU pass time & shader stalls for GPU-heavy apps).
   - **`external-provider`:** Paid external AI/cloud API spend, redundant iCloud/S3/GCS transfers, uncached network calls, polling loops.
2. **Phase 00B — Mandatory Very Deep macOS Optimization Research (`record-research`):**
   - Use `search_web` (and parallel read-only `research` subagents with `Model: "inherit"` on large codebases) to research the **exact stack & bottlenecks** mapped in Phase 00A:
     - Apple Developer / WWDC optimization docs (`os_signpost`, SwiftUI/AppKit diffing & lazy loading, `Accelerate`/`vDSP`/NEON, unified memory zero-copy — plus `MTLHeap`/`CVMetalTextureCache`/`VTDecompressionSession` for GPU/media apps).
     - Framework/runtime-specific lossless wins (e.g., Swift 6 ownership/noncopyable/LTO, .NET Dynamic PGO/NativeAOT, Uno/Avalonia Skia backend, Rust SIMD/rayon, Electron/Tauri IPC & bundle trimming).
     - Hardware roofline ceilings on Apple Silicon & Intel macOS, plus pitfalls/lossy tricks to reject.
   - Persist `research_dossier.json` via `"$OPT_DIR/dd_campaign.py" record-research --campaign-dir "$CAMPAIGN_DIR" --platform macos --scope <entire-app|task-area> --codebase-survey @survey.json --research-findings @findings.json --rejected-ideas @rejected.json`.
3. **Fast Pure-CPU Arm64 Assembly Probe *(Defer Heavy `-O3 -S` Compilation Until User Opts In!)*:**
   - Run ONLY `lean_asm_gate.py probe-env` plus fast source/profile candidate listing (do **NOT** spend multiple turns manually compiling `-O3 -S` and slicing mangled symbols in Stage 1 while Assembly is OFF by default; if a `.s` file already exists, run 1-command `lean_asm_gate.py scan-asm --asm-file <FILE> --demangle`).
   - **Structured Toolchain Status:** Pass `"toolchain_ready": false`, `"prerequisites_missing": ["lean", "lake"]`, and `"install_hint"` in `--assembly-addon` whenever `probe-env` reports `ready_for_lean_arm64: false`.
   - Run `"$OPT_DIR/dd_campaign.py" record-discovery --campaign-dir "$CAMPAIGN_DIR" --platform macos --items @items.json --options @options.json --assembly-addon '<JSON>'` (linking every item's `research_refs` & `researched_mechanisms`).
4. **Present Research Dossier & Target Selection Table in Chat:**
   - Render the Research Dossier summary and Target Selection table (including `criteria_impacts` and `tradeoff_options`) in chat.
   - **Do NOT ask the user to confirm a time budget or launch RL optimization yet!** Wait for the user to confirm which targets & trade-off choices to benchmark.

---

## 3. Stage 2 & 3 (Phase 0, 0.5 & 0.75) — Baselines, Per-Project ROI Forecast & Budget Confirmation

1. **Run Untouched $x_0$ Baselines ONLY on User-Selected Options:**
   - Track progress via `dd_campaign.py baseline-progress --campaign-dir "$CAMPAIGN_DIR" --status running --completed 0 --total <N> --current-project <id> --message "..."`.
   - **Unit & Integration Tests ($C_{\text{unit}}$):** `swift test` / `xcodebuild test` / `cargo test` / `ctest`.
   - **Surrounding macOS Features ($I_{\text{func}}$):** File open/save/export, `NSDocument` multi-window, undo/redo, preferences, sandbox bookmarks, CLI/IPC helpers.
   - **macOS UI & Visual Parity ($I_{\text{UI}}$):** macOS XCUITest / AX checks + menu/`Cmd`-shortcut/sheet/resize checks (plus continuous frame/temporal glitch verification for video/canvas/3D apps).
   - **Lossless Output Quality ($I_{\text{qual}}$):** Bit-exact rendered frame SHA-256 hashes (or lossless PSNR/SSIM + exact color-space/HDR metadata) & exported artifact checksums.
   - **Signing Integrity:** Verify `codesign --verify --deep --strict` on the baseline app bundle.
   - **Statistical Repeat Count:** Run **≥ 4 baseline repeats** when an eval finishes in `< 30s` (or ≥ 2 for slow multi-minute suites) so `df ≥ 3` avoids `15.95×` noise-floor inflation.
2. **Publish Per-Project Measured ROI Comparison & Modest vs. Ambitious Goals:**
   - Run `dd_campaign.py set-goals --project-forecasts '<JSON>' ...` and present in chat:
     - The side-by-side **Measured Baselines & Expected Lossless ROI Table** (explicitly marking already-saturated items `Skip`)
     - Calibrated **Modest Goal** vs. **Ambitious Goal** comparison (wall-clock hours, fleet size, quota estimates, optional **Pilot 1 Top Target First**)
     - A brief plain-English **Assembly-Level Optimization Explainer** (what it does, why Lean 4 prevents silent breakage, and why it stays OFF unless opted in)
3. **Confirm Budget & Launch RL Optimization (ONLY After Reviewing Baselines & ROI):**
   - Wait for the user to confirm target scope, Modest/Ambitious/Custom goal (`dd_campaign.py select-goal`), optional Hard Caps, and whether to keep Assembly OFF (default) or opt in. Only after confirmation freeze `contract.json` via `dd_campaign.py init` and launch RL search (using Mode A `/teamwork` or Mode B `/swarm`/self-hosted fleet).

---

## 4. Phase 1–4 — DuoDiscover RL Loop, Repair Loop & Opt-In Lean 4 Arm64 Assembly Pass

1. **Standard DuoDiscover + Teamwork RL Search (Phases 1–3):**
   - Execute full [core protocol](../SKILL.md) (co-discovered yardsticks, Eq. 1 fidelity testing, L1–L4 escalation, Keep-Gains-Fix-Regressions repair loop, and `dd_campaign.py document-win` summaries).
2. **Opt-In Lean 4 Arm64 Assembly Pass *(Native compiled executables ONLY, if user explicitly enabled `assembly_addon` and approved the extra budget!)*:**
   - Read [lean-arm64-equivalence.md](./lean-arm64-equivalence.md) and [macos-desktop-integration.md](./macos-desktop-integration.md).
   - For each eligible pure-CPU Arm64 hot function:
     1. Rewrite the function in faster Arm64 assembly (e.g., hardware `crc32x`, register-resident pointers with original-code fallback, wide loads within original bounds).
     2. Prove **Lean 4 kernel-checked observational equivalence** ($\forall s.\; s \Downarrow_O t_1 \implies \exists t_2.\; s \Downarrow_R t_2 \land t_1 \approx t_2$) — 100% mathematically guaranteeing zero visual/output degradation!
     3. Run `lean_asm_gate.py check-security` (PAC `paciasp`/`autiasp`/`retab`, BTI, zero writes below `sp`, optional `--constant-time`) and `lean_asm_gate.py verify-proof --run-kernel` (zero `sorry`/`axiom`, exact byte match).
     4. Link via **macOS build-time `.s` substitution** (gated by `__aarch64__`, never runtime binary patching!) so Hardened Runtime, `lipo` universal binaries, `codesign --verify --deep --strict`, and Apple Notarization remain 100% intact.
     5. Re-extract linked bytes from the final binary, re-verify with `verify-proof`, and confirm real speedup via `lean_asm_gate.py ab-benchmark --runs 11` (`gain > 2 × control_spread`).
3. **Phase 4 Victory Auditor Gate:**
   - Re-run tests, benchmarks ($\ge 2\text{–}3\times$ for Student-$t$ LCB), surrounding macOS features, macOS UI parity checks, lossless output-quality hashes, `codesign --verify --deep --strict`, and `dd_campaign.py victory-check` before publishing.
