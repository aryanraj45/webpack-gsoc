"use strict";

describe("universal performance pack report", () => {
	it("captures explicit universal performance deltas", () => {
		const {
			collectPerformanceDeltas
		} = require("../tooling/universal-proof/collect-performance-deltas");

		const report = collectPerformanceDeltas({
			baseline: {
				bundleSizeBytes: 1500,
				startupMsByRuntime: {
					browser: 5,
					worker: 4,
					node: 3
				}
			},
			universal: {
				bundleSizeBytes: 1700,
				startupMsByRuntime: {
					browser: 6,
					worker: 5,
					node: 4
				}
			}
		});

		expect(report.metrics.bundleSizeDeltaBytes).toEqual(expect.any(Number));
		expect(report.metrics.startupOverheadMs).toEqual(expect.any(Number));
		expect(report.comparisons).toEqual(
			expect.arrayContaining([
				expect.objectContaining({ runtime: "browser" }),
				expect.objectContaining({ runtime: "worker" }),
				expect.objectContaining({ runtime: "node" })
			])
		);
	});
});
