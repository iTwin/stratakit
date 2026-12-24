# ADR 004: `@stratakit/foundations` is a peer dependency

Date: 2025-05-01

Related links: [#770](https://github.com/iTwin/stratakit/pull/770), [#865](https://github.com/iTwin/stratakit/issues/865), [#1791](https://github.com/iTwin/stratakit/pull/1791), [#1807](https://github.com/iTwin/stratakit/pull/1807)

**Summary**: `@stratakit/foundations` contains shared React contexts and is the single source of truth for design tokens. These would break if multiple copies were installed. This package is therefore a peer dependency, an error is thrown when multiple instances of it are detected.

Self-contained utilities go in `@stratakit/internal-utils`. Multiple versions of this package can safely coexist, so it must never contain a shared React context.

> [!NOTE]
> Between December 2025 and August 2026, `@stratakit/foundations` was a regular dependency (see [#1122](https://github.com/iTwin/stratakit/pull/1122)). At the time, the plan was to replace all packages with `@stratakit/mui`. This was changed back in [#1791](https://github.com/iTwin/stratakit/pull/1791).
