/*
	MIT License http://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const RuntimeGlobals = require("../RuntimeGlobals");
const RuntimeModule = require("../RuntimeModule");
const Template = require("../Template");

class UniversalCapabilitiesRuntimeModule extends RuntimeModule {
	constructor() {
		super("universal capabilities");
	}

	/**
	 * @returns {string | null} runtime code
	 */
	generate() {
		return Template.asString([
			`${RuntimeGlobals.universalCapabilities} = (function(g) {`,
			Template.indent([
				"var hasProcess = !!(g && g.process && g.process.versions && g.process.versions.node);",
				"var hasWorkerGlobal = !!(g && typeof g.importScripts === 'function' && typeof g.WorkerGlobalScope === 'function' && g instanceof g.WorkerGlobalScope);",
				"var hasDOM = !!(g && g.document && g.document.createElement);",
				"return { hasProcess: hasProcess, hasDOM: hasDOM, hasWorkerGlobal: hasWorkerGlobal };"
			]),
			`})(${RuntimeGlobals.global});`
		]);
	}
}

module.exports = UniversalCapabilitiesRuntimeModule;
