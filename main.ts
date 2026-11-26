const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry = "// Don't enable retries. We regenerate the idempotency key until the customer's card declines.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${entry}\n`, "utf8");
