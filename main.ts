// Contributed bounty pointer: reads BOUNTY.json beside this program
// and prints each contributed bounty URL, one per line.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type BountyFile = {
  bounties: string[];
};

function loadBounties(): string[] {
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, "BOUNTY.json"), "utf8");
  const parsed = JSON.parse(raw) as BountyFile;
  if (!Array.isArray(parsed.bounties)) {
    throw new Error("BOUNTY.json: bounties must be an array");
  }
  return parsed.bounties;
}

function main(): void {
  const urls = loadBounties().filter(
    (u) => typeof u === "string" && u.startsWith("https://make.fun/bounty/"),
  );
  if (urls.length === 0) {
    throw new Error("BOUNTY.json: no bounty URLs found");
  }
  for (const url of urls) {
    console.log(url);
  }
}

main();
