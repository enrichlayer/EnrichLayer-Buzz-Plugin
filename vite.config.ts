// Builds src/ into plugin.js exactly as Enrich Layer's team repository does (plugin-build-config.mjs, copied from it).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { pluginViteConfig, versionBlock } from "./plugin-build-config.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const { version } = JSON.parse(readFileSync(new URL("package.json", import.meta.url), "utf8"));
const { id } = JSON.parse(readFileSync(new URL("manifest.json", import.meta.url), "utf8"));
export default defineConfig(pluginViteConfig({ root, entry: "src/index.ts", banner: versionBlock(id, version) }));
