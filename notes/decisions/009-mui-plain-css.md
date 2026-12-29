# ADR 009: Style MUI using plain CSS

Date: 2025-12-09

Related links: [#1117](https://github.com/iTwin/stratakit/pull/1117), [#1123](https://github.com/iTwin/stratakit/pull/1123)

**Summary**: `@stratakit/mui` styles MUI components using `.css` files that target `.Mui*` classes, instead of using `styleOverrides` (or `styled()` or `sx`). The cascade layers are ordered `reset`, then `mui`, then `stratakit`.

## Updates

- 2026-03-19: StrataKit now uses a custom Emotion `CacheProvider` for injecting default MUI styles. Its `speedy` mode is enabled to work around the content security policy (CSP) in Electron apps built using Studio. ([#1312](https://github.com/iTwin/stratakit/pull/1312))
