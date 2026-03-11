"use strict";

const fs = require("fs");
const path = require("path");

describe("universal proof runners", () => {
	const originalArgv = [...process.argv];
	const originalExitCode = process.exitCode;

	afterEach(() => {
		jest.resetModules();
		jest.restoreAllMocks();
		jest.unmock("child_process");
		jest.unmock("graceful-fs");
		process.argv = [...originalArgv];
		process.exitCode = originalExitCode;
	});

	const loadMatrixModule = () => {
		jest.doMock("child_process", () => ({
			spawnSync: jest.fn(() => ({
				status: 0,
				stdout: "",
				stderr: "PASS test/ConfigTestCases.basictest.js\n"
			}))
		}));
		jest.doMock("graceful-fs", () => ({
			mkdirSync: jest.fn(),
			writeFileSync: jest.fn()
		}));
		jest.spyOn(process.stdout, "write").mockReturnValue(true);
		process.argv = [
			"node",
			"tooling/universal-proof/run-matrix.js",
			"--runtime",
			"node"
		];

		let loaded;
		jest.isolateModules(() => {
			loaded = require("../tooling/universal-proof/run-matrix");
		});
		return loaded;
	};

	it("treats passing matrix output as pass despite noisy exit status", () => {
		const { classifyLaneExecution } = loadMatrixModule();

		expect(
			classifyLaneExecution({
				status: 1,
				stdout: "",
				stderr:
					"warning ../../../../package.json: No license field\nPASS test/ConfigTestCases.basictest.js (63 MB heap size)\n"
			})
		).toBe("pass");
	});

	it("treats passing regression shield output as pass despite noisy exit status", () => {
		const {
			classifyLaneExecution
		} = require("../tooling/universal-proof/run-regression-shield");

		expect(
			classifyLaneExecution({
				status: 1,
				stdout: "",
				stderr:
					"warning ../../../../package.json: No license field\nPASS test/ConfigTestCases.basictest.js (63 MB heap size)\n"
			})
		).toBe("pass");
	});

	it("treats passing performance pack output as pass despite noisy exit status", () => {
		const {
			classifyLaneExecution
		} = require("../tooling/universal-proof/run-performance-pack");

		expect(typeof classifyLaneExecution).toBe("function");
		expect(
			classifyLaneExecution({
				status: 1,
				stdout: "",
				stderr:
					"warning ../../../../package.json: No license field\nPASS test/ConfigTestCases.basictest.js (63 MB heap size)\n"
			})
		).toBe("pass");
	});
});

describe("universal compat fixture coverage", () => {
	it("covers fs and os in the compat report fixture warnings", () => {
		const fixtureSource = fs.readFileSync(
			path.join(
				__dirname,
				"configCases/target/universal-compat-report/index.js"
			),
			"utf8"
		);

		const warnings = require("./configCases/target/universal-compat-report/warnings");

		expect(fixtureSource).toContain('import fs from "fs";');
		expect(fixtureSource).toContain('import os from "os";');
		expect(fixtureSource).not.toContain('import path from "path";');
		expect(warnings).toEqual([
			[/\[universal-builtins\] built-in module "fs"/],
			[/\[universal-compat\] runtime-sensitive modules detected: fs, os/]
		]);
	});
});
