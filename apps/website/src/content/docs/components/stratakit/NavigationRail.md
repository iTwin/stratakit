---
title: NavigationRail
description: Navigation rails are used for primary navigation in an app.
status: unstable
links:
  apiReference: "#api-reference"
---

::example{src="structures/NavigationRail.default" min-height="450px" min-width="450px" vertical-stretch}

The **NavigationRail** component provides a persistent and convenient way to navigate between primary destinations in an application. It is designed to present the top-level navigation in a vertical orientation that is always visible on the left side of the screen.

## Use cases

Make sure the **NavigationRail** is suitable for your use case. There may be other, more appropriate components available.

| Use case                                                     | [NavigationRail](/components/navigationrail) | [AppBar](/components/appbar) | [BottomNavigation](/components/bottomnavigation) | [Pagination](/components/pagination) | [List](/components/list) |
| ------------------------------------------------------------ | -------------------------------------------- | ---------------------------- | ------------------------------------------------ | ------------------------------------ | ------------------------ |
| Persistent, application-wide navigation and functionality    | ✅                                           | ❌                           | ❌                                               | ❌                                   | ❌                       |
| Information and actions about the current screen only        | ❌                                           | ✅                           | ❌                                               | ❌                                   | ❌                       |
| Navigating between primary application views                 | ✅                                           | ❌                           | ✅                                               | ❌                                   | ❌                       |
| Navigating queried data, such as the results of a search     | ❌                                           | ❌                           | ❌                                               | ✅                                   | ❌                       |
| Grouping generic items of content and making them enumerable | ❌                                           | ❌                           | ❌                                               | ❌                                   | ✅                       |

## Structure

**NavigationRail** is divided into three main sections:

- [`NavigationRail.Header`](#navigationrailheader)
- [`NavigationRail.Content`](#navigationrailcontent)
- [`NavigationRail.Footer`](#navigationrailfooter)

These are used to create the following basic structure.

```jsx
<NavigationRail.Root aria-label="Main">
	<NavigationRail.Header>...</NavigationRail.Header>
	<NavigationRail.Content>...</NavigationRail.Content>
	<NavigationRail.Footer>...</NavigationRail.Footer>
</NavigationRail.Root>
```

The `NavigationRail.Root` itself renders a `<nav>` [landmark](/guides/structure/#landmarks) and should be labelled appropriately.

### [NavigationRail.Header](/reference/structures/NavigationRail#NavigationRail.Header)

This is for the application branding and [`NavigationRail.ToggleButton`](/reference/structures/NavigationRail#NavigationRail.ToggleButton), for expanding the rail and revealing full text labels for the navigation options.

```jsx
<NavigationRail.Header>
	<Icon alt="Acme app" href={svgBrandBentleySystemsLarge} size="large" />
	<NavigationRail.ToggleButton />
</NavigationRail.Header>
```

Make sure to pass an appropriate localized `label` prop to the `NavigationRail.ToggleButton`. This `label` text should change depending on whether the rail is expanded or collapsed.

### [NavigationRail.Content](/reference/structures/NavigationRail#NavigationRail.Content)

The `NavigationRail.Content` component houses a number of [navigation items](#items). These can be grouped by passing them to the [`items`](/reference/structures/NavigationRail#NavigationRail.List.items) prop of a [`NavigationRail.List`](/reference/structures/NavigationRail#NavigationRail.List). Place a [**Divider**](/components/divider/) between groups for clear visual demarcation.

```jsx
<NavigationRail.Content>
	<NavigationRail.List
		items={[
			<NavigationRail.Link key="reports" … />,
			<NavigationRail.Link key="logs" … />,
			<NavigationRail.Link key="issues" … />,
		]}
	/>
	<Divider role="presentation" />
	<NavigationRail.List
		items={[
			<NavigationRail.Link key="users" … />,
			<NavigationRail.Link key="roles" … />,
		]}
	/>
	<Divider role="presentation" />
	<NavigationRail.Link … />
</NavigationRail.Content>
```

Note the _standalone_ [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link). Not all items belong to groups.

:::note[Presentational dividers]

Note that the [**Divider**](/components/divider/) takes `role="presentation"`. The closing of one list and the opening of the next is already determinable. An explicit `role="separator"` element is not needed.

See the [presentational dividers](/components/divider/#presentational-dividers) section in the **Divider** guide.

:::

### [NavigationRail.Footer](/reference/structures/NavigationRail#NavigationRail.Footer)

Any supplementary items, such as settings or account preferences, should be placed in the `Footer`. The same grouping rules apply.

```jsx
<NavigationRail.Footer>
	<NavigationRail.List
		items={[
			<NavigationRail.Button key="settings" icon={svgSettingsLarge} label="Settings" />,
			<NavigationRail.Button key="account" icon={svgUserLarge} label="Account" />,
		]}
	/>
</NavigationRail.Footer>
```

### Items

Choose a [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link) or [`NavigationRail.Button`](/reference/structures/NavigationRail#NavigationRail.Button), depending on the type of interaction.

| Component                                                                             | Interaction                                          |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link)     | Navigation between screens                           |
| [`NavigationRail.Button`](/reference/structures/NavigationRail#NavigationRail.Button) | Action on the current screen (e.g. opening a dialog) |

[`NavigationRail.List`](/reference/structures/NavigationRail#NavigationRail.List) wraps each of its `items` in a non-interactive [`NavigationRail.ListItem`](/reference/structures/NavigationRail#NavigationRail.ListItem). If you pass `children` instead of `items`, you must wrap each [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link) or [`NavigationRail.Button`](/reference/structures/NavigationRail#NavigationRail.Button) in a `NavigationRail.ListItem` yourself.

### Icons

Icons passed to the [`icon`](/reference/structures/NavigationRail#NavigationRail.Link.icon) prop should render in the [large size](/components/icon/#sizes). For [StrataKit icons](/icons/), import the `Large` variation (the `#icon-large` symbol).

```jsx "icon"
import { svgReportLarge } from "@stratakit/icons/report";

<NavigationRail.Link icon={svgReportLarge} … />
```

### The `suffix` prop

Use the [`suffix`](/reference/structures/NavigationRail#NavigationRail.Link.suffix) prop to display additional information. For example, for items that open in a new tab, render an icon with the alternate text "(opens in a new tab)".

```jsx "suffix"
<NavigationRail.Link
	icon={…}
	label="Help"
	suffix={<Icon href={svgWindowPopout} alt="(opens in a new tab)" />}
	href="…"
	target="_blank"
/>
```

It can also be used to display a [**Badge**](/components/badge), as seen in the [comprehensive example](#comprehensive) below.

## Interaction

### The `active` prop

Mark a [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link)’s current link destination with the [`active`](/reference/structures/NavigationRail#NavigationRail.Link.active) prop. This prop is intentionally not supported on [`NavigationRail.Button`](/reference/structures/NavigationRail#NavigationRail.Button).

- The `active` prop should use the current URL as the source of truth. Use of a routing library is recommended.
- Links in the **NavigationRail** are expected to also remain active for all _sub_-screens that fall under the main path.
- Provide feedback as soon as the user activates the new link. Don't wait for the new screen to load.

```jsx "active"
const { pathname } = useLocation(); // from your routing library

<NavigationRail.Link
	icon={svgReportLarge}
	label="Reports"
	href="/reports"
	active={`${pathname}/`.startsWith("/reports/")}
/>;
```

### Routing

Each [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link) must take the user to a separate screen. Set each link's `href` to the real URL of that screen, so that the link works in a new tab and after a reload, and respects the browser's history. Don't switch screens with an `onClick` handler and component state.

In a single-page application (SPA), the application must also update the page title and move focus after navigation. See [navigation behavior](/patterns/platform-bar#navigation-behavior) in the **platform bar** pattern.

### Non-navigational items

Use a [`NavigationRail.Button`](/reference/structures/NavigationRail#NavigationRail.Button) for an item that opens a [**Dialog**](/components/dialog/), a [**Popover**](/components/popover/), or a [**Menu**](/components/menu/) without leaving the current screen.

- Open the menu, popover, dialog, or panel on click, _not_ on hover.
- Label a dialog or popover with a [heading](/guides/structure/#headings) inside it.
- When it opens, move focus to its heading or to its first interactive element. (Note: a heading needs `tabindex="-1"` to receive focus.)
- Don't change the [`active`](#the-active-prop) prop when the user is interacting with a non-navigational item.

Non-navigational items typically belong in the [`NavigationRail.Footer`](/reference/structures/NavigationRail#NavigationRail.Footer), away from the primary navigation links in the [`NavigationRail.Content`](/reference/structures/NavigationRail#NavigationRail.Content).

## Examples

### Comprehensive

Combine **NavigationRail** with other components to create a more complex navigation experience.

In the example below:

- The [`NavigationRail.Root`](/reference/structures/NavigationRail/#NavigationRail.Root) state is controlled via the [`expanded`](/reference/structures/NavigationRail#NavigationRail.Root.expanded) and [`onExpandedChange`](/reference/structures/NavigationRail#NavigationRail.Root.onExpandedChange) props, enabling conditional rendering based on whether the rail is expanded or collapsed.
- The [**Badge**](/components/badge/) component is used to display a notification indicator for the "Notifications" item.
  - When the rail is collapsed, a dot badge is shown next to the icon. The [`suffix`](/reference/structures/NavigationRail/#NavigationRail.Button.suffix) prop is used to display the notification count via the tooltip, so that the resulting tooltip reads "Notifications (3)".
  - When the rail is expanded, an [inline badge](/components/badge/#inline) with the notification count "3" is displayed next to the label via the `suffix` prop.
  - In both states, the `suffix` prop contributes to the accessible name by adding a "(3 unread)" message, resulting in the accessible name "Notifications (3 unread)".
- The [**Menu**](/components/menu/) component is used to expose multiple related actions for the "Account" item.

::example{src="structures/NavigationRail.comprehensive" min-height="450px" min-width="450px" vertical-stretch}

### Drawer

The **NavigationRail** can be rendered inside a [**Drawer**](/components/drawer/) triggered by an [**IconButton**](/components/iconbutton/). This can be useful when screen real estate is at a premium or otherwise limited (e.g. on narrow viewports).

The [`defaultExpanded`](/reference/structures/NavigationRail#NavigationRail.Root.defaultExpanded) prop is used to keep the **NavigationRail** expanded inside the **Drawer**.

::example{src="structures/NavigationRail.drawer" min-width="450px"}

## ✅ Do

- Include a [`NavigationRail.Header`](/reference/structures/NavigationRail#NavigationRail.Header), [`NavigationRail.Content`](/reference/structures/NavigationRail#NavigationRail.Content), and [`NavigationRail.Footer`](/reference/structures/NavigationRail#NavigationRail.Footer), in that order.
- Organize related items into [`NavigationRail.List`s](/reference/structures/NavigationRail#NavigationRail.List) separated by presentational [**Dividers**](/components/divider/).
- Use [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link) for primary navigational items.
- Use [`NavigationRail.Button`](/reference/structures/NavigationRail#NavigationRail.Button) for any items that do not navigate the user away from the current screen.

## 🚫 Don't

- Don't insert [**Dividers**](/components/divider/) inside a [`NavigationRail.List`](/reference/structures/NavigationRail#NavigationRail.List).
- Don't place primary navigation links inside [`NavigationRail.Footer`](/reference/structures/NavigationRail#NavigationRail.Footer).
- Don't make multiple [`NavigationRail.Link`](/reference/structures/NavigationRail#NavigationRail.Link)s `active` at the same time.
- Don't place interactive elements inside the [`suffix`](#the-suffix-prop).

## API reference

- [`NavigationRail.Root`](/reference/structures/NavigationRail/#NavigationRail.Root)
- [`NavigationRail.Header`](/reference/structures/NavigationRail/#NavigationRail.Header)
- [`NavigationRail.Content`](/reference/structures/NavigationRail/#NavigationRail.Content)
- [`NavigationRail.Footer`](/reference/structures/NavigationRail/#NavigationRail.Footer)
- [`NavigationRail.List`](/reference/structures/NavigationRail/#NavigationRail.List)
- [`NavigationRail.ListItem`](/reference/structures/NavigationRail/#NavigationRail.ListItem)
- [`NavigationRail.Link`](/reference/structures/NavigationRail/#NavigationRail.Link)
- [`NavigationRail.Button`](/reference/structures/NavigationRail/#NavigationRail.Button)
- [`NavigationRail.ToggleButton`](/reference/structures/NavigationRail/#NavigationRail.ToggleButton)
- [`Drawer`](https://mui.com/material-ui/api/drawer/)
