#!/usr/bin/env node
// ============================================================
// demo/build-all.js
//
// Builds ALL THREE targets from the same source code:
//   1. target:"web"       → dist-web/
//   2. target:"node"      → dist-node/
//   3. target:"universal"  → dist-universal/
//
// Also rebuilds the single-entry universal bundle:
//   4. target:"universal"  → dist/universal-bundle.mjs
//
// Usage:  node build-all.js
// ============================================================

const webpack = require("../"); // use the local webpack (with our patches)
const path = require("path");

const configs = [
	{ name: "web", file: "./webpack.web.js" },
	{ name: "node", file: "./webpack.node.js" },
	{ name: "universal", file: "./webpack.universal.js" },
	{ name: "universal (single-entry)", file: "./webpack.config.js" }
];

let completed = 0;

for (const { name, file } of configs) {
	const config = require(path.resolve(__dirname, file));
	// Ensure webpack resolves relative paths from demo/ directory
	config.context = config.context || __dirname;
	webpack(config, (err, stats) => {
		if (err) {
			console.error(`  FAIL  ${name}: ${err.message}`);
		} else if (stats.hasErrors()) {
			console.error(`  FAIL  ${name}: ${stats.compilation.errors[0].message}`);
		} else {
			console.log(`  OK    ${name}`);
		}
		completed++;
		if (completed === configs.length) {
			console.log("\nAll builds complete.");
		}
	});
}
