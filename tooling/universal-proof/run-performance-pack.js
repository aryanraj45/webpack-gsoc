"use strict";

const cp = require("child_process");
const path = require("path");
const fs = require("graceful-fs");
const {
	RUNTIMES,
	collectPerformanceDeltas
} = require("./collect-performance-deltas");

const ARTIFACT_FILE = path.resolve(
	process.cwd(),
	"artifacts/universal-performance-pack.json"
);

const parseArgs = (argv) => {
	const result = {
		ci: false
	};

	for (const arg of argv) {
		if (arg === "--ci") result.ci = true;
	}

	return result;
};

const runtimeToBaselineTarget = {
	browser: "web",
	worker: "webworker",
	node: "node"
};

const classifyLaneExecution = (execution) => {
	if (execution.status === 0) return "pass";

	const output = `${execution.stderr || ""}\n${execution.stdout || ""}`;
	if (/(?:^|\n)FAIL\b/m.test(output)) return "fail";
	if (/(?:^|\n)PASS\b/m.test(output)) return "pass";

	return "fail";
};

const runLane = ({ args, env }) => {
	const start = process.hrtime.bigint();
	const execution = cp.spawnSync("yarn", args, {
		cwd: process.cwd(),
		encoding: "utf8",
		stdio: "pipe",
		env: {
			...process.env,
			...env
		}
	});
	const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;
	const status = classifyLaneExecution(execution);

	return {
		status,
		elapsedMs,
		error:
			status === "pass"
				? undefined
				: `${execution.stderr || ""}\n${execution.stdout || ""}`
	};
};

const readBundleSize = (fixtureDir) => {
	const file = path.resolve(process.cwd(), fixtureDir, "bundle-under-test.js");
	return fs.statSync(file).size;
};

const buildMeasurements = () => {
	const baseline = {
		bundleSizeBytes: readBundleSize(
			"test/configCases/target/universal-regression-shield"
		),
		startupMsByRuntime: {}
	};
	const universal = {
		bundleSizeBytes: readBundleSize(
			"test/configCases/target/universal-proof-matrix"
		),
		startupMsByRuntime: {}
	};
	const laneResults = [];

	for (const runtime of RUNTIMES) {
		const baselineTarget = runtimeToBaselineTarget[runtime];
		const baselineResult = runLane({
			args: [
				"test:base",
				"--runTestsByPath",
				"test/ConfigTestCases.basictest.js",
				"--testNamePattern",
				"universal-regression-shield"
			],
			env: {
				UNIVERSAL_REGRESSION_TARGET: baselineTarget
			}
		});
		const universalResult = runLane({
			args: [
				"test:base",
				"--runTestsByPath",
				"test/ConfigTestCases.basictest.js",
				"--testNamePattern",
				"universal-proof-matrix"
			],
			env: {
				UNIVERSAL_PROOF_RUNTIME: runtime
			}
		});

		baseline.startupMsByRuntime[runtime] = baselineResult.elapsedMs;
		universal.startupMsByRuntime[runtime] = universalResult.elapsedMs;

		laneResults.push({
			runtime,
			baseline: baselineResult,
			universal: universalResult
		});
	}

	return {
		baseline,
		universal,
		laneResults
	};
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
	const { baseline, universal, laneResults } = buildMeasurements();
	const report = collectPerformanceDeltas({ baseline, universal });

	report.comparisons = report.comparisons.map((comparison) => {
		const lane = laneResults.find(
			(result) => result.runtime === comparison.runtime
		);
		return {
			...comparison,
			status:
				lane.baseline.status === "pass" && lane.universal.status === "pass"
					? "pass"
					: "fail"
		};
	});

	writeReport(report);
	process.stdout.write(`${ARTIFACT_FILE}\n`);

	const hasFailure = report.comparisons.some(
		(comparison) => comparison.status === "fail"
	);
	if (hasFailure) {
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
