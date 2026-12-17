---
"@stratakit/structures": minor
---

Improved keyboard navigation in `Tree` so that left and right arrow keys move focus between parent and child items when the subtree is expanded. Consumers [using virtualization](https://stratakit.bentley.com/docs/components/tree/#virtualization) may need to update their implementation to enable this behavior.
