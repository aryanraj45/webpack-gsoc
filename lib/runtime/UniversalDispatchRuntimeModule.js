/*
	MIT License http://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const RuntimeGlobals = require("../RuntimeGlobals");
const RuntimeModule = require("../RuntimeModule");
const Template = require("../Template");

class UniversalDispatchRuntimeModule extends RuntimeModule {
	constructor() {
		super("universal dispatch");
	}

	/**
	 * @returns {string | null} runtime code
	 */
	generate() {
		return Template.asString([
			`${RuntimeGlobals.universalRuntimeType} = (function(caps) {`,
			Template.indent([
				'if (caps.hasProcess) return "node";',
				'if (caps.hasWorkerGlobal) return "worker";',
				'if (caps.hasDOM) return "dom";',
				'return "unknown";'
			]),
			`})(${RuntimeGlobals.universalCapabilities});`
		]);
	}
}

module.exports = UniversalDispatchRuntimeModule;
