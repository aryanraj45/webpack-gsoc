it("prefers universal export condition", () => {
	const value = require("pkg");
	expect(value).toBe("universal-condition");
});
