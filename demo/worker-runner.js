// ============================================================
// demo/worker-runner.js
//
// POINT AT THIS FILE AND SAY:
//   "This script runs INSIDE a Web Worker — a background thread
//    completely isolated from the browser's main thread.
//    It imports the EXACT SAME bundle file we just used in the
//    browser and in Node.js. No modifications, no separate build."
// ============================================================

// -------------------------------------------------------------------
// This import is the proof: worker-runner loads "universal-bundle.mjs"
// — the same file the browser's <script type="module"> loads,
//   and the same file we piped into Node.js via stdin.
// -------------------------------------------------------------------
import { getEnvironment } from "./dist/universal-bundle.mjs";

// Call the function — inside a Web Worker, getEnvironment() will
// return { name: "Web Worker", ... } because WorkerGlobalScope exists
// but `document` and `process` do not.
const env = getEnvironment();

// -------------------------------------------------------------------
// Web Workers cannot touch the DOM directly.
// Instead, they communicate with the main page via postMessage.
// The index.html page listens for this message and updates the card.
// -------------------------------------------------------------------
self.postMessage(env);
