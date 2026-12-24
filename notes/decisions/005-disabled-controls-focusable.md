# ADR 005: Disabled controls are focusable

Date: 2024-08-13

Related links: [#10](https://github.com/iTwin/stratakit/pull/10), [#2205](https://github.com/iTwin/stratakit/discussions/2205)

**Summary**: Disabled controls remain focusable, so that keyboard and screen reader users can find them and read their tooltips. Consumers pass the `disabled` prop, and StrataKit internally transforms it into `aria-disabled` and blocks clicks. This is handled by Ariakit's `accessibleWhenDisabled` prop. The decision was carried over from [iTwinUI](https://github.com/iTwin/iTwinUI/pull/1461).

### Updates

- 2025-12-18: With the [MUI pivot](./008-mui-pivot.md), components from `@mui/material` do _not_ follow this decision yet (they uses the native `disabled` attribute). The goal is to make MUI buttons focusable too, as tracked in [mui/material-ui#32917](https://github.com/mui/material-ui/issues/32917).
