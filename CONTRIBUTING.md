# Contributing

## Setup

```bash
npm install
npm run storybook
```

## Conventions

- **Component files** live in `src/components/ui/` (primitives: buttons, inputs, overlays, etc.) or `src/components/` (larger, opinionated components).
- **Styles** are SCSS, one file per component in `src/styles/ui/` or `src/styles/components/`, using a `vi-*` BEM-style class namespace (e.g. `.vi-carousel-slide`). Wire new files into `src/styles/base.scss`.
- **Exports** — every public component is re-exported from `src/index.ts`.
- **Stories** — every component needs a Storybook story under `src/stories/`, with a props table and runnable code snippets in `docs.source.code` (see any existing `*.stories.tsx` for the pattern).
- **Icons** default to [lucide-react](https://lucide.dev); expose an icon-override prop where it makes sense (see the README's Icons section).
- **Peer dependencies** — `react`, `react-dom`, `gsap`, `@gsap/react`, and `lucide-react` are peer dependencies, not bundled. Don't add a new runtime dependency without checking whether it should be a peer instead.

## Before opening a PR

```bash
npm run lint
npm run build:lib
npm test
```

## Changesets

Any change that affects the published package needs a changeset:

```bash
npm run changeset
```

Pick `patch` for fixes, `minor` for new components/props, `major` for breaking changes. This drives the version bump and `CHANGELOG.md` entry on release — see the `release` job in `.github/workflows/ci.yml`.
