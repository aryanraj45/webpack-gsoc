"use strict";

describe("universal regression shield report", () => {
	it("locks deterministic baseline lane ordering and strict summary", () => {
		const {
			formatRegressionShieldReport
		} = require("../tooling/universal-proof/run-regression-shield");

		const report = formatRegressionShieldReport([
			{ target: "node", status: "pass" },
			{ target: "webworker", status: "pass" },
			{ target: "web", status: "pass" }
		]);

		expect(report.lanes.map((l) => l.target)).toEqual([
			"web",
			"webworker",
			"node"
		]);
		expect(report.summary).toEqual({ total: 3, passed: 3, failed: 0 });
	});
});
