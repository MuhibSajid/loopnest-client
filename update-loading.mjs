import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const tag = /<p(?: className="mt-4")?>Loading…<\/p>/g;
const line = 'import { LoadingScreen } from "@/components/shared/loading-screen";';

for (const f of readdirSync("app", { recursive: true })) {
  if (!f.endsWith("page.tsx")) continue;
  const path = join("app", f);
  let code = readFileSync(path, "utf8");
  if (!code.match(tag)) continue;
  code = code.replace(tag, "<LoadingScreen fullScreen={false} />");
  if (!code.includes(line)) code = code.replace(/(["']use client["'];?\r?\n)/, `$1${line}\n`);
  writeFileSync(path, code);
  console.log("updated", path);
}