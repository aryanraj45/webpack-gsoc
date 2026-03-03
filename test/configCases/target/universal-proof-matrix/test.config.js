"use strict";

module.exports = {
	moduleScope(scope, options) {
		if (options.name === "node") {
			scope.process = { versions: { node: "20.0.0" } };
			delete scope.document;
			delete scope.importScripts;
			delete scope.WorkerGlobalScope;
			return;
		}

		if (options.name === "browser") {
			scope.document = { createElement() {} };
			delete scope.process;
			delete scope.importScripts;
			delete scope.WorkerGlobalScope;
			return;
		}

		if (options.name === "worker") {
			function WorkerGlobalScope() {}
			Object.setPrototypeOf(scope, WorkerGlobalScope.prototype);
			scope.WorkerGlobalScope = WorkerGlobalScope;
			scope.importScripts = () => {};
			delete scope.process;
			delete scope.document;
		}
	},
	findBundle() {
		return ["./main.mjs"];
	}
};
