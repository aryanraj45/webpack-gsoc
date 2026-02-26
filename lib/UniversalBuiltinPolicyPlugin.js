/*
	MIT License http://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const PLUGIN_NAME = "UniversalBuiltinPolicyPlugin";

const ERROR_BUILTINS = new Set(["child_process", "worker_threads", "cluster"]);
const WARN_BUILTINS = new Set(["fs", "net", "tls", "path"]);

/**
 * @param {string | undefined} request raw request
 * @returns {string | undefined} normalized request
 */
const normalizeRequest = (request) => {
	if (!request) return;
	const withoutNodePrefix = request.startsWith("node:")
		? request.slice(5)
		: request;
	const normalized = withoutNodePrefix.includes(" ")
		? withoutNodePrefix.split(/\s+/).pop()
		: withoutNodePrefix;
	if (!normalized || normalized.startsWith(".")) return;
	return normalized;
};

class UniversalBuiltinPolicyPlugin {
	/**
	 * @param {import("./Compiler")} compiler compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.finishModules.tap(PLUGIN_NAME, (modules) => {
				const warned = new Set();
				const errored = new Set();

				/**
				 * @param {string | undefined} rawRequest request
				 * @returns {void}
				 */
				const handleRequest = (rawRequest) => {
					const request = normalizeRequest(rawRequest);
					if (!request) return;

					if (ERROR_BUILTINS.has(request) && !errored.has(request)) {
						errored.add(request);
						compilation.errors.push(
							new Error(
								`configuration.target: "universal" does not support built-in module "${request}"\nUse one of: externalize, provide fallback, or remove the dependency.`
							)
						);
						return;
					}

					if (WARN_BUILTINS.has(request) && !warned.has(request)) {
						warned.add(request);
						compilation.warnings.push(
							new Error(
								`[universal-builtins] built-in module "${request}" may not be available in every universal runtime.`
							)
						);
					}
				};

				for (const module of modules) {
					if (!module) continue;
					handleRequest(module.rawRequest);
					handleRequest(module.request);
					handleRequest(module.userRequest);
				}
			});
		});
	}
}

module.exports = UniversalBuiltinPolicyPlugin;
