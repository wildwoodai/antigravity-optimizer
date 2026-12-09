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
const SKILL_NAME = "optimizer";
const AGENT_FILES = ["opt-benchmark-architect.md"];

const EXCLUDED_NAMES = new Set([
  ".agents",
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

Installs BOTH the standalone optimizer skill AND its specialist Benchmark Architect
subagent (opt-benchmark-architect).

Usage:
  node scripts/install.mjs [options]

Options:
  --global            Install globally to ~/.gemini/config/skills/optimizer
                      and ~/.gemini/config/agents/ (default)
  --project <dir>     Install into <dir>/.agents/skills/optimizer
                      and <dir>/.agents/agents/ for a single project/team
  -h, --help          Show this help message
`);
}

function parseArgs(argv) {
  let mode = "global";
  let projectDir = null;
  let sawGlobal = false;
  let sawProject = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      printHelp();
      process.exit(0);
    } else if (arg === "--global") {
      sawGlobal = true;
      mode = "global";
      projectDir = null;
    } else if (arg === "--project") {
      const next = argv[i + 1];
      if (!next || next.startsWith("-")) {
        console.error("Error: --project requires a directory path.");
        process.exit(2);
      }
      sawProject = true;
      mode = "project";
      projectDir = path.resolve(next);
      i += 1;
    } else if (arg.startsWith("--project=")) {
      const val = arg.slice("--project=".length);
      if (!val) {
        console.error("Error: --project= requires a non-empty directory path.");
        process.exit(2);
      }
      sawProject = true;
      mode = "project";
      projectDir = path.resolve(val);
    } else {
      console.error(`Error: Unknown option '${arg}'. Run with --help for usage.`);
      process.exit(2);
    }
  }

  if (sawGlobal && sawProject) {
    console.error("Error: --global and --project cannot be used together.");
    process.exit(2);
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

function lstatOrNull(targetPath) {
  try {
    return fs.lstatSync(targetPath);
  } catch (err) {
    if (err && (err.code === "ENOENT" || err.code === "ENOTDIR")) {
      return null;
    }
    throw err;
  }
}

function canonicalizePath(targetPath, depth = 0) {
  if (depth > 40) {
    throw new Error(`Too many levels of symbolic links resolving '${targetPath}'.`);
  }
  const absTarget = path.resolve(targetPath);
  const trailing = [];
  let cur = absTarget;

  while (true) {
    const lst = lstatOrNull(cur);
    if (lst) {
      if (lst.isSymbolicLink()) {
        try {
          const realCur = fs.realpathSync.native(cur);
          return trailing.length > 0 ? path.join(realCur, ...trailing) : realCur;
        } catch {
          // Dangling symlink: resolve its link target relative to its parent directory.
          const linkTarget = fs.readlinkSync(cur);
          const resolvedLink = path.isAbsolute(linkTarget)
            ? linkTarget
            : path.resolve(path.dirname(cur), linkTarget);
          const nextPath =
            trailing.length > 0 ? path.join(resolvedLink, ...trailing) : resolvedLink;
          return canonicalizePath(nextPath, depth + 1);
        }
      }
      const realCur = fs.realpathSync.native(cur);
      return trailing.length > 0 ? path.join(realCur, ...trailing) : realCur;
    }

    const parent = path.dirname(cur);
    if (parent === cur) {
      return absTarget;
    }
    trailing.unshift(path.basename(cur));
    cur = parent;
  }
}

function normalizeForCompare(p) {
  const resolved = path.resolve(p);
  return process.platform === "darwin" || process.platform === "win32"
    ? resolved.toLowerCase()
    : resolved;
}

function isEqualOrDescendant(parentPath, childPath) {
  const rel = path.relative(
    normalizeForCompare(parentPath),
    normalizeForCompare(childPath),
  );
  return (
    rel === "" ||
    (rel !== ".." && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel))
  );
}

function isStrictlyInside(parentPath, childPath) {
  const rel = path.relative(
    normalizeForCompare(parentPath),
    normalizeForCompare(childPath),
  );
  return (
    rel !== "" &&
    rel !== ".." &&
    !rel.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(rel)
  );
}

function assertNoSymlinkComponents(baseDir, relComponents) {
  let cur = baseDir;
  for (let i = 0; i < relComponents.length; i += 1) {
    cur = path.join(cur, relComponents[i]);
    const lst = lstatOrNull(cur);
    if (!lst) {
      // Component does not exist yet; subsequent components cannot exist either.
      return;
    }
    if (lst.isSymbolicLink()) {
      console.error(
        `Error: Refusing to install because target path component '${cur}' is a symbolic link.`,
      );
      process.exit(2);
    }
    const isFinal = i === relComponents.length - 1;
    if (!isFinal && !lst.isDirectory()) {
      console.error(
        `Error: Refusing to install because parent path component '${cur}' is not a directory.`,
      );
      process.exit(2);
    }
  }
}

function copyTree(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  let fileCount = 0;

  for (const entry of entries) {
    if (shouldExclude(entry.name)) continue;

    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);

    if (entry.isSymbolicLink()) {
      // Skip symlinks safely — never copy potentially escaping symlinks
      continue;
    } else if (entry.isDirectory()) {
      fileCount += copyTree(srcPath, dstPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
      try {
        const stat = fs.statSync(srcPath);
        fs.chmodSync(dstPath, stat.mode);
      } catch {
        // Ignore chmod errors on filesystems that do not support POSIX modes
      }
      fileCount += 1;
    }
  }

  return fileCount;
}

function rewriteAgentSkillHint(content, skillRootHint) {
  const DEFAULT_HINT = "$HOME/.gemini/config/skills/optimizer";
  if (skillRootHint === DEFAULT_HINT) return content;
  return content.replaceAll(DEFAULT_HINT, skillRootHint);
}

function main() {
  const { mode, projectDir } = parseArgs(process.argv.slice(2));

  const baseDir =
    mode === "project"
      ? projectDir
      : path.join(os.homedir(), ".gemini", "config", "skills");
  const relComponents =
    mode === "project" ? [".agents", "skills", SKILL_NAME] : [SKILL_NAME];
  const destDir = path.join(baseDir, ...relComponents);

  const agentsBaseDir =
    mode === "project"
      ? projectDir
      : path.join(os.homedir(), ".gemini", "config");
  const agentsRelComponents =
    mode === "project" ? [".agents", "agents"] : ["agents"];
  const agentsDestDir = path.join(agentsBaseDir, ...agentsRelComponents);
  const skillRootHint =
    mode === "project"
      ? ".agents/skills/optimizer"
      : "$HOME/.gemini/config/skills/optimizer";

  // Ensure SKILL.md exists in source before copying
  if (!fs.existsSync(path.join(REPO_ROOT, "SKILL.md"))) {
    console.error(`Error: SKILL.md not found in ${REPO_ROOT}.`);
    process.exit(1);
  }

  // If baseDir already exists, ensure it resolves to a directory (not a regular file).
  const baseLstat = lstatOrNull(baseDir);
  if (baseLstat) {
    let baseStat;
    try {
      baseStat = fs.statSync(baseDir);
    } catch {
      console.error(`Error: Base directory '${baseDir}' is a broken symbolic link or inaccessible.`);
      process.exit(2);
    }
    if (!baseStat.isDirectory()) {
      console.error(`Error: Base path '${baseDir}' exists and is not a directory.`);
      process.exit(2);
    }
  }

  // Walk every target component under baseDir & agentsBaseDir BEFORE any rmSync/mkdirSync and refuse any symlink.
  assertNoSymlinkComponents(baseDir, relComponents);
  assertNoSymlinkComponents(agentsBaseDir, agentsRelComponents);

  // Canonicalize repoRoot, baseDir, destDir, and agentsDestDir (handling dangling symlinks via lstatSync)
  // and verify containment + non-overlap before touching disk.
  const resolvedRepoRoot = fs.realpathSync.native(REPO_ROOT);
  let resolvedBase;
  let resolvedDest;
  let resolvedAgentsBase;
  let resolvedAgentsDest;
  try {
    resolvedBase = canonicalizePath(baseDir);
    resolvedDest = canonicalizePath(destDir);
    resolvedAgentsBase = canonicalizePath(agentsBaseDir);
    resolvedAgentsDest = canonicalizePath(agentsDestDir);
  } catch (err) {
    console.error(`Error: Unable to canonicalize destination '${destDir}': ${err.message}`);
    process.exit(2);
  }

  if (
    path.basename(destDir) !== SKILL_NAME ||
    path.basename(resolvedDest) !== SKILL_NAME ||
    !isStrictlyInside(resolvedBase, resolvedDest)
  ) {
    console.error(
      `Error: Refusing to install because canonical destination '${resolvedDest}' is not strictly inside '${resolvedBase}' with basename '${SKILL_NAME}'.`,
    );
    process.exit(2);
  }

  if (
    path.basename(agentsDestDir) !== "agents" ||
    path.basename(resolvedAgentsDest) !== "agents" ||
    !isStrictlyInside(resolvedAgentsBase, resolvedAgentsDest)
  ) {
    console.error(
      `Error: Refusing to install because canonical agents destination '${resolvedAgentsDest}' is not strictly inside '${resolvedAgentsBase}' with basename 'agents'.`,
    );
    process.exit(2);
  }

  if (
    isEqualOrDescendant(resolvedRepoRoot, resolvedDest) ||
    isEqualOrDescendant(resolvedDest, resolvedRepoRoot) ||
    isEqualOrDescendant(resolvedRepoRoot, resolvedAgentsDest) ||
    isEqualOrDescendant(resolvedAgentsDest, resolvedRepoRoot)
  ) {
    console.error(
      `Error: Refusing to install because destination '${resolvedDest}' or '${resolvedAgentsDest}' overlaps source repository '${resolvedRepoRoot}'.`,
    );
    console.error(
      "Choose a target directory outside the antigravity-optimizer repository (or omit --project for a global install).",
    );
    process.exit(2);
  }

  // Re-check final target with lstatSync (never existsSync) right before rmSync/mkdirSync.
  const existingDest = lstatOrNull(destDir);
  if (existingDest) {
    if (existingDest.isSymbolicLink()) {
      console.error(`Error: Refusing to remove symbolic link at '${destDir}'.`);
      process.exit(2);
    }
    fs.rmSync(destDir, { recursive: true, force: true });
  }

  const copied = copyTree(resolvedRepoRoot, destDir);

  // Install specialist Benchmark Architect agent(s) safely
  fs.mkdirSync(agentsDestDir, { recursive: true });
  const installedAgents = [];
  for (const agentFile of AGENT_FILES) {
    const srcAgent = path.join(resolvedRepoRoot, "agents", agentFile);
    if (!fs.existsSync(srcAgent)) {
      console.error(`Error: Missing agent file '${srcAgent}'.`);
      process.exit(1);
    }
    const dstAgent = path.join(agentsDestDir, agentFile);
    const dstStat = lstatOrNull(dstAgent);
    if (dstStat && dstStat.isSymbolicLink()) {
      console.error(`Error: Refusing to overwrite symbolic link at '${dstAgent}'.`);
      process.exit(2);
    }
    const rendered = rewriteAgentSkillHint(fs.readFileSync(srcAgent, "utf8"), skillRootHint);
    fs.writeFileSync(dstAgent, rendered, "utf8");
    installedAgents.push(dstAgent);
  }

  console.log(`Installed Antigravity Optimizer (/optimizer) (${copied} files)`);
  console.log(`  Scope:       ${mode === "project" ? `project (${projectDir})` : "global"}`);
  console.log(`  Destination: ${destDir}`);
  console.log(`  Agents:      ${agentsDestDir} (${installedAgents.map((a) => path.basename(a)).join(", ")})`);
  console.log(`  CLI Engine:  ${path.join(destDir, "scripts", "dd_campaign.py")}`);
  console.log("");
  console.log("Next steps in Google Antigravity:");
  console.log("  1. Run /skills reload");
  console.log("  2. Run /optimizer in your project chat");
  console.log("");
  console.log("Optional CLI check:");
  console.log(`  python3 "${path.join(destDir, "scripts", "dd_campaign.py")}" --help`);
}

main();
