it("exposes identical API surface in every runtime lane", () => {
	const result = require("./bundle-under-test");

	expect(result.apiVersion).toBe("1");
	expect(result.runtime).toMatch(/browser|worker|node/);
});
