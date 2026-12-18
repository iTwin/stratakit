---
"@stratakit/mui": minor
---

Added `defaultExpanded`, `expanded` and `onExpandedChange` props to the `ListItem` component. These props allow you to create expandable list items that can be controlled or uncontrolled.

```tsx
<ListItem disablePadding defaultExpanded={true}>
	<ListItemButton>
		<ListItemText primary="Expandable" />
	</ListItemButton>
	<List disablePadding indented>
		{/* Nested list items go here */}
	</List>
</ListItem>
```
