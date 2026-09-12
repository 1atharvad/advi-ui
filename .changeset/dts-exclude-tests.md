---
"advi-ui": patch
---

Exclude test files (`**/*.test.*`) from `.d.ts` declaration generation. `vite-plugin-dts` was attempting to emit a declaration for `tokens.test.ts`, a Vitest file importing `node:fs`/`node:url` that isn't part of the public API, causing noisy (non-fatal) `TS2591` errors on every build.
