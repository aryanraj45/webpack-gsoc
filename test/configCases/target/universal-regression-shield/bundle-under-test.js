"use strict";

let runtime = "web";

if (typeof importScripts === "function") {
	runtime = "webworker";
} else if (
	typeof process !== "undefined" &&
	process &&
	process.versions &&
	process.versions.node
) {
	runtime = "node";
}

module.exports = {
	apiVersion: "baseline-1",
	runtime
};
