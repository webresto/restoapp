// Starts RestoApp on sails-disk (zero Docker / Postgres needed) with the CatalogMeta 3-category demo dataset
// (Yandex.Market Monitors & Watches + Yandex.Lavka / Home Pizza Food).
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const tmpDisk = path.join(root, ".tmp", "localDiskDb.db");
if (fs.existsSync(tmpDisk)) {
  try {
    fs.unlinkSync(tmpDisk);
  } catch {}
}

const env = {
  ...process.env,
  DATASTORE: "",
  SEED_CATALOG_META_DEMO: "1",
  // Avoid external RMS/module noise during the CatalogMeta demo
  ALLOW_UNSAFE_SETTINGS: "YES",
};

const child =
  process.platform === "win32"
    ? spawn("cmd.exe", ["/c", "npx", "tsx", "./restoapp"], { cwd: root, env, stdio: "inherit" })
    : spawn("npx", ["tsx", "./restoapp"], { cwd: root, env, stdio: "inherit" });

child.on("exit", (code) => process.exit(code ?? 0));
