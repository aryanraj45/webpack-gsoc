#!/usr/bin/env node
// ============================================================
// demo/test-targets.js
//
// Runs the code-splitting demo with each target in Node.js
// to prove that target:"web" CRASHES and target:"universal" WORKS.
//
// Usage:  node test-targets.js
//
// Expected output:
//   target:"web"       →  CRASH  (no document in Node.js)
//   target:"node"      →  OK     (native environment)
//   target:"universal"  →  OK     (works everywhere)
// ============================================================

const { execSync } = require("child_process");
const path = require("path");

const tests = [
	{
		name: 'target:"web"',
		cmd: "node dist-web/main.js",
		expectCrash: true
	},
	{
		name: 'target:"node"',
		cmd: "node dist-node/main.js",
		expectCrash: false
	},
	{
		name: 'target:"universal"',
		cmd: "node dist-universal/main.mjs",
		expectCrash: false
	}
];

console.log("");
console.log("╔══════════════════════════════════════════════════════╗");
console.log("║   WEBPACK TARGET COMPARISON — same source, 3 builds ║");
console.log("╚══════════════════════════════════════════════════════╝");
console.log("");

for (const test of tests) {
	process.stdout.write(`  ${test.name.padEnd(22)}`);
	try {
		const output = execSync(test.cmd, {
			cwd: __dirname,
			encoding: "utf8",
			timeout: 5000,
			stdio: ["pipe", "pipe", "pipe"]
		});
		if (test.expectCrash) {
			console.log("UNEXPECTED OK");
		} else {
			console.log("OK");
		}
		// Print the output indented
		for (const line of output.trim().split("\n")) {
			if (line.trim()) console.log("                        " + line.trim());
		}
	} catch (err) {
		if (test.expectCrash) {
			console.log("CRASHED (expected)");
			// Extract the error message
			const stderr = err.stderr || err.stdout || "";
			const match = stderr.match(/Error: (.+)/);
			if (match) {
				console.log("                        Error: " + match[1]);
			}
		} else {
			console.log("UNEXPECTED CRASH");
			console.log("                        " + (err.stderr || err.message));
		}
	}
	console.log("");
}

console.log("────────────────────────────────────────────────────────");
console.log('  Result: Only target:"universal" works in ALL environments.');
console.log("");
