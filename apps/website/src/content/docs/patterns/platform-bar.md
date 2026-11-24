---
title: Platform bar
description: Cross-product navigation across a shared product ecosystem
---

The **platform bar** pattern is an opinionated configuration of the [**NavigationRail**](/components/navigationrail) component for consistent global navigation within and across products. It is the primary and persistent navigation surface fixed to the left edge of every screen.

The **platform bar** enables predictable navigation patterns that help users remain oriented and move efficiently between primary workflows. It consists of product-defined primary destinations and frequently used actions.

## Anatomy

The **platform bar** is structured as follows.

| Section                      | Purpose                                                                                                                                                                                                          | Component                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| 1. **Project home**          | Available only when a project is selected in the header, the project home provides access to project-specific content.                                                                                           | `NavigationRail.Header`  |
| 2. **Project Overview Tray** | The **Project Overview Tray** serves as a central hub for project-level information and actions. This tray helps users quickly understand the current state of the project and identify what requires attention. | `NavigationRail.Content` |
| 3. **Capabilities Tray**     | The **Capabilities Tray** provides entry points to the core features, tools, and workflows available to the user.                                                                                                | `NavigationRail.Content` |
| 4. **Utilities**             | Supporting tools and system functions, including notifications, help, application settings, and user profile access.                                                                                             | `NavigationRail.Footer`  |

## Interaction

The **platform bar** must conform to certain rules of interaction:

- The **platform bar** remains fixed on screen and can be expanded or collapsed to support different workflows.
- The **platform bar** remains visible across all core product views.
- The active navigation item—marked using the [`active` prop](/reference/structures/NavigationRail/#NavigationRail.Link.active)—always reflects the user’s current location.
- Users can navigate between locations without losing data or interrupting in-progress work.
- Each navigation item has a suitable [`label`](/reference/structures/NavigationRail/#NavigationRail.Link.label), appearing as a tooltip on hover or focus.

## Navigation behavior

When a user activates a navigation item belonging to the **platform bar**, certain behaviors are expected. Some of these behaviors must be implemented in-product, since [**NavigationRail**](/components/navigationrail) cannot anticipate differing routing architectures.

In most cases, activating a **platform bar** link ([`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link)) will load a new screen. Set each link's `href` to the real URL of that screen, so the link works in a new tab and after a reload and respects browser history.

When using a SPA (single-page application) architecture, use a routing library that keeps the URL in sync with the current screen. Don't switch screens with an `onClick` handler and component state. With routing configured properly, follow these steps to make the navigation behavior accessible:

1. Move the `active` prop to the newly clicked [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link). This change should happen immediately upon user interaction; do _not_ wait for the new content to load or render.
2. Change the [`<title>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title) text to represent the new screen. See the [advice on `title`](/guides/language-and-labels/#the-page-title) from the **Language & Labels** guide.
3. If the new content cannot be rendered immediately, display a [**LinearProgress**](/components/linearprogress) component and programmatically move focus to it.
4. Once the content is ready, remove the progress element and reveal the content. Make sure the content has a clear introductory heading. This should be an `<h1>`. See the [headings advice](/guides/structure/#headings) from the **Structure** guide.
5. Programmatically move focus to the main/introductory heading inside the content.

:::note[Focus targets]

When sending focus to a non-interactive element, such as a `<div>`, ensure it has:

1. A semantic role (`<h1>` has a heading role; the **LinearProgress** component has `role="progressbar"`).
2. The element has `tabindex="-1"`. This ensures the target element receives focus as intended.

:::

## Non-navigational actions

Occasionally, an item in the **platform bar** does not load another screen. Instead, it might open a [**Dialog**](/components/dialog/), a [**Popover**](/components/popover/), or even a [**Menu**](/components/menu/) when clicked. This behavior is acceptable for things like notifications, help links, app settings, and user avatar.

For non-navigational items, you must ensure the following is in place:

1. The navigation item opening the dialog (or popover or menu) must be a [`NavigationRail.Button`](/reference/structures/NavigationRail#NavigationRail.Button). This component intentionally does not support an `active` prop.
2. If using a [**Dialog**](/components/dialog/) or [**Popover**](/components/popover/), it must open on click (not hover) and be properly labeled by a descriptive [heading](/guides/structure/#headings) inside the component.
3. The heading inside the dialog or popover, or an interactive element inside it, should receive keyboard focus when opened (see _"Focus targets"_ guidance in the previous section). By default, the outer dialog element is focused, as fallback.
4. The user must remain on the same screen when the dialog or popover is opened and closed. The `active` prop should not change if a navigation has not happened.

Avoid mixing navigational links and non-navigational buttons in a way that confuses the user. As a general rule, non-navigational items should only be placed in the [`NavigationRail.Footer`](/reference/structures/NavigationRail#NavigationRail.Footer) to clearly separate them from primary navigation links in the [`NavigationRail.Content`](/reference/structures/NavigationRail#NavigationRail.Content).
