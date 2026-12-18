/**
 * Problem: Demonstrate `predict` for HENFOIL screening (not certification).
 * Inputs: SI units unless noted. Set HENFOIL_API_KEY in environment.
 * Steps: instantiate Client → call `predict` → write results/../results/predict.json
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
    const section = await client.generate("2412", 81);
    out = await client.predict(section.coordinates, { method: "viscous", re: 3e6, mach: 0, aoa: 4, ncrit: 9 });
  } catch (e) {
    out = { mock: true, method: "predict", message: String(e.message || e) };
  }
  writeFileSync(join(RESULTS, "predict.json"), JSON.stringify(out, null, 2));
}

main();
