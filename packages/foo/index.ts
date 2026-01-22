import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const test = require(fileURLToPath(new URL("./test.json", import.meta.url)));

export const foo = test;
