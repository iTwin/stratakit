---
title: Platform bar
description: Cross-product navigation across a shared product ecosystem
---

The **platform bar** pattern is an opinionated configuration of the [**NavigationRail**](/components/navigationrail) component. It provides consistent global navigation within and across Bentley products, so that users stay oriented when they move between screens and between products.

The **platform bar** sits at the start edge of every core screen. It consists of product-defined primary destinations, followed by a fixed set of utility actions.

## Anatomy

The **platform bar** is structured as follows.

| Section                     | Contents                                                                                                                     | Component                |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| 1. **Header**               | The Bentley logo and an expand/collapse toggle.                                                                              | `NavigationRail.Header`  |
| 2. **Primary destinations** | The product-specific screens, such as _Home_, _Models_, _Design_, and _Analysis_.                                            | `NavigationRail.Content` |
| 3. **Utilities**            | Supporting tools and system functions, in this order: _Bentley Copilot_, _Help_, _Notifications_, _Settings_, and _Account_. | `NavigationRail.Footer`  |

### 1. Header

The header area must display the Bentley logo, with the expand/collapse toggle next to it.

The logo may be placed inside an [**IconButton**](/components/iconbutton) to make it interactive, such as linking back to the _Projects_ screen or opening the _application menu_. The logo itself should use StrataKit's logo tokens and a gradient

### 2. Primary destinations

The primary destinations include links to the main screens of the product. The destinations and their order should remain consistent across the product to help users build a mental model of the navigation structure.

Arrange the destinations in two groups, separated by a presentational [**Divider**](/components/divider/):

1. Put **Home** first, followed by project-related screens such as **Models**.
2. Put product-specific workflows and capabilities next, such as **Design** and **Analysis**.

Do not include too many primary destinations. A long list is a sign that the navigation structure may need to be simplified or reorganized.

Use short noun labels with distinct icons. One or two words is ideal. Leave room for translation.

Any links that leave the product should open in a new tab and provide an appropriate indication (such as a suffix).

### 3. Utilities

The utilities section appears at the bottom and should remain the same across products, in the following order.

1. **Bentley Copilot**: Opens the AI assistant panel.
2. **Help**: Opens a menu with links to _Help portal_ and _Report issue_. Products can also include additional options, such as _Keyboard shortcuts_, _Release notes_ and _About_.
3. **Notifications**: Opens the user's notifications and shows an unread count. See the [comprehensive example](/components/navigationrail/#comprehensive) for how to show the count in both the collapsed and expanded states.
4. **Settings**: Opens the settings screen.
5. **Account**: Shows the user avatar and full name. Opens a popover or menu with account-related actions, such as _View profile_ and _Sign out_. When the user is not signed in, it may display a _Sign in_ action instead.

Place a presentational [**Divider**](/components/divider/) before _Account_, to separate it from the other utilities.

If a product doesn't offer one of these items, such as _Bentley Copilot_ or _Notifications_, it should be omitted from the utilities section while maintaining the order of the rest.

## Interaction

The **platform bar** must conform to certain rules of interaction:

- The **platform bar** remains fixed on screen and can be expanded or collapsed to support different workflows.
- The **platform bar** is usually collapsed by default, though it may be beneficial to start it as expanded for new users. The user's choice to expand or collapse it should be remembered across sessions (for example, in `localStorage`).
- The **platform bar** remains visible across all core product views.
- The active navigation item—marked using the [`active` prop](/reference/structures/NavigationRail/#NavigationRail.Link.active)—always reflects the user’s current location. A destination also stays active on its sub-screens.
- Users can navigate between locations without losing data or interrupting in-progress work.
- Each navigation item has a suitable [`label`](/reference/structures/NavigationRail/#NavigationRail.Link.label), appearing as a tooltip on hover or focus when collapsed.

## Navigation behavior

Each destination in the **platform bar** must correspond to a separate screen with its own URL. In a single-page application (SPA), use a routing library that keeps the URL in sync with the current screen.

With routing configured properly, follow these steps when the user clicks a destination:

1. Move the [`active`](/components/navigationrail/#the-active-prop) prop to the new link immediately.
2. Change the [`<title>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title) to represent the new screen. See the [advice on `title`](/guides/language-and-labels/#the-page-title) from the **Language & Labels** guide.
3. If the new content is still loading after a short delay, show a [**LinearProgress**](/components/linearprogress) or [**Skeleton**](/components/skeleton). Don't show progress for a navigation that finishes quickly, as it would cause a flicker.
4. When the content is ready, remove the progress indicator and show the content. Start the content with an `<h1>`. See [headings](/guides/structure/#headings) in the **Structure** guide.
5. Programmatically move focus to the main/introductory heading inside the content.

Don't move focus for the very first page load. Focus naturally starts at the top of the document, so that the skip link comes first.

:::note[Focus targets]

When sending focus to a non-interactive element, such as an `<h1>`, ensure it has `tabindex="-1"`, so that it can be programmatically focused.

:::

## Page layout

- The **platform bar** and the rest of the app should be laid out side by side, in a flex or grid row. If the app has a header, it goes next to the **platform bar** (not above it), so that the **platform bar** spans the full height of the screen.
- A [**skip link**](/components/skiplink) should be placed at the beginning of the page to allow users to bypass the **platform bar** and jump directly to the main content.
- The **platform bar** landmark should be labeled with `aria-label="Platform"` to distinguish it from other `<nav>` elements.
- On smaller viewports, the **platform bar** may collapse automatically (the user can still expand it), or in extreme cases be moved into a [**Drawer**](/components/drawer) to save screen real estate.
- On larger viewports, the **platform bar** should remain visible on every core screen. Don't allow the user to hide it, as that could make the product unusable. The only exception is a _fullscreen mode_, where the **platform bar** may be temporarily hidden (and the user can still press <kbd>Esc</kbd> to exit out).

## Reference implementation

See [this StackBlitz example](https://stackblitz.com/github/iTwin/stratakit/tree/mayank/platform-bar-example/examples/platform-bar?file=src%2Fmain.tsx,src%2FPlatformBar.tsx) for a reference implementation of the **platform bar** pattern. It uses React Router to demonstrate real routing.
