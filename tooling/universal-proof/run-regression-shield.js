"use strict";

const cp = require("child_process");
const path = require("path");
const fs = require("graceful-fs");

const TARGETS = ["web", "webworker", "node"];
const FIXTURE = "test/configCases/target/universal-regression-shield";
const TEST_PATH = "test/ConfigTestCases.basictest.js";
const ARTIFACT_FILE = path.resolve(
	process.cwd(),
	"artifacts/universal-regression-shield.json"
);

const parseArgs = (argv) => {
	const result = {
		ci: false,
		target: undefined
	};

	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		if (arg === "--ci") {
			result.ci = true;
			continue;
		}
		if (arg === "--target") {
			result.target = argv[i + 1];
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

const targetRank = new Map(TARGETS.map((target, index) => [target, index]));

const formatRegressionShieldReport = (lanes) => {
	const normalizedLanes = [...lanes].sort((a, b) => {
		const aRank = targetRank.has(a.target)
			? targetRank.get(a.target)
			: Number.MAX_SAFE_INTEGER;
		const bRank = targetRank.has(b.target)
			? targetRank.get(b.target)
			: Number.MAX_SAFE_INTEGER;
		if (aRank !== bRank) return aRank - bRank;
		return `${a.target}`.localeCompare(`${b.target}`);
	});

	return {
		lanes: normalizedLanes,
		summary: {
			total: normalizedLanes.length,
			passed: normalizedLanes.filter((lane) => lane.status === "pass").length,
			failed: normalizedLanes.filter((lane) => lane.status === "fail").length
		}
	};
};

const runBaselineLane = (target) => {
	const args = [
		"test:base",
		"--runTestsByPath",
		TEST_PATH,
		"--testNamePattern",
		"universal-regression-shield"
	];
	const command = ["yarn", ...args].join(" ");
	const execution = cp.spawnSync("yarn", args, {
		cwd: process.cwd(),
		encoding: "utf8",
		stdio: "pipe",
		env: {
			...process.env,
			UNIVERSAL_REGRESSION_TARGET: target
		}
	});

	const status = classifyLaneExecution(execution);
	const lane = {
		target,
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
	const targets = args.target ? [args.target] : TARGETS;

	for (const target of targets) {
		if (!TARGETS.includes(target)) {
			throw new Error(`Unknown regression target lane: ${target}`);
		}
	}

	const lanes = targets.map(runBaselineLane);
	const report = formatRegressionShieldReport(lanes);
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
	TARGETS,
	classifyLaneExecution,
	formatRegressionShieldReport
};
