// ============================================================
// demo/webpack.universal.js — builds with target:"universal"
//
// This produces a SINGLE bundle that works EVERYWHERE:
// Node.js, browser, and Web Worker — from the same file.
//
// The chunk-loading runtime uses native import() which is
// supported by all modern JavaScript environments.
// ============================================================

const path = require("path");

module.exports = {
	mode: "none",
	target: "universal",
	experiments: { outputModule: true },
	entry: "./src/main.js",
	output: {
		path: path.resolve(__dirname, "dist-universal"),
		filename: "main.mjs",
		library: { type: "module" },
		clean: true
	}
};
