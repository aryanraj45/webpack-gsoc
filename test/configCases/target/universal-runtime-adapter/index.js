it("exposes universal adapter with lane-specific flags", () => {
	const adapter = __webpack_require__.ua;

	expect(typeof adapter).toBe("object");
	expect(adapter.runtime).toMatch(/node|worker|dom|unknown/);
	expect(typeof adapter.isNode).toBe("boolean");
	expect(typeof adapter.isWorker).toBe("boolean");
	expect(typeof adapter.isDOM).toBe("boolean");
	expect(typeof adapter.capabilities).toBe("object");

	expect(adapter.isNode).toBe(adapter.runtime === "node");
	expect(adapter.isWorker).toBe(adapter.runtime === "worker");
	expect(adapter.isDOM).toBe(adapter.runtime === "dom");
});
