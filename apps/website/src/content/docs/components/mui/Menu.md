---
title: Menu
description: Dropdown menus are used to display a list of quick actions in a floating surface.
links:
  muiDocs: https://mui.com/material-ui/react-menu/
  apiReference: "#api-reference"
---

::example{src="mui/Menu.default"}

## StrataKit MUI modifications

- Restyled using StrataKit's visual language.
- Removed [`role="dialog"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/dialog_role) semantics from the [`paper`](https://mui.com/material-ui/api/menu/#Menu-css-MuiMenu-paper) slot.
- Changed underlying element of [`MenuList`](https://mui.com/material-ui/api/menu-list/) from `<ul>` to `<div>` when rendered with `role="menu"` to properly support [menu item groups](#groups).
- Changed underlying element of [`MenuItem`](https://mui.com/material-ui/api/menu-item/) from `<li>` to `<button>` when rendered within a `MenuList` with `role="menu"`.
- Added fallback mechanism for automatically labelling the [`list`](https://mui.com/material-ui/api/menu/#Menu-css-MuiMenu-list) slot using the trigger element (`anchorEl`).
- Includes full `forced-colors` support.
- `disableScrollLock` is used to prevent scroll locking when the menu is open.
- The default [`container`](https://mui.com/material-ui/api/popover/#popover-prop-container) now resolves from StrataKit's portal context, which defaults to [root portal container](/components/root/#portal-container).
- The `autoFocus` and `disableAutoFocusItem` props are not supported.
- The `action`, `dense`, and `focusVisibleClassname` props of `MenuItem` are not supported.
- Ripple effect removed. The `centerRipple`, `disableRipple`, `disableTouchRipple`, `focusRipple`, `TouchRippleProps`, and `touchRippleRef` props of `MenutItem` are not supported.

## Examples

### Dense

Pass the [`dense`](https://mui.com/material-ui/api/list/#list-prop-dense) prop through [`slotProps.list`](https://mui.com/material-ui/api/menu/#menu-prop-slotProps) to make the **Menu** smaller. This is useful when space is limited, or when the **Menu** is triggered by a small button.

The `dense` prop is also available via [`MenuList`](https://mui.com/material-ui/api/menu-list/).

::example{src="mui/Menu.dense"}

### Selectable

To make `MenuItem`s selectable, override the default `role` to either:

- [`role="menuitemradio"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/menuitemradio_role) when only one item within a group is selectable
- [`role="menuitemcheckbox"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/menuitemcheckbox_role) when the items are individually selectable.

With the appropriate role in place, use the [`selected`](https://mui.com/material-ui/api/menu-item/#menu-item-prop-selected) prop to mark the selected item(s). This will automatically add the [`aria-checked="true"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-checked) attribute to go along with the role.

::example{src="mui/Menu.selectable"}

:::caution[Labelling the menu button]

Make sure the triggering button starts with a predictable label that stays consistent regardless of the selected item. In the example above, the text "Sort by:" remains stable, while the text following it changes based on the selected item. This allows assistive technology users to easily find and operate the menu button.

:::

### Groups

To group related menu items together, wrap them in an element with [`role="group"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/group_role) semantics. Each group should be labelled by a [`ListSubheader`](https://mui.com/material-ui/api/list-subheader/) to help users understand the purpose or category of items within it. Additionally, use the [`divider`](https://mui.com/material-ui/api/menu-item/#menu-item-prop-divider) prop to visually separate the groups.

::example{src="mui/Menu.group"}

### Submenu

The **Menu** component does not support nested submenus out of the box. To build a submenu, use a third-party library such as [Ariakit](https://ariakit.com/examples/menu-nested), which implements nested submenus accessibly, and style it to match the **Menu**.

::example{src="mui/Menu.submenu"}

## ✅ Do

- Consider adding a chevron icon to the element that triggers a **Menu**. This helps indicate to users that the element reveals additional actions, rather than performing an immediate action itself.

## API reference

- [`Menu`](https://mui.com/material-ui/api/menu/)
- [`MenuItem`](https://mui.com/material-ui/api/menu-item/)
