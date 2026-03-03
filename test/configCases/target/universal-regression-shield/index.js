it("keeps baseline targets stable in each lane", () => {
	const result = require("./bundle-under-test");

	expect(result.apiVersion).toBe("baseline-1");
	expect(result.runtime).toMatch(/web|webworker|node/);
});
