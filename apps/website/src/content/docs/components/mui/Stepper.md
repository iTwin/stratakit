---
title: Stepper
description: Steppers are used to display progress through a sequence of steps.
links:
  muiDocs: https://mui.com/material-ui/react-stepper/
  apiReference: "#api-reference"
---

::example{src="mui/Stepper.default"}

## StrataKit MUI modifications

- Lightly styled using StrataKit's visual language.
- The `connector` prop of `Stepper` is not supported.
- The `StepIcon` has been fully replaced with new icons and a custom CSS implementation and is not supported. Both `StepIcon` and the `icon` prop of `StepLabel` are not supported.
- Reduced the hit target size of `StepButton`.
- Ripple effect removed from `StepButton`. The `centerRipple`, `disableRipple`, `disableTouchRipple`, `focusRipple`, `TouchRippleProps` and `touchRippleRef` props are not supported.
- The `action` prop of `StepButton` is not supported.
- The `elevation` prop of `MobileStepper` is not supported.
- The `connector` prop is used to add `aria-hidden="true"` to the `StepConnector`.
- Includes `forced-colors` support.

## Examples

### Optional

::example{src="mui/Stepper.optional"}

### StepButton

::example{src="mui/Stepper.clickable"}

### MobileStepper

::example{src="mui/MobileStepper.default" min-width="450px"}

### Long

In the long stepper, there are no labels underneath the step indicators to save space. Instead, the label for the step currently in progress appears under the diagram along with ‘Step X of X’. This allocates more space for longer step names, as well as allowing more step indicators to be contained within the diagram.

::example{src="mui/Stepper.long" min-width="500px" min-height="175px"}

## API reference

- [`Stepper`](https://mui.com/material-ui/api/stepper/)
- [`MobileStepper`](https://mui.com/material-ui/api/mobile-stepper/)
- [`Step`](https://mui.com/material-ui/api/step/)
- [`StepLabel`](https://mui.com/material-ui/api/step-label/)
- [`StepButton`](https://mui.com/material-ui/api/step-button/)
- [`StepContent`](https://mui.com/material-ui/api/step-content/)
- [`StepConnector`](https://mui.com/material-ui/api/step-connector/)
