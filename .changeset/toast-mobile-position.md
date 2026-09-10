---
"advi-ui": patch
---

Fix `Toast` viewport being anchored to the top of the screen on mobile. It now anchors to `bottom-0 left-0` (full width) on mobile, matching the same bottom-right stacking direction used on desktop (`sm:` and up, unchanged), instead of switching direction between breakpoints.
