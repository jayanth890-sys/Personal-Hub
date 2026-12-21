import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "dist");
const publicPaths = [
  "index.html",
  "404.html",
  "robots.txt",
  ".nojekyll",
  "assets",
  "projects",
  "codevault",
  "novels",
  "applications",
  "ai-labs",
  "creations",
  "documents",
  "learning"
];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const item of publicPaths) {
  const source = path.join(root, item);
  if (!fs.existsSync(source)) throw new Error("Missing build input: " + item);
  fs.cpSync(source, path.join(output, item), { recursive: true });
}

console.log("Static site built into dist/ using an explicit public-file allowlist.");
