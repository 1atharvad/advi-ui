---
"advi-ui": patch
---

Fix `Modal` emitting a React "Received `true` for a non-boolean attribute `inert`" console warning when closed. The `inert` DOM attribute now renders as `inert=""` instead of `inert="true"`, matching the correct HTML boolean-attribute convention.
