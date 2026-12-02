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

## Routing

In most cases, activating a **platform bar** link ([`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link)) will load a new screen. Set each link's `href` to the real URL of that screen, so the link works in a new tab and after a reload and respects browser history.

When using a SPA (single-page application) architecture, use a routing library that keeps the URL in sync with the current screen. Don't switch screens with an `onClick` handler and component state. With routing configured properly, follow these steps to make the navigation behavior accessible:

1. Move the `active` prop to the new link immediately upon user interaction; do _not_ wait for the new content to load or render.
2. Change the [`<title>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title) to represent the new screen. See the [advice on `title`](/guides/language-and-labels/#the-page-title) from the **Language & Labels** guide.
3. If the new content is still loading after a short delay, show a [**LinearProgress**](/components/linearprogress) and programmatically move focus to it. Don't show progress for a navigation that finishes quickly.
4. When the content is ready, remove the progress indicator and show the content. Start the content with an `<h1>`. See [headings](/guides/structure/#headings) in the **Structure** guide.
5. Programmatically move focus to the main/introductory heading inside the content.

Don't move focus for the very first page load. Focus naturally starts at the top of the document, so that the skip link comes first.

:::note[Focus targets]

When sending focus to a non-interactive element, such as a `<div>`, ensure it has:

1. A semantic role (`<h1>` has a heading role; the **LinearProgress** component has `role="progressbar"`).
2. `tabindex="-1"`, so that it can be programmatically focused.

:::
