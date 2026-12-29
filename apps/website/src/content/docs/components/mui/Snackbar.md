---
title: Snackbar
description: Snackbars are toast notifications that provide brief feedback about an operation.
links:
  muiDocs: https://mui.com/material-ui/react-snackbar/
  apiReference: "#api-reference"
---

::example{src="mui/Snackbar.default"}

## StrataKit MUI modifications

- `Snackbar` is rendered using a [portal](https://react.dev/reference/react-dom/createPortal).
- The `elevation` prop of `SnackbarContent` is not supported.

## Examples

### Processing

You can use a `Snackbar` to provide updates while processing.

::example{src="mui/Snackbar.processing"}

## API reference

- [`Snackbar`](https://mui.com/material-ui/api/snackbar/)
- [`SnackbarContent`](https://mui.com/material-ui/api/snackbar-content/)
