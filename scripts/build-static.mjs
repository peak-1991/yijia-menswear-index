// Builds the site as a static export into `out/` (see next.config.ts).
// Cross-platform: spawns the local Next.js binary directly with NEXT_OUTPUT=export.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const nextBin = join(root, "node_modules", "next", "dist", "bin", "next");

const result = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, NEXT_OUTPUT: "export" },
});

process.exit(result.status ?? 1);
