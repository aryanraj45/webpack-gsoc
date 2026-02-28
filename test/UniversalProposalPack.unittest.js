"use strict";

const path = require("path");
const fs = require("graceful-fs");

describe("universal proposal pack", () => {
	it("contains required narrative sections and render hooks", () => {
		const typstFile = path.resolve(
			process.cwd(),
			".planning/proposal/proposal.typ"
		);
		const typstSource = fs.readFileSync(typstFile, "utf8");

		expect(typstSource).toContain("Design Trade-offs");
		expect(typstSource).toContain("12-Week Milestones");
		expect(typstSource).toContain("Risk and Mitigation Matrix");
		expect(typstSource).toContain("Evaluation Strategy");
		expect(typstSource).toContain("Communication Plan");

		expect(
			fs.existsSync(
				path.resolve(
					process.cwd(),
					".planning/proposal/scripts/render-diagrams.sh"
				)
			)
		).toBe(true);
		expect(
			fs.existsSync(
				path.resolve(
					process.cwd(),
					".planning/proposal/scripts/build-proposal-pdf.sh"
				)
			)
		).toBe(true);
	});
});
