/**
 * Problem: Demonstrate `exportPolar` for HENFOIL screening (not certification).
 * Inputs: SI units unless noted. Set HENFOIL_API_KEY in environment.
 * Steps: instantiate Client → call `exportPolar` → write results/../results/export_polar.json
 * Trust/HOLD: inspect decisionGate and holdCodes in the JSON response.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@hendoi/henfoil";

const __dirname = dirname(fileURLToPath(import.meta.url));
const RESULTS = join(__dirname, "..", "..", "results");
mkdirSync(RESULTS, { recursive: true });

const client = new Client({ apiKey: process.env.HENFOIL_API_KEY || "offline-mock-key" });

async function main() {
  let out;
  try {
    out = await client.exportPolar();
  } catch (e) {
    out = { mock: true, method: "exportPolar", message: String(e.message || e) };
  }
  writeFileSync(join(RESULTS, "export_polar.json"), JSON.stringify(out, null, 2));
}

main();
