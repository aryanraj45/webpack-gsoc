it("reports node when process is present", () => {
	expect(__webpack_require__.ut).toBe("node");
});

it("exposes capability map object", () => {
	expect(typeof __webpack_require__.uc).toBe("object");
	expect(typeof __webpack_require__.uc.hasProcess).toBe("boolean");
	expect(typeof __webpack_require__.uc.hasDOM).toBe("boolean");
	expect(typeof __webpack_require__.uc.hasWorkerGlobal).toBe("boolean");
});
