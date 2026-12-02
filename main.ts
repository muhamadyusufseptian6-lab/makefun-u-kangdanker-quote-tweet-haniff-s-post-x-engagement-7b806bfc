// Quote-Tweet HanifF's Post: X Engagement Race — entry program.
//
// Reads POST.json (the X post's address) from this repository's root and
// copies it to /output/POST.json, byte for byte. If POST.json is not in the
// repository yet — the post is published after this build, by hand, from the
// account owner's laptop — the program writes the placeholder shape instead,
// so the run still exits 0 and stays deterministic.
//
// Node 22, standard library only. Deterministic: the same repository state
// always produces the same output bytes. No network access.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const sourcePath = join(repoRoot, "POST.json");
const targetPath = join(outputDir, "POST.json");

function placeholder(): string {
  return JSON.stringify({ url: "" }, null, 2) + "\n";
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });

  if (existsSync(sourcePath)) {
    const raw = readFileSync(sourcePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("POST.json must be a JSON object");
    }
    if (typeof (parsed as { url?: unknown }).url !== "string") {
      throw new Error("POST.json must carry a string url field");
    }
    // Copy the bytes exactly as they are in the repository.
    writeFileSync(targetPath, raw.endsWith("\n") ? raw : raw + "\n", "utf8");
  } else {
    writeFileSync(targetPath, placeholder(), "utf8");
  }
}

main();
