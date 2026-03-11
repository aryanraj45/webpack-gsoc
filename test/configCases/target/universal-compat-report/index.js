import fs from "fs";
import os from "os";

it("should compile with runtime-sensitive imports", () => {
	expect(typeof fs.readFileSync).toBe("function");
	expect(typeof os.platform).toBe("function");
});
