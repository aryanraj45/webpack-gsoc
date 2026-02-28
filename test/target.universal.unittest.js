"use strict";

const { getTargetProperties } = require("../lib/config/target");

describe("universal target", () => {
	it("resolves explicit universal target", () => {
		const p = getTargetProperties("universal", __dirname);
		expect(p.web).toBeNull();
		expect(p.webworker).toBeNull();
		expect(p.node).toBeNull();
		expect(p.nodeBuiltins).toBeNull();
		expect(p.document).toBeNull();
		expect(p.importScripts).toBeNull();
		expect(p.globalThis).toBe(true);
	});
});
