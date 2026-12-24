# ADR 008: MUI pivot

Date: 2025-12-08 (through 2026-09-04)

Related links: [#1116](https://github.com/iTwin/stratakit/discussions/1116), [#1377](https://github.com/iTwin/stratakit/discussions/1377), [#1845](https://github.com/iTwin/stratakit/discussions/1845)

**Summary**: StrataKit's component catalogue will now consist of themed [Material UI (MUI)](https://mui.com/material-ui/) components. StrataKit will _not_ wrap these components (i.e. consumers will import from `@mui/material` directly); instead, these components will be heavily customized through theme overrides in `@stratakit/mui`. These customizations are necessary to tailor these components to StrataKit's more sophisticated design language, to remove features that don't belong in StrataKit, and to improve accessibility.

Any equivalent components in `@stratakit/bricks` will be [deprecated](https://github.com/iTwin/stratakit/pull/1487). More specialized, custom components will continue to live in a separate, MUI-agnostic `@stratakit/structures` package. This package [does not depend](https://github.com/iTwin/stratakit/issues/1355#issuecomment-4303342333) on `@mui/material` or `@stratakit/mui`.

## Updates

- 2026-09-04: As part of `@stratakit/mui@1.0`, unsupported MUI APIs were either removed using type augmentation or marked as `@deprecated`. ([#1577](https://github.com/iTwin/stratakit/discussions/1577) and [#1686](https://github.com/iTwin/stratakit/pull/1686))
