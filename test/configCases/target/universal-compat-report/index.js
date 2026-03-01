import fs from "fs";
import { Worker } from "worker_threads";

it("should compile with runtime-sensitive imports", () => {
	expect(typeof fs.readFileSync).toBe("function");
	expect(typeof Worker).toBe("function");
});
