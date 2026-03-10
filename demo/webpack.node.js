// ============================================================
// demo/webpack.node.js — builds with target:"node"
//
// This produces a bundle that ONLY works in Node.js.
// When loaded in a browser, it CRASHES because the chunk-loading
// runtime uses require() which browsers do not have.
// ============================================================

const path = require("path");

module.exports = {
	mode: "none",
	target: "node",
	entry: "./src/main.js",
	output: {
		path: path.resolve(__dirname, "dist-node"),
		filename: "main.js",
		clean: true
	}
};
