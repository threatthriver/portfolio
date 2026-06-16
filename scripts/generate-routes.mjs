import { Generator, getConfig } from "@tanstack/router-generator";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const config = await getConfig({}, root);
const generator = new Generator({ config });
await generator.run({ type: "rerun" });
console.log("✓ routeTree.gen.ts generated");
