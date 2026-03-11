"use strict";

require("./helpers/warmup-webpack");

const path = require("path");
const webpack = require("..");

describe("universal target validation", () => {
	it("accepts output.chunkLoading=universal with target universal", () => {
		expect(() => {
			webpack({
				context: path.join(__dirname, "fixtures"),
				entry: "./a",
				target: "universal",
				experiments: {
					outputModule: true
				},
				output: {
					path: path.join(__dirname, "js", "universal-target-validation"),
					module: true,
					chunkLoading: "universal"
				}
			});
		}).not.toThrow();
	});

	it("rejects output.chunkLoading=require with target universal", () => {
		expect(() => {
			webpack({
				context: path.join(__dirname, "fixtures"),
				entry: "./a",
				target: "universal",
				experiments: {
					outputModule: true
				},
				output: {
					path: path.join(__dirname, "js", "universal-target-validation"),
					module: true,
					chunkLoading: "require"
				}
			});
		}).toThrow(
			'configuration.output.chunkLoading: "require" is not supported with target "universal". Use output.chunkLoading: "universal" (or unset it).'
		);
	});
});
