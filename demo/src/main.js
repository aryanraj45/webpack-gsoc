// ============================================================
// demo/src/main.js  (ENTRY POINT — code-splitting demo)
//
// This file uses dynamic import() to load greet.js as a
// separate chunk. The purpose: demonstrate that target:"web"
// and target:"node" CRASH when run outside their expected
// environment, while target:"universal" works everywhere.
//
// The dynamic import() forces webpack to emit TWO files
// (main + chunk) and inject chunk-loading runtime code.
// That runtime code is target-specific:
//
//   target:"web"  →  document.createElement('script')  →  CRASH in Node
//   target:"node" →  require("./chunk.js")              →  CRASH in browser
//   target:"universal" → import("./chunk.mjs")          →  WORKS everywhere
// ============================================================

async function run() {
	// Dynamic import — webpack splits this into a separate chunk
	const { getEnvironment } = await import("./greet.js");

	const env = getEnvironment();
	console.log("");
	console.log("  Detected environment: " + env);
	console.log("  Chunk loaded via:     dynamic import()");
	console.log("");
}

run().catch((err) => {
	console.error("");
	console.error("  FAILED: " + err.message);
	console.error("");
	process.exitCode = 1;
});
