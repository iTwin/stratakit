---
"@stratakit/mui": minor
---

Changed underlying element of [`MenuList`](https://mui.com/material-ui/api/menu-list/) from `<ul>` to `<div>` when rendered with `role="menu"`. [`MenuItem`s](https://mui.com/material-ui/api/menu-item/) rendered in such menus are changed from `<li>` to `<button>`. This is needed to properly support grouping of [`Menu`](https://mui.com/material-ui/api/menu/) items.
