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

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{ name: "dom", ...base },
	{ name: "worker", ...base },
	{ name: "node", ...base }
];
