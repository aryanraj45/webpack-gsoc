"use strict";

const base = {
	target: ["web", "node"],
	mode: "development",
	experiments: {
		outputModule: true
	},
	output: {
		module: true,
		filename: "[name].mjs",
		chunkLoading: "universal"
	}
};

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{ name: "web", ...base },
	{ name: "node", ...base }
];
