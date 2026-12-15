---
title: Select
description: Selects are a form input offering a dropdown menu of predefined options.
links:
  muiDocs: https://mui.com/material-ui/react-select/
  apiReference: "#api-reference"
---

::example{src="mui/Select.default"}

## Use cases

Make sure the **Select** is suitable for your use case. There may be other, more appropriate components available.

| Use case                                   | [Select](/components/select) | [Menu](/components/menu) |
| ------------------------------------------ | ---------------------------- | ------------------------ |
| Choosing an input value (e.g. a user role) | ✅                           | ❌                       |
| Form input                                 | ✅                           | ❌                       |
| Triggering an action or setting a state    | ❌                           | ✅                       |
| Grouping related commands                  | ❌                           | ✅                       |

## StrataKit MUI modifications

Modifications to `NativeSelect`:

- The `color` and `disableInjectingGlobalStyles` props are not supported via `InputBase`.
- The `disableUnderline` prop is not supported via `Input`. Changed the default value to `true`.
- The `variant` prop supports the `"contained"` (default) and `"outlined"` values. MUI's `"standard"` and `"filled"` variants are not supported.
- Restyled using StrataKit's visual language.

Modifications to `Select`:

- The `color`, `disableInjectingGlobalStyles`, `disableUnderline`, `IconComponent`, and `notched` props are not supported.
- The `variant` prop supports the `"contained"` (default) and `"outlined"` values. MUI's `"standard"` and `"filled"` variants are not supported.
- Restyled using StrataKit's visual language.
- The active option implementation and styling differ from the default approach. A checkmark icon has been added using a pseudo-element.
- Includes full `forced-colors` support.
- The `color` prop is not supported.
- The default [`container`](https://mui.com/material-ui/api/popover/#popover-prop-container) of the [`MenuProps`](https://mui.com/material-ui/api/select/#select-prop-MenuProps) now resolves from StrataKit's portal context, [root portal container](/components/root/#portal-container).

## Examples

### Variants

The [`variant`](https://mui.com/material-ui/api/select/#select-prop-variant) prop can be used to control the visual look of the **Select**.

- **Contained:** Default select styling. If you're not sure what variant to use, use this one.
- **Outlined:** Reduce the visual weight with a transparent background. Use for secondary controls or to unclutter the UI.

::example{src="mui/Select.variants"}

### Icon

An [**Icon**](/components/icon) can be displayed before or after the option's text label using the [`ListItemIcon`](https://mui.com/material-ui/api/list-item-icon/) component. It's important the **Icon's** `alt` is omitted, since the text already provides the accessible label.

::example{src="mui/Select.icon"}

### Multiple values

Use the [`multiple`](https://mui.com/material-ui/api/select/#select-prop-multiple) prop to allow users to select more than one option from the list.

::example{src="mui/Select.multiple"}

### Native

Use the [`NativeSelect`](https://mui.com/material-ui/api/native-select/) component to render a native [`<select>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select) element. The native select has fewer customization options, however, it is more accessible and works much better on mobile devices. The native select also has the benefit of participating in the browser's built-in form validation and autofill.

::example{src="mui/NativeSelect.default"}

### Sizes

- **Small:** Use in compact interfaces where space is limited.
- **Medium:** Default size, suitable for most use cases.

::example{src="mui/Select.sizes"}

## ✅ Do

- Use **Selects** for form fields. A **Select's** options represent a choice of predefined input values.
- Programmatically associate labels and descriptions to the **Select** for compatibility with assistive technologies.
- Write helpful labels, descriptions, and error messages, so users can avoid errors.

## 🚫 Don't

- Don't steal keyboard focus and move it away from the **Select** when an option is chosen.
- Don't change application state without employing a [live region](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions) to alert screen reader users of that change.
- Don't make **Select** options behave like buttons/commands. Use the [**Menu**](/components/menu) component instead.

## API reference

- [`Select`](https://mui.com/material-ui/api/select/)
- [`NativeSelect`](https://mui.com/material-ui/api/native-select/)
- [`MenuItem`](https://mui.com/material-ui/api/menu-item/)
- [`FormControl`](https://mui.com/material-ui/api/form-control/)
- [`InputLabel`](https://mui.com/material-ui/api/input-label/)
- [`FormHelperText`](https://mui.com/material-ui/api/form-helper-text/)
