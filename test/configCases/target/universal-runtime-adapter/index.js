it("exposes universal adapter with lane-specific flags", () => {
	const adapter = __webpack_require__.ua;

	expect(adapter).toEqual(
		expect.objectContaining({
			runtime: expect.stringMatching(/node|worker|dom|unknown/),
			isNode: expect.any(Boolean),
			isWorker: expect.any(Boolean),
			isDOM: expect.any(Boolean),
			capabilities: expect.any(Object)
		})
	);

	expect(adapter.isNode).toBe(adapter.runtime === "node");
	expect(adapter.isWorker).toBe(adapter.runtime === "worker");
	expect(adapter.isDOM).toBe(adapter.runtime === "dom");
});
