/**
 * Problem: Demonstrate `polar` for HENFOIL screening (not certification).
 * Inputs: SI units unless noted. Set HENFOIL_API_KEY in environment.
 * Steps: instantiate Client → call `polar` → write results/../results/polar.json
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
    out = await client.polar([[1,0],[0.5,0.05],[0,0],[0.5,-0.05],[1,0]], { re: 3e6, mach: 0.1, aoa: [-2, 6, 2] }, false);
  } catch (e) {
    out = { mock: true, method: "polar", message: String(e.message || e) };
  }
  writeFileSync(join(RESULTS, "polar.json"), JSON.stringify(out, null, 2));
}

main();
