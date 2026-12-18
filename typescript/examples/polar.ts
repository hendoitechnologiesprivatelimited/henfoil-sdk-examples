/**
 * Problem: TypeScript example for `polar` (HENFOIL 0.4.1).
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
    const section = await client.generate("2412", 81);
    out = (await client.polar(section.coordinates as { x: number; y: number }[], { re: 3e6, mach: 0, aoaStart: -4, aoaEnd: 12, aoaStep: 2, ncrit: 9 })) as Record<string, unknown>;
  } catch (e) {
    const err = e as Error;
    out = { mock: true, method: "polar", message: err.message };
  }
  writeFileSync(join(RESULTS, "polar_ts.json"), JSON.stringify(out, null, 2));
}

void main();
