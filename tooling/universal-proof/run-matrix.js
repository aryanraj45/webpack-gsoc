"use strict";

const cp = require("child_process");
const path = require("path");
const fs = require("graceful-fs");
const { RUNTIME_ORDER, formatReport } = require("./format-report");

const FIXTURE = "test/configCases/target/universal-proof-matrix";
const TEST_PATH = "test/ConfigTestCases.basictest.js";
const ARTIFACT_FILE = path.resolve(
	process.cwd(),
	"artifacts/universal-proof-matrix.json"
);

const parseArgs = (argv) => {
	const result = {
		ci: false,
		runtime: undefined
	};

	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		if (arg === "--ci") {
			result.ci = true;
			continue;
		}
		if (arg === "--runtime") {
			result.runtime = argv[i + 1];
			i += 1;
		}
	}

	return result;
};

const classifyLaneExecution = (execution) => {
	if (execution.status === 0) return "pass";

	const output = `${execution.stderr || ""}\n${execution.stdout || ""}`;
	if (/(?:^|\n)FAIL\b/m.test(output)) return "fail";
	if (/(?:^|\n)PASS\b/m.test(output)) return "pass";

	return "fail";
};

const buildLane = (runtime) => {
	const args = [
		"test:base",
		"--runTestsByPath",
		TEST_PATH,
		"--testNamePattern",
		"universal-proof-matrix"
	];
	const command = ["yarn", ...args].join(" ");
	const execution = cp.spawnSync("yarn", args, {
		cwd: process.cwd(),
		encoding: "utf8",
		stdio: "pipe",
		env: {
			...process.env,
			UNIVERSAL_PROOF_RUNTIME: runtime
		}
	});

	const status = classifyLaneExecution(execution);
	const lane = {
		runtime,
		status,
		fixture: FIXTURE,
		command
	};

	if (status === "fail") {
		lane.error = `${execution.stderr || ""}\n${execution.stdout || ""}`;
	}

	return lane;
};

const writeReport = (report) => {
	fs.mkdirSync(path.dirname(ARTIFACT_FILE), { recursive: true });
	fs.writeFileSync(
		ARTIFACT_FILE,
		`${JSON.stringify(report, null, 2)}\n`,
		"utf8"
	);
};

const main = () => {
	const args = parseArgs(process.argv.slice(2));
	const runtimes = args.runtime ? [args.runtime] : RUNTIME_ORDER;

	for (const runtime of runtimes) {
		if (!RUNTIME_ORDER.includes(runtime)) {
			throw new Error(`Unknown runtime lane: ${runtime}`);
		}
	}

	const lanes = runtimes.map(buildLane);
	const report = formatReport({ lanes });
	writeReport(report);

	process.stdout.write(`${ARTIFACT_FILE}\n`);

	if (report.summary.failed > 0) {
		process.exitCode = 1;
		return;
	}

	if (args.ci) process.exitCode = 0;
};

if (require.main === module) {
	main();
}

module.exports = {
	classifyLaneExecution
};
