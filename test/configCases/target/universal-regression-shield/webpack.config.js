"use strict";

const base = {
	mode: "development",
	output: {
		filename: "main.js"
	}
};

const configs = [
	{ name: "web", target: "web", ...base },
	{ name: "webworker", target: "webworker", ...base },
	{ name: "node", target: "node", ...base }
];

const requestedTarget = process.env.UNIVERSAL_REGRESSION_TARGET;

/** @type {import("../../../../").Configuration[] | import("../../../../").Configuration} */
module.exports = requestedTarget
	? configs.filter((config) => config.name === requestedTarget)
	: configs;
