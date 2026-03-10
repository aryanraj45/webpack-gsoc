// ============================================================
// demo/src/app.js
//
// POINT AT THIS FILE AND SAY:
//   "This is the SAME source file. One file. We compile it once
//    with webpack target:'universal' and the output runs in
//    Node.js, a browser tab, AND a background Web Worker."
//
// There is NOTHING Node-specific or browser-specific about
// this module. It just calls typeof checks at runtime.
// That is the whole point of target:"universal".
// ============================================================

export function getEnvironment() {
	// -----------------------------------------------------------
	// CHECK 1: Are we in Node.js?
	//   Node.js always has `process.versions.node`. Browsers do not.
	// -----------------------------------------------------------
	if (
		typeof process !== "undefined" &&
		process.versions &&
		process.versions.node
	) {
		return {
			name: "Node.js",
			detail: process.version, // e.g. "v20.18.3"
			emoji: "🖥️",
			color: "#3fb950"
		};
	}

	// -----------------------------------------------------------
	// CHECK 2: Are we in a Web Worker?
	//   Web Workers have WorkerGlobalScope and importScripts,
	//   but they do NOT have `document` or `window`.
	// -----------------------------------------------------------
	if (
		typeof WorkerGlobalScope !== "undefined" &&
		self instanceof WorkerGlobalScope
	) {
		return {
			name: "Web Worker",
			detail: "Background thread (no DOM)",
			emoji: "⚙️",
			color: "#f0883e"
		};
	}

	// -----------------------------------------------------------
	// CHECK 3: Are we in a normal browser tab?
	//   `document` only exists in the main browser thread.
	// -----------------------------------------------------------
	if (typeof document !== "undefined") {
		return {
			name: "Browser",
			detail: "Main thread (has DOM)",
			emoji: "🌐",
			color: "#58a6ff"
		};
	}

	// Fallback — should never happen with target:"universal"
	return { name: "Unknown", detail: "N/A", emoji: "❓", color: "#8b949e" };
}

// ============================================================
// AUTO-RUN BLOCK — only fires in Node.js
//   (process.stdout does not exist in browsers or workers)
//
// POINT AT THIS BLOCK AND SAY:
//   "When we pipe this bundle into Node.js, it detects the
//    environment automatically and prints a box to the terminal."
// ============================================================
if (
	typeof process !== "undefined" &&
	process.stdout &&
	process.versions &&
	process.versions.node
) {
	const env = getEnvironment();
	console.log("");
	console.log("╔══════════════════════════════════════╗");
	console.log("║     WEBPACK UNIVERSAL BUNDLE DEMO    ║");
	console.log("╠══════════════════════════════════════╣");
	console.log("║  Environment : " + env.name.padEnd(22) + "║");
	console.log("║  Detail      : " + env.detail.slice(0, 22).padEnd(22) + "║");
	console.log("╚══════════════════════════════════════╝");
	console.log("");
}
