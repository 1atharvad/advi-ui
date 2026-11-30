---
"advi-ui": minor
---

Add `PasswordInput` and `ConfirmDialog` components.

`PasswordInput` is a drop-in replacement for `Input` on password/secret fields, with a built-in reveal/hide toggle (keyboard-accessible).

`ConfirmDialog` is a generic "are you sure?" confirmation dialog for delete/destructive actions, built on top of `Modal` — supports an async `onConfirm` with a pending state, and a highlighted `itemLabel` for the specific item being acted on.
