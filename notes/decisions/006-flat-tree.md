# ADR 006: Flat `Tree`

Date: 2025-02-05

Related links: [#300](https://github.com/iTwin/stratakit/pull/300), [#252](https://github.com/iTwin/stratakit/pull/252), [#345](https://github.com/iTwin/stratakit/pull/345)

**Summary**: `Tree.Item`s are rendered as a flat list instead of being nested, which makes it compatible with virtualization libraries (without requiring virtualization to be baked into `Tree`). Consumers must pass `aria-level`, `aria-posinset` and `aria-setsize` to every item.
