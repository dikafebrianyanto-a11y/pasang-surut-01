// Pasang Surut — Penjaga Mercusuar
// Entry program for make.fun "best card game" (best-card-game-20261218-0000).
// Copies the static game and its screenshots to /output and writes the
// dossier with the kit's buildDossier, byte for byte as the scorer does.
import { cpSync, mkdirSync, writeFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.OUTPUT_DIR || '/output';

function copyTree(from: string, to: string): number {
  if (!existsSync(from)) throw new Error(`missing input directory: ${from}`);
  mkdirSync(to, { recursive: true });
  let files = 0;
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) files += copyTree(src, dst);
    else { cpSync(src, dst); files += 1; }
  }
  return files;
}

function main(): void {
  mkdirSync(out, { recursive: true });
  // Clean only the contents of /output, never the directory itself:
  // the grader mounts it as a volume.
  for (const name of readdirSync(out)) {
    rmSync(join(out, name), { recursive: true, force: true });
  }
  const gameFiles = copyTree(join(here, 'game'), join(out, 'game'));
  const shotFiles = copyTree(join(here, 'screenshots'), join(out, 'screenshots'));
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`pasang-surut: handed in ${gameFiles} game files, ${shotFiles} screenshots, dossier ${dossier.length} bytes`);
}

main();
