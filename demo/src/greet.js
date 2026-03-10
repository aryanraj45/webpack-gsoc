// ============================================================
// demo/src/greet.js  (LAZY-LOADED via dynamic import)
//
// This module is deliberately loaded via import() so that
// webpack must emit a SEPARATE chunk and inject chunk-loading
// runtime code. That chunk-loading code is where the three
// targets (web / node / universal) behave differently:
//
//   target:"web"       → loads chunks with <script> tags
//                        (crashes in Node.js: no `document`)
//
//   target:"node"      → loads chunks with require()
//                        (crashes in browsers: no `require`)
//
//   target:"universal" → loads chunks with native import()
//                        (works everywhere)
// ============================================================

export function getEnvironment() {
	if (
		typeof process !== "undefined" &&
		process.versions &&
		process.versions.node
	) {
		return "Node.js " + process.version;
	}
	if (
		typeof WorkerGlobalScope !== "undefined" &&
		self instanceof WorkerGlobalScope
	) {
		return "Web Worker";
	}
	if (typeof document !== "undefined") {
		return "Browser";
	}
	return "Unknown";
}
