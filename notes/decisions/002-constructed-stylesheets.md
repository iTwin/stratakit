# ADR 002: Load CSS using constructed stylesheets

Date: 2024-08-09

Related links: [#6](https://github.com/iTwin/stratakit/pull/6), [#640 (comment)](https://github.com/iTwin/stratakit/pull/640#discussion_r2066864717), [#826](https://github.com/iTwin/stratakit/issues/826), [#1108](https://github.com/iTwin/stratakit/pull/1108)

**Summary**: StrataKit packages don't export `.css` files and don't use non-standard `.css` imports. The `Root` component injects CSS into the page using `adoptedStyleSheets`. This avoids duplicated stylesheets and other tooling issues, and it gives StrataKit the ability to insert styles into different places (e.g. shadow roots and popup windows) and in the correct order.

## Updates

- 2025-10-02: `Root` no longer detects popup windows and shadow roots automatically. Consumers must pass the `rootNode` prop instead. ([#958](https://github.com/iTwin/stratakit/pull/958))
- 2025-12-03: Each package now contains its own CSS, using a `useInit()` hook in its components. ([#1085](https://github.com/iTwin/stratakit/pull/1085), [#1108](https://github.com/iTwin/stratakit/pull/1108))
