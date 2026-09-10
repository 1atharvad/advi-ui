---
"advi-ui": patch
---

Fix `Toast` viewport blocking clicks on elements underneath it. `.vi-toast-viewport` is a full-width, `fixed` container that's always in the DOM regardless of whether any toasts are active, and it previously captured pointer events across its entire bounding box. It's now `pointer-events-none`, with individual `.vi-toast` cards opting back into `pointer-events-auto` (already in place), so only the visible toast itself is clickable — everything else in the viewport's box is click-through.
