"use strict";

const RUNTIMES = ["browser", "worker", "node"];

const average = (values) => {
	if (!values.length) return 0;
	return values.reduce((total, value) => total + value, 0) / values.length;
};

const collectPerformanceDeltas = ({ baseline, universal }) => {
	const comparisons = RUNTIMES.map((runtime) => {
		const baselineStartupMs = baseline.startupMsByRuntime[runtime];
		const universalStartupMs = universal.startupMsByRuntime[runtime];
		return {
			runtime,
			baselineStartupMs,
			universalStartupMs,
			startupOverheadMs: universalStartupMs - baselineStartupMs
		};
	});

	const startupOverheadMs = average(
		comparisons.map((comparison) => comparison.startupOverheadMs)
	);

	return {
		generatedAt: new Date().toISOString(),
		metrics: {
			bundleSizeDeltaBytes:
				universal.bundleSizeBytes - baseline.bundleSizeBytes,
			startupOverheadMs
		},
		comparisons
	};
};

module.exports = {
	RUNTIMES,
	collectPerformanceDeltas
};
