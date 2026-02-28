"use strict";

const { formatReport } = require("../tooling/universal-proof/format-report");

describe("universal proof matrix report formatter", () => {
	it("emits stable runtime lane ordering with summary counts", () => {
		const report = formatReport({
			lanes: [
				{ runtime: "node", status: "pass" },
				{ runtime: "browser", status: "pass" },
				{ runtime: "worker", status: "fail", error: "boom" }
			]
		});

		expect(report.lanes.map((l) => l.runtime)).toEqual([
			"browser",
			"worker",
			"node"
		]);
		expect(report.summary).toEqual(
			expect.objectContaining({
				total: 3,
				passed: expect.any(Number),
				failed: expect.any(Number)
			})
		);
	});
});
