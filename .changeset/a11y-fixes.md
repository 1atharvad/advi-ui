---
"advi-ui": minor
---

Fix several accessibility violations surfaced by enabling `@storybook/addon-a11y` in strict mode (`npm run test:a11y`):

- `Select`/`MultiSelect`: the combobox trigger had no accessible name — `<label for>` doesn't associate with a non-native element carrying an ARIA role. Now wired via `aria-labelledby` (when `label` is set) or `aria-label` (falling back to `placeholder`).
- `FormField`: now clones its child and injects its `id` automatically (when the child doesn't already define one), so a form control used without its own `label` still gets correctly associated with `FormField`'s external label.
- `MultiSelect`: removed an invalid `aria-multiselectable` on the `role="combobox"` trigger (the attribute isn't allowed there — it was already correctly set on the `role="listbox"` popup).
- Added a new `--destructive-text` theme token: `--destructive` is tuned as a *background* color (paired with `--destructive-foreground` for buttons/badges) and doesn't have sufficient contrast as standalone text in dark mode, or as a button-foreground pairing in light mode (now fixed as a side effect of darkening light mode's `--destructive`). `--destructive-text` is tuned separately for error/destructive text rendered directly on a page or surface background. `Input`, `Textarea`, `PasswordInput`, `FormField`, and `Menu`'s destructive item now use it.

Adding a custom theme via `ThemeDefinition` now requires a `destructive-text` entry in `ThemeTokens` — a breaking change for consumers with a fully custom theme (not using `advi-ui`'s built-in themes/modes).
