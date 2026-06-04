#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const os = require("os");

const packageRoot = path.resolve(__dirname, "..");
const sourceSkill = path.join(packageRoot, "sell-my-saas");
const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), ".codex");
const skillsDir = path.join(codexHome, "skills");
const targetSkill = path.join(skillsDir, "sell-my-saas");

function copyDirectory(source, target) {
  fs.mkdirSync(target, { recursive: true });

  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath);
      continue;
    }

    fs.copyFileSync(sourcePath, targetPath);
  }
}

function main() {
  if (!fs.existsSync(sourceSkill)) {
    console.error(`Missing bundled skill at ${sourceSkill}`);
    process.exit(1);
  }

  fs.mkdirSync(skillsDir, { recursive: true });
  copyDirectory(sourceSkill, targetSkill);

  console.log("Installed Codex skill: sell-my-saas");
  console.log(`Location: ${targetSkill}`);
  console.log("");
  console.log("Usage:");
  console.log("  Use sell-my-saas for https://your-saas.com");
  console.log("  Use sell-my-saas for https://your-saas.com. Tono diretto e non cringe.");
}

main();
