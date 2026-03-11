/*
	MIT License http://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const RuntimeGlobals = require("../RuntimeGlobals");
const RuntimeModule = require("../RuntimeModule");
const Template = require("../Template");

class UniversalAdapterRuntimeModule extends RuntimeModule {
	constructor() {
		super("universal adapter", RuntimeModule.STAGE_BASIC);
	}

	/**
	 * @returns {string | null} runtime code
	 */
	generate() {
		return Template.asString([
			`${RuntimeGlobals.universalAdapter} = (function(runtimeType, capabilities) {`,
			Template.indent([
				"return {",
				Template.indent([
					"runtime: runtimeType,",
					'isNode: runtimeType === "node",',
					'isWorker: runtimeType === "worker",',
					'isDOM: runtimeType === "dom",',
					"capabilities: capabilities"
				]),
				"};"
			]),
			`})(${RuntimeGlobals.universalRuntimeType}, ${RuntimeGlobals.universalCapabilities});`
		]);
	}
}

module.exports = UniversalAdapterRuntimeModule;
