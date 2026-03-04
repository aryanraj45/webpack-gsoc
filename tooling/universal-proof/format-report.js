"use strict";

const RUNTIME_ORDER = ["browser", "worker", "node"];

const trimError = (error) => {
	if (!error) return undefined;
	const lines = `${error}`.split("\n").map((entry) => entry.trim());
	const line =
		lines.find((entry) =>
			/FAIL|Error|No tests found|Cannot|Expected|Received|TypeError|ReferenceError/.test(
				entry
			)
		) || lines.find((entry) => entry && !entry.startsWith("warning "));
	return line ? line.trim() : undefined;
};

const runtimeRank = new Map(
	RUNTIME_ORDER.map((runtime, index) => [runtime, index])
);

const sortLanes = (lanes) =>
	[...lanes].sort((a, b) => {
		const aRank = runtimeRank.has(a.runtime)
			? runtimeRank.get(a.runtime)
			: Number.MAX_SAFE_INTEGER;
		const bRank = runtimeRank.has(b.runtime)
			? runtimeRank.get(b.runtime)
			: Number.MAX_SAFE_INTEGER;
		if (aRank !== bRank) return aRank - bRank;
		return `${a.runtime}`.localeCompare(`${b.runtime}`);
	});

const formatReport = ({ lanes }) => {
	const normalizedLanes = sortLanes(lanes).map((lane) => {
		const normalized = {
			runtime: lane.runtime,
			status: lane.status,
			fixture: lane.fixture,
			command: lane.command
		};
		const error = trimError(lane.error);
		if (error) normalized.error = error;
		return normalized;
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

module.exports = {
	RUNTIME_ORDER,
	formatReport
};
