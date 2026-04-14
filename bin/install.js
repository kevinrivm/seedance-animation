#!/usr/bin/env node
/**
 * seedance-animation installer
 * Copies the skill files into the current project's .agents/skills/ directory.
 *
 * Usage:
 *   npx seedance-animation
 */

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { join, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const SKILL_NAME = "seedance-animation";

// ── Resolve paths ─────────────────────────────────────────────────────────────

const pkgRoot = resolve(__dirname, "..");
const skillSrc = join(pkgRoot, "skill");

// Install into the directory where npx is run (the user's project root)
const projectRoot = process.cwd();
const targetDir = join(projectRoot, ".agents", "skills", SKILL_NAME);

// ── Copy skill files ──────────────────────────────────────────────────────────

console.log(`\nInstalling ${SKILL_NAME} skill...`);
console.log(`  Source : ${skillSrc}`);
console.log(`  Target : ${targetDir}\n`);

mkdirSync(targetDir, { recursive: true });
cpSync(skillSrc, targetDir, { recursive: true });

console.log("  Skill files copied.");

// ── Update skills-lock.json ───────────────────────────────────────────────────

const lockPath = join(projectRoot, "skills-lock.json");

let lock = { version: 1, skills: {} };
if (existsSync(lockPath)) {
  try {
    lock = JSON.parse(readFileSync(lockPath, "utf8"));
  } catch {
    // Malformed lock file — start fresh
  }
}

lock.skills = lock.skills ?? {};
lock.skills[SKILL_NAME] = {
  source: `kevinrivm/${SKILL_NAME}`,
  sourceType: "github",
  version: "1.0.0",
};

writeFileSync(lockPath, JSON.stringify(lock, null, 2) + "\n", "utf8");
console.log("  skills-lock.json updated.");

// ── Done ──────────────────────────────────────────────────────────────────────

console.log(`
Done! The ${SKILL_NAME} skill is installed.

Next steps:
  1. Add your KIE.AI API key to your project's .env file:
       KIE_API_KEY=your_key_here

  2. Ask Claude to generate an animation, e.g.:
       "Generate a seamless loop animation from this image: ./my-image.jpg"

Get your API key at: https://kie.ai
`);
