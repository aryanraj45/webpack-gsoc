"use strict";

const vm = require("vm");
const RuntimeGlobals = require("../lib/RuntimeGlobals");
const UniversalAdapterRuntimeModule = require("../lib/runtime/UniversalAdapterRuntimeModule");
const UniversalCapabilitiesRuntimeModule = require("../lib/runtime/UniversalCapabilitiesRuntimeModule");
const UniversalDispatchRuntimeModule = require("../lib/runtime/UniversalDispatchRuntimeModule");

describe("universal capability map runtime module", () => {
	it("derives deterministic capability flags from host-like globals", () => {
		const source = [
			"var __webpack_require__ = {};",
			"__webpack_require__.g = globalThis;",
			new UniversalCapabilitiesRuntimeModule().generate(),
			`module.exports = ${RuntimeGlobals.universalCapabilities};`
		].join("\n");

		const sandbox = {
			module: { exports: null },
			globalThis: {
				process: { versions: { node: "20.0.0" } },
				document: undefined,
				importScripts: undefined
			}
		};

		vm.runInNewContext(source, sandbox);
		expect(sandbox.module.exports).toEqual({
			hasProcess: true,
			hasDOM: false,
			hasWorkerGlobal: false
		});
	});
});

describe("universal adapter runtime module", () => {
	it("exposes stable adapter flags for the detected runtime", () => {
		const source = [
			"var __webpack_require__ = {};",
			"__webpack_require__.g = globalThis;",
			new UniversalCapabilitiesRuntimeModule().generate(),
			new UniversalDispatchRuntimeModule().generate(),
			new UniversalAdapterRuntimeModule().generate(),
			`module.exports = ${RuntimeGlobals.universalAdapter};`
		].join("\n");

		const sandbox = {
			module: { exports: null },
			globalThis: {
				process: { versions: { node: "20.0.0" } },
				document: undefined,
				importScripts: undefined
			}
		};

		vm.runInNewContext(source, sandbox);
		expect(sandbox.module.exports).toEqual(
			expect.objectContaining({
				runtime: "node",
				isNode: true,
				isWorker: false,
				isDOM: false,
				capabilities: expect.objectContaining({
					hasProcess: true,
					hasDOM: false,
					hasWorkerGlobal: false
				})
			})
		);
	});
});

describe("universal dispatch runtime module", () => {
	it("selects runtime in deterministic precedence order", () => {
		const source = [
			"var __webpack_require__ = {};",
			"__webpack_require__.g = globalThis;",
			new UniversalCapabilitiesRuntimeModule().generate(),
			new UniversalDispatchRuntimeModule().generate(),
			`module.exports = ${RuntimeGlobals.universalRuntimeType};`
		].join("\n");

		const nodeLike = {
			module: { exports: null },
			globalThis: {
				process: { versions: { node: "20.0.0" } },
				document: { createElement() {} },
				importScripts() {},
				WorkerGlobalScope: function WorkerGlobalScope() {}
			}
		};
		vm.runInNewContext(source, nodeLike);
		expect(nodeLike.module.exports).toBe("node");

		const workerLike = {
			module: { exports: null },
			globalThis: null
		};
		function WorkerGlobalScope() {}
		workerLike.globalThis = Object.create(WorkerGlobalScope.prototype);
		workerLike.globalThis.importScripts = () => {};
		workerLike.globalThis.WorkerGlobalScope = WorkerGlobalScope;
		vm.runInNewContext(source, workerLike);
		expect(workerLike.module.exports).toBe("worker");

		const domLike = {
			module: { exports: null },
			globalThis: {
				document: { createElement() {} }
			}
		};
		vm.runInNewContext(source, domLike);
		expect(domLike.module.exports).toBe("dom");
	});
});
