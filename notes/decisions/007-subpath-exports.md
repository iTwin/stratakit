# ADR 007: Subpath exports

Date: 2025-02-27

Related links: [#405](https://github.com/iTwin/stratakit/discussions/405), [#773](https://github.com/iTwin/design-system/pull/773)

**Summary**: All StrataKit components are available via subpath exports, so that consumers can import only the ones they need (without needing to import from a single barrel).

The original intent was to use the subpaths for exposing additional composition APIs that are not available in the barrel (e.g. see [#763](https://github.com/iTwin/stratakit/pull/763)), but this was never fully realized across all components.
