# ADR 001: Ariakit as the base

Date: 2024-08-12

Related links: [#879](https://github.com/iTwin/stratakit/discussions/879), [#10](https://github.com/iTwin/stratakit/pull/10)

**Summary**: StrataKit components are built on top of [Ariakit](https://ariakit.com/), an unstyled accessibility-focused library of React components. It gives StrataKit a robust, accessible base, and saves time & effort without getting in the way.

## Updates

- 2025-12-08: With the [MUI pivot](./008-mui-pivot.md), base components now come from `@mui/material` but StrataKit still augments them using Ariakit for consistent behavior, accessibility improvements, and [the `render` prop](./010-mui-render-prop.md). Custom components, as in `@stratakit/structures`, are unaffected.
