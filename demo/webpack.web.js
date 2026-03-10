// ============================================================
// demo/webpack.web.js — builds with target:"web"
//
// This produces a bundle that ONLY works in browsers.
// When run in Node.js, it CRASHES because the chunk-loading
// runtime uses document.createElement('script').
// ============================================================

const path = require("path");

module.exports = {
	mode: "none",
	target: "web",
	entry: "./src/main.js",
	output: {
		path: path.resolve(__dirname, "dist-web"),
		filename: "main.js",
		clean: true
	}
};
