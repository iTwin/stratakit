# ADR 010: `render` prop instead of `component`

Date: 2026-02-10

Related links: [#1212](https://github.com/iTwin/stratakit/pull/1212)

**Summary**: Consumers can [change the rendered element](https://stratakit.bentley.com/docs/guides/component-customization/) of MUI components using the `render` prop, which `@stratakit/mui` adds to MUI components (using Ariakit's `Role`). The `component` prop is reserved for StrataKit, because the theme uses it to customize MUI components. Passing `component` from outside would break those customizations.

One side effect is that MUI treats every button with a `component` as a non-native button. StrataKit customizes `MuiButtonBase` to work around this. ([#1331](https://github.com/iTwin/stratakit/pull/1331))
