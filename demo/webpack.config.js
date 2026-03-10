// ============================================================
// demo/webpack.config.js
//
// POINT AT THIS FILE AND SAY:
//   "Here is the entire webpack config. The only special line
//    is target:'universal'. That is it. One word. The rest is
//    identical to any normal webpack build."
// ============================================================

const path = require("path");

module.exports = {
	// ---- build mode: "none" keeps output readable for the demo ----
	mode: "none",

	// ============================================================
	// THE KEY LINE — this is what this whole GSoC proposal is about
	//   target: "universal" tells webpack to emit a bundle that
	//   works in Node.js, browser, AND Web Worker simultaneously.
	//   Before this patch, this option did not exist.
	// ============================================================
	target: "universal",

	// ---- entry: the single source file that runs everywhere ----
	entry: "./src/app.js",

	experiments: {
		// outputModule:true is required for the universal target
		// because it uses ES module export syntax (export { ... })
		outputModule: true
	},

	output: {
		path: path.resolve(__dirname, "dist"),

		// .mjs extension signals ES module to Node.js and browsers
		filename: "universal-bundle.mjs",

		// library type "module" makes the bundle export properly
		// so browsers can do: import { getEnvironment } from './bundle.mjs'
		library: { type: "module" }
	}
};
