/**
 * Problem: TypeScript example for `generate` (HENFOIL 0.4.1).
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
    out = (await client.generate("2412", 81)) as Record<string, unknown>;
  } catch (e) {
    const err = e as Error;
    out = { mock: true, method: "generate", message: err.message };
  }
  writeFileSync(join(RESULTS, "generate_ts.json"), JSON.stringify(out, null, 2));
}

void main();
