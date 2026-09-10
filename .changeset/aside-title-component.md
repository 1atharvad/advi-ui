---
"advi-ui": patch
---

Fix `PageAside`'s `title` not rendering (or getting clipped) when passed a custom component instead of plain text, in the collapsed rail state. `title` now also accepts `(open: boolean) => React.ReactNode` — matching `footer`'s existing pattern — so a compact version can be rendered for the collapsed rail and the full component when open, instead of it silently overflowing/clipping. Its wrapping element also changed from `<span>` to `<div>`, since `title` may now be block-level content.
