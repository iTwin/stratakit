---
title: IconButton
description: Icon buttons are compact buttons used for toolbar and supplementary actions.
links:
  muiDocs: https://mui.com/material-ui/react-button/#icon-button
  apiReference: "#api-reference"
---

::example{src="mui/IconButton.default"}

## Use cases

Make sure the **IconButton** is suitable for your use case. There may be other, more appropriate components available.

| Use case                                                                                                                               | [Button](/components/button) | [IconButton](/components/iconbutton) | [ToggleButton](/components/togglebutton) |
| -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------ | ---------------------------------------- |
| Call-to-action                                                                                                                         | ✅                           | ❌                                   | ❌                                       |
| Commit/submit (modal, workflow, form)                                                                                                  | ✅                           | ❌                                   | ❌                                       |
| Trigger an action within a [toolbar](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/toolbar_role)     | ❌                           | ✅                                   | ❌                                       |
| Table cell (inline action)                                                                                                             | ❌                           | ✅                                   | ❌                                       |
| Group related options within a [toolbar](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/toolbar_role) | ❌                           | ❌                                   | ✅                                       |

## StrataKit MUI modifications

- The `action` prop is not supported.
- The `LinkComponent` prop is not supported. Use the more flexible `render` prop instead.
- Ripple effect removed. The `centerRipple`, `disableRipple`, `disableFocusRipple`, `disableTouchRipple`, `focusRipple`, `TouchRippleProps` and `touchRippleRef` props are not supported.
- The `"default"`, `"info"`, `"success"`, `"warning"`, `"inherit"` colors have been removed. The default color is now `"secondary"`.
- The `size` options (`"small"`, `"medium"`, `"large"`) have all been decreased in height.
- A `label` prop has been added. When specified, it is used as the **IconButton's** accessible name and is also shown in a tooltip on hover and focus. This is the recommended way to set the accessible name and tooltip.
- The `title` prop is automatically mapped to `label` as a fallback, providing better compatibility with external components that use the native `title` attribute.
- A `labelPlacement` prop has been added to control the placement of a tooltip that is shown when the `label` prop is specified.
- Added [`variant`](#variants) prop.
- The `edge` prop accepts `"both"`, in addition to `"start"` and `"end"`, to apply a negative margin on both sides.

## Examples

### Badge

Use a [**Badge**](/components/badge) component to indicate the functionality behind the **IconButton** is in need of attention. For example, an **IconButton** for notifications can indicate _unread_ notifications.

::example{src="mui/Badge.default"}

Make sure to provide an accessible description in the form of a visually hidden text explaining the significance of the badge's presence. In this case, the value is _"You have 4 unread notifications"_.

### Sizes

The [`size`](https://mui.com/material-ui/api/icon-button/#icon-button-prop-size) prop can be used to control the overall size of the **IconButton**. The size of the [**Icon**](/components/icon) must be set separately.

- **Small:** Use in compact interfaces where space is limited.
- **Medium:** Default size, suitable for most use cases.
- **Large:** Use in spacious layouts where a more prominent button is needed.

::example{src="mui/IconButton.sizes"}

### Variants

The `variant` prop can be used to control the visual look of the **IconButton**.

- **Icon:** Default variant, suitable for most cases.
- **Outlined:** Adds a border for greater emphasis. Use when a standalone icon button needs more visual weight to clearly convey that it's interactive.

::example{src="mui/IconButton.variants"}

### Colors

- **Secondary:** The default, neutral color. If unsure, use this.
- **Primary:** Reserved for key actions, tools, and call-to-actions. Use sparingly—one per page or section. Multiple accent-colored buttons dilute impact and create visual noise.
- **Error:** Reserved for destructive or potentially harmful actions, such as deleting content. Use sparingly to avoid desensitizing users to its significance.

::example{src="mui/IconButton.colors"}

## ✅ Do

- Use the `label` prop to provide an accessible name and tooltip for the **IconButton**.
- Use in [toolbars](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/toolbar_role).
- Use it only when a stand-alone icon effectively communicates the action.

## 🚫 Don't

- Don't use to replace buttons.
- Don't use if an icon doesn't clearly convey the action. Use a [**Button**](/components/button) with a text label or a more suitable icon.
- Don't set both `title` and `label` at the same time. Use only `label` instead.

## API reference

- [`IconButton`](https://mui.com/material-ui/api/icon-button/)
- [`ButtonBase`](https://mui.com/material-ui/api/button-base/)
