"use strict";

const base = {
	target: "universal",
	mode: "development",
	experiments: {
		outputModule: true
	},
	output: {
		module: true,
		filename: "main.mjs",
		chunkLoading: "universal"
	}
};

const configs = [
	{ name: "browser", ...base },
	{ name: "worker", ...base },
	{ name: "node", ...base }
];

const requestedRuntime = process.env.UNIVERSAL_PROOF_RUNTIME;

/** @type {import("../../../../").Configuration[] | import("../../../../").Configuration} */
module.exports = requestedRuntime
	? configs.filter((config) => config.name === requestedRuntime)
	: configs;
