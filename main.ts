// Lantern Bay - Spot the Difference: make.fun entrypoint.
// Copies game/ and screenshots/ beside this file into the output
// directory and writes dossier.json there via the vendored builder.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
for (const part of ["game", "screenshots"]) {
  cpSync(join(root, part), join(out, part), { recursive: true });
}

const dossier = await buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(
  join(out, "dossier.json"),
  dossier instanceof Uint8Array
    ? dossier
    : typeof dossier === "string"
      ? dossier
      : JSON.stringify(dossier, null, 2) + "\n",
);
console.log("Lantern Bay dossier written to", join(out, "dossier.json"));
