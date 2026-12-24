# ADR 003: Icons as SVG symbols

Date: 2024-09-05

Related links: [#42](https://github.com/iTwin/stratakit/pull/42), [#802](https://github.com/iTwin/stratakit/discussions/802), [#888](https://github.com/iTwin/stratakit/pull/888)

**Summary**: `@stratakit/icons` contains standalone `.svg` files with multiple `<symbol>`s. SVG content must never be inlined inside JSX.

The `href` prop of the `Icon` component works like the `href` of a `<use>` element and accepts a URL to any symbol, including custom ones. The `size` prop only affects CSS size and does not choose the symbol. This keeps the `Icon` component decoupled from `@stratakit/icons`, so new symbols don't need new props. If the URL has no fragment, `Icon` appends `#icon`. This can't be removed yet, because URLs without a fragment [only work in Chrome](https://github.com/iTwin/stratakit/pull/1840).

## Updates

- 2026-09-10: Every icon now has type-safe named exports that include the symbol hash ([#947](https://github.com/iTwin/stratakit/discussions/947)).
- 2026-09-17: Filled icons are added as new symbols in the existing `.svg` file ([#1828](https://github.com/iTwin/stratakit/discussions/1828)).
