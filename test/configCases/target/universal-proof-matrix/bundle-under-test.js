"use strict";

const runtimeType =
	__webpack_require__.ut || (__webpack_require__.ua && __webpack_require__.ua.runtime);

module.exports = {
	apiVersion: "1",
	runtime: runtimeType === "dom" ? "browser" : runtimeType
};
