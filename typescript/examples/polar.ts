/**
 * Problem: TypeScript example for `polar` (HENFOIL 0.1.8).
 * Screening only — not certification CFD/FEA.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@hendoi/henfoil";

const __dirname = dirname(fileURLToPath(import.meta.url));
const RESULTS = join(__dirname, "..", "..", "results");
mkdirSync(RESULTS, { recursive: true });

async function main(): Promise<void> {
  const client = new Client({ apiKey: process.env.HENFOIL_API_KEY ?? "offline-mock-key" });
  let out: Record<string, unknown>;
  try {
    out = (await (client as any).polar([[1,0],[0.5,0.05],[0,0],[0.5,-0.05],[1,0]], { re: 3e6, mach: 0.1, aoa: [-2, 6, 2] }, false)) as Record<string, unknown>;
  } catch (e) {
    const err = e as Error;
    out = { mock: true, method: "polar", message: err.message };
  }
  writeFileSync(join(RESULTS, "polar_ts.json"), JSON.stringify(out, null, 2));
}

void main();
