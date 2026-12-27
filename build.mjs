import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const script = readFileSync(path("extension/fix-my-mist.js"), "utf8");
const list = script.match(/const FIXES = \[([\s\S]*?)\n\s*\];/)[1];
const fixes = [...list.matchAll(/id:\s*"([^"]+)",\s*title:\s*"([^"]+)"([^}]*)/g)].map(([, id, title, rest]) => ({
  id,
  title,
  experimental: /experimental:\s*true/.test(rest)
}));
if (!fixes.length) throw new Error("в скрипте не найден список правок");

const manifest = JSON.parse(readFileSync(path("extension/manifest.json"), "utf8"));
const { minimum_chrome_version, ...shared } = manifest;
const targets = {
  chrome: manifest,
  firefox: {
    ...shared,
    browser_specific_settings: {
      gecko: {
        id: "fix-my-mist@templars-clan.online",
        strict_min_version: "142.0",
        data_collection_permissions: { required: ["none"] }
      }
    }
  }
};

for (const [browser, settings] of Object.entries(targets)) {
  const target = path(`dist/${browser}`);
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(path("extension"), target, { recursive: true, filter: (file) => !file.endsWith("icon.svg") });
  writeFileSync(`${target}/manifest.json`, `${JSON.stringify(settings, null, 2)}\n`);
  writeFileSync(`${target}/fixes.js`, `const FIXES = ${JSON.stringify(fixes, null, 2)};\n`);
  const archive = path(`dist/fix-my-mist-${browser}.zip`);
  rmSync(archive, { force: true });
  execFileSync("zip", ["-qr", archive, "."], { cwd: target });
}
console.log(`${manifest.version}, правок: ${fixes.length}, сборки: ${Object.keys(targets).join(", ")}`);
