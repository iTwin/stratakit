---
title: List
description: Lists are used to display a collection of items.
links:
  muiDocs: https://mui.com/material-ui/react-list/
  apiReference: "#api-reference"
---

::example{src="mui/List.default" min-width="300px" min-height="200px"}

## StrataKit MUI modifications

- Spacing and sizing has been adjusted to better align with StrataKit's more compact visual design language.
- Added `indented` prop to `List` to control the [indentation](#indented).
  <<<<<<< HEAD
- Added `expanded`, `defaultExpanded`, and `onExpandedChange` props to `ListItem` to support [nested lists](#nested).
  \=======

> > > > > > > origin/main

- The `ListSubheader` component renders as a `<div>` element by default.
- The selected `ListItemButton` component automatically applies the `aria-current` attribute based on its role. Console warnings are emitted when required `aria-current`, `aria-pressed` or `aria-selected` attributes are missing for selectable controls.
- The `subheader` props of `List` is not supported. Use the `ListSubheader` component instead.
- The `color` prop of `ListSubheader` is not supported.
- The `action` prop of `ListButtonItem` is not supported by StrataKit.
- Ripple effect removed from `ListItemButton`. The `centerRipple`, `disableRipple`, `disableTouchRipple`, `focusRipple`, `TouchRippleProps` and `touchRippleRef` props are not supported.

## Examples

### ListItemAvatar

::example{src="mui/List.avatar" min-width="300px" min-height="200px"}

### ListSubheader

::example{src="mui/List.subheader" min-width="300px" min-height="375px"}

### Secondary action

The [`secondaryAction`](https://mui.com/material-ui/api/list-item/#list-item-prop-secondaryAction) prop can be used to show an [**IconButton**](/components/iconbutton), which can be triggered separately from the main `ListItemButton`. In the following example, clicking on the list item text does not trigger any action.

::example{src="mui/List.secondary-action-only" min-height="150px"}

### Indented

Use the `indented` prop of `List` to enable indentation, useful for displaying [nested lists](#nested). Lists nested within indented list are always indented.

::example{src="mui/List.indented" min-height="150px" min-width="300px"}

### Nested

Nest multiple **Lists** to create hierarchical navigation structures. Use `href` prop of `ListItemButton` to render each navigation item as an [`<a>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a). To add disclosure for nested lists, use the `defaultExpanded` prop of `ListItem`. Alternatively, use the `expanded` and `onExpandedChange` props to control the expanded state manually.

::example{src="mui/List.nested" min-height="200px" min-width="300px" vertical-stretch}

## API reference

- [`List`](https://mui.com/material-ui/api/list/)
- [`ListItem`](https://mui.com/material-ui/api/list-item/)
- [`ListItemButton`](https://mui.com/material-ui/api/list-item-button/)
- [`ListItemText`](https://mui.com/material-ui/api/list-item-text/)
- [`ListItemIcon`](https://mui.com/material-ui/api/list-item-icon/)
- [`ListItemAvatar`](https://mui.com/material-ui/api/list-item-avatar/)
- [`ListSubheader`](https://mui.com/material-ui/api/list-subheader/)
