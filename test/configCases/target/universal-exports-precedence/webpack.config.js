"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "universal",
	mode: "development",
	experiments: {
		outputModule: true
	},
	output: {
		module: true,
		chunkLoading: "universal"
	}
};
