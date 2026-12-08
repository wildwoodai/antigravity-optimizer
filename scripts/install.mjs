#!/usr/bin/env node
/**
 * Zero-dependency Node ESM installer for Antigravity Optimizer (/optimizer).
 *
 * Usage:
 *   node scripts/install.mjs                  # Installs globally to ~/.gemini/config/skills/optimizer
 *   node scripts/install.mjs --global         # Same as default
 *   node scripts/install.mjs --project <dir>  # Installs into <dir>/.agents/skills/optimizer
 *   node scripts/install.mjs --help
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const EXCLUDED_NAMES = new Set([
  ".git",
  "__pycache__",
  ".optimizer",
  ".duodiscover",
  ".DS_Store",
  "node_modules",
  ".qa",
  ".adherence",
  ".security-audit",
]);

function printHelp() {
  console.log(`Antigravity Optimizer (/optimizer) Installer

Usage:
  node scripts/install.mjs [options]

Options:
  --global            Install globally to ~/.gemini/config/skills/optimizer (default)
  --project <dir>     Install into <dir>/.agents/skills/optimizer for a single project/team
  -h, --help          Show this help message
`);
}

function parseArgs(argv) {
  let mode = "global";
  let projectDir = null;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      printHelp();
      process.exit(0);
    } else if (arg === "--global") {
      mode = "global";
      projectDir = null;
    } else if (arg === "--project") {
      const next = argv[i + 1];
      if (!next || next.startsWith("-")) {
        console.error("Error: --project requires a directory path.");
        process.exit(2);
      }
      mode = "project";
      projectDir = path.resolve(next);
      i += 1;
    } else if (arg.startsWith("--project=")) {
      const val = arg.slice("--project=".length);
      if (!val) {
        console.error("Error: --project= requires a non-empty directory path.");
        process.exit(2);
      }
      mode = "project";
      projectDir = path.resolve(val);
    } else {
      console.error(`Error: Unknown option '${arg}'. Run with --help for usage.`);
      process.exit(2);
    }
  }

  return { mode, projectDir };
}

function shouldExclude(name) {
  if (EXCLUDED_NAMES.has(name)) return true;
  if (name.endsWith(".pyc") || name.endsWith(".pyo") || name.endsWith(".tmp")) {
    return true;
  }
  return false;
}

function copyTree(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  let fileCount = 0;

  for (const entry of entries) {
    if (shouldExclude(entry.name)) continue;

    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);

    if (entry.isDirectory()) {
      fileCount += copyTree(srcPath, dstPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
      const stat = fs.statSync(srcPath);
      fs.chmodSync(dstPath, stat.mode);
      fileCount += 1;
    } else if (entry.isSymbolicLink()) {
      const linkTarget = fs.readlinkSync(srcPath);
      fs.symlinkSync(linkTarget, dstPath);
      fileCount += 1;
    }
  }

  return fileCount;
}

function main() {
  const { mode, projectDir } = parseArgs(process.argv.slice(2));

  const targetDir =
    mode === "project"
      ? path.join(projectDir, ".agents", "skills", "optimizer")
      : path.join(os.homedir(), ".gemini", "config", "skills", "optimizer");

  // Guard against installing the repo directly on top of itself
  const resolvedSrc = fs.realpathSync(REPO_ROOT);
  if (fs.existsSync(targetDir)) {
    const resolvedDst = fs.realpathSync(targetDir);
    if (resolvedSrc === resolvedDst) {
      console.log(`Optimizer skill is already located at ${targetDir}.`);
      console.log("\nActivation in Google Antigravity:");
      console.log("  1. Run /skills reload");
      console.log("  2. Invoke /optimizer in any workspace");
      return;
    }
    fs.rmSync(targetDir, { recursive: true, force: true });
  }

  // Ensure SKILL.md exists in source before copying
  if (!fs.existsSync(path.join(REPO_ROOT, "SKILL.md"))) {
    console.error(`Error: SKILL.md not found in ${REPO_ROOT}.`);
    process.exit(1);
  }

  const copied = copyTree(REPO_ROOT, targetDir);

  console.log(`Installed Antigravity Optimizer (/optimizer) (${copied} files)`);
  console.log(`  Scope:       ${mode === "project" ? `project (${projectDir})` : "global"}`);
  console.log(`  Destination: ${targetDir}`);
  console.log(`  CLI Engine:  ${path.join(targetDir, "scripts", "dd_campaign.py")}`);
  console.log("");
  console.log("Next steps in Google Antigravity:");
  console.log("  1. Run /skills reload");
  console.log("  2. Run /optimizer in your project chat");
  console.log("");
  console.log("Optional CLI check:");
  console.log(`  python3 "${path.join(targetDir, "scripts", "dd_campaign.py")}" --help`);
}

main();
