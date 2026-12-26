import process from "node:process";

import {
    readdirSync,
    statSync,
} from "node:fs";

import { join } from "node:path";

const dir = "dist/assets";

const files = readdirSync(dir)
    .filter((name) => name.endsWith(".js"))
    .map((name) => ({
        name,
        bytes: statSync(join(dir, name)).size,
    }))
    .sort((a, b) => b.bytes - a.bytes);

if (!files.length) {
    throw new Error(
        "No JS output. Run npm run build first."
    );
}

console.table(
    files.slice(0, 8).map(({ name, bytes }) => ({
        name,
        kB: (bytes / 1000).toFixed(2),
    }))
);

const count = files.filter(
    (file) => file.bytes > 500000
).length;

console.log(
    count + " JS files above 500 kB"
);

if (count) {
    process.exitCode = 1;
}