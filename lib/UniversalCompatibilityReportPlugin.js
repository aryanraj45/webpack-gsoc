/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const PLUGIN_NAME = "UniversalCompatibilityReportPlugin";

const RUNTIME_SENSITIVE_MODULES = new Set([
	"assert",
	"child_process",
	"fs",
	"module",
	"net",
	"os",
	"path",
	"process",
	"worker_threads"
]);

class UniversalCompatibilityReportPlugin {
	/**
	 * @param {import("./Compiler")} compiler compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.finishModules.tap(PLUGIN_NAME, (modules) => {
				const found = new Set();

				/**
				 * @param {string=} value request value
				 * @returns {void}
				 */
				const addRequest = (value) => {
					if (!value) return;
					const normalized = value.startsWith("node:") ? value.slice(5) : value;
					const request = normalized.includes(" ")
						? normalized.split(/\s+/).pop()
						: normalized;
					if (!request) return;
					if (RUNTIME_SENSITIVE_MODULES.has(request)) {
						found.add(request);
					}
				};

				for (const module of modules) {
					if (!module) continue;

					if (typeof module.rawRequest === "string") {
						addRequest(module.rawRequest);
					}
					if (typeof module.request === "string") {
						addRequest(module.request);
					}
					if (typeof module.userRequest === "string") {
						addRequest(module.userRequest);
					}
				}

				if (found.size === 0) return;

				compilation.warnings.push(
					new Error(
						`[universal-compat] runtime-sensitive modules detected: ${[...found]
							.sort()
							.join(", ")}`
					)
				);
			});
		});
	}
}

module.exports = UniversalCompatibilityReportPlugin;
