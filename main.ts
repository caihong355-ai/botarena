// Node 22 entry: writes game/, screenshots/ and dossier.json to /output.
// Run: node --experimental-strip-types main.ts   (or any TS runner)
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
} else {
  mkdirSync(join(out, "screenshots"), { recursive: true });
}
writeFileSync(join(out, "dossier.json"), JSON.stringify({
  name: "BotArena",
  summary: "Replayable sealed-bid delivery-order duels for autonomous bots: live arena, deterministic replay with log hash, round-robin leaderboard, version comparison, developer page with JSON log export/import.",
  entry: "game/index.html",
  screenshots: ["screenshots/1-arena.png", "screenshots/2-replay.png", "screenshots/3-leaderboard.png", "screenshots/4-compare.png"],
  deterministic: true,
  network: "none — runs from its own static files",
}, null, 2));
console.log("BotArena written to", out);
