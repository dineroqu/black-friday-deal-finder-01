// Bargain Beacon — Black Friday deal finder, program/v1 entrypoint.
//
// This program hands the site in: it copies the static site (app/) and the
// screenshots (screenshots/) from this repository into the output directory
// and writes dossier.json there, using the vendored make.fun dossier library.
// It runs on Node 22 with the standard library only; it makes no network
// request and reads nothing outside this repository.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the directory holding this file.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));

// The grader writes to /output; a local run may point elsewhere.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The dossier library's limits, matching the gate's caps for this bounty:
// at most 4 screenshots of 256 KiB each, app/ under 993 files and 16 MiB,
// and the dossier text capped at 160 KiB.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyDirInto(sourceDir, targetDir) {
  if (!existsSync(sourceDir)) return;
  mkdirSync(targetDir, { recursive: true });
  cpSync(sourceDir, targetDir, { recursive: true });
}

function handInSite() {
  mkdirSync(outputDir, { recursive: true });
  rmSync(join(outputDir, "app"), { recursive: true, force: true });
  rmSync(join(outputDir, "screenshots"), { recursive: true, force: true });

  copyDirInto(join(repoRoot, "app"), join(outputDir, "app"));
  copyDirInto(join(repoRoot, "screenshots"), join(outputDir, "screenshots"));

  const dossier = buildDossier(outputDir, DOSSIER_OPTIONS);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
}

handInSite();
