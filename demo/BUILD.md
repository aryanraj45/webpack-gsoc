# Demo — webpack `target: "universal"`

## File Structure

```
demo/
├── src/
│   ├── app.js              # Single-entry: environment detection (3 envs)
│   ├── main.js             # Code-split entry: dynamic import (crash test)
│   └── greet.js            # Lazy-loaded chunk (loaded by main.js)
│
├── webpack.config.js       # target:"universal" — single-entry build
├── webpack.web.js          # target:"web"       — comparison build
├── webpack.node.js         # target:"node"      — comparison build
├── webpack.universal.js    # target:"universal" — code-split build
│
├── dist/                   # Single-entry output
│   └── universal-bundle.mjs
├── dist-web/               # target:"web" output (crashes in Node)
├── dist-node/              # target:"node" output (crashes in browser)
├── dist-universal/         # target:"universal" output (works everywhere)
│
├── build-all.js            # Builds all four configs at once
├── test-targets.js         # Runs crash comparison test
│
├── index.html              # Minimal browser + worker proof page
├── worker-runner.js        # Web Worker loader for universal bundle
│
├── DEMO_SCRIPT.md          # Video recording guide
└── BUILD.md                # This file
```

## Quick Start

```bash
cd demo

# Build everything
node build-all.js

# Run the crash comparison
node test-targets.js

# Prove all 3 environments (Node)
node --input-type=module < dist/universal-bundle.mjs

# Prove browser + worker
npx serve . -l 8877
# Open http://localhost:8877
```

## What Each Build Proves

| Build                       | Target        | Works in Node? | Works in Browser? | Works in Worker? |
| --------------------------- | ------------- | :------------: | :---------------: | :--------------: |
| `dist-web/`                 | `"web"`       |     CRASH      |        Yes        |       Yes        |
| `dist-node/`                | `"node"`      |      Yes       |       CRASH       |      CRASH       |
| `dist-universal/`           | `"universal"` |      Yes       |        Yes        |       Yes        |
| `dist/universal-bundle.mjs` | `"universal"` |      Yes       |        Yes        |       Yes        |
