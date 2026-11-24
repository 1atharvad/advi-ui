---
"advi-ui": minor
---

Add `Avatar` and `Alert` components.

`Avatar` renders a circular image with an automatic fallback (initials, an icon, anything) when `src` is missing or fails to load — no broken-image icon. Supports `sm`/`default`/`lg`/`xl` sizes.

`Alert` is an inline, persistent status message (`default`/`success`/`error`/`warning`/`info` variants, each with a sensible default icon), for in-page context like form validation summaries or page-level warnings — distinct from the transient `Toast`. Supports an optional `title`, a dismiss button via `dismissible`/`onDismiss`, and `icon={null}` to render no icon.
