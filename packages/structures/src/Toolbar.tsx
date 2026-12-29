/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Role } from "@ariakit/react/role";
import * as Toolbar from "@ariakit/react/toolbar";
import { useSafeContext } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";
import { useInit } from "./~utils.useInit.js";

import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const ToolbarRootContext = React.createContext<true | undefined>(undefined);

// ----------------------------------------------------------------------------

interface ToolbarRootProps extends BaseProps {
	/** Must be set to `"solid"` for now. */
	variant: "solid";
	/**
	 * The orientation of the toolbar.
	 * @default "horizontal"
	 */
	orientation?: "horizontal" | "vertical";
}

/**
 * A toolbar for grouping related interactive elements.
 *
 * Follows the [ARIA Toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/) for reducing the number of tab stops.
 *
 * Example:
 * ```jsx
 * <Toolbar.Root variant="solid">
 *   <Toolbar.Item render={…} />
 *   <Toolbar.Item render={…} />
 *   <Toolbar.Item render={…} />
 * </Toolbar.Root>
 * ```
 *
 * A divider can be displayed between items by rendering the [`Divider`](https://stratakit.bentley.com/docs/components/divider/) component.
 *
 * ```jsx
 * <Toolbar.Root variant="solid">
 *   <Toolbar.Item render={…} />
 *   <Divider orientation="vertical" />
 *   <Toolbar.Item render={…} />
 *   <Toolbar.Item render={…} />
 * </Toolbar.Root>
 * ```
 *
 * To semantically group related toolbar items, use the `Toolbar.Group` component within the `Toolbar.Root`.
 *
 * ```jsx
 * <Toolbar.Root variant="solid">
 *   <Toolbar.Group>
 *     <Toolbar.Item render={…} />
 *     <Toolbar.Item render={…} />
 *   </Toolbar.Group>
 *
 *   <Toolbar.Group>
 *     <Toolbar.Item render={…} />
 *     <Toolbar.Item render={…} />
 *   </Toolbar.Group>
 * </Toolbar.Root>
 * ```
 */
const ToolbarRoot = forwardRef<"div", ToolbarRootProps>(
	(props, forwardedRef) => {
		useInit();

		const { variant: _, ...rest } = props;

		return (
			<ToolbarRootContext.Provider value={true}>
				<Toolbar.Toolbar
					{...rest}
					className={cx("🥝Toolbar", props.className)}
					ref={forwardedRef}
				/>
			</ToolbarRootContext.Provider>
		);
	},
);
DEV: ToolbarRoot.displayName = "Toolbar.Root";

// ----------------------------------------------------------------------------

/**
 * A group of related toolbar items. Must be used within a `Toolbar.Root`.
 *
 * ```jsx
 * <Toolbar.Group>
 *   <Toolbar.Item render={…} />
 *   <Toolbar.Item render={…} />
 * </Toolbar.Group>
 * ```
 */
const ToolbarGroup = forwardRef<"div", BaseProps>((props, forwardedRef) => {
	useSafeContext(ToolbarRootContext);

	return (
		<Role
			role="group"
			{...props}
			className={cx("🥝ToolbarGroup", props.className)}
			ref={forwardedRef}
		/>
	);
});
DEV: ToolbarGroup.displayName = "Toolbar.Group";

// ----------------------------------------------------------------------------

interface ToolbarItemProps
	extends Omit<BaseProps<"button">, "render">,
		Required<Pick<BaseProps, "render">> {}

/**
 * An item within the toolbar.
 * Should be used with the `render` prop.
 *
 * Use the [`IconButton`](https://stratakit.bentley.com/docs/components/iconbutton/) component for actions.
 * Use the [`ToggleButton`](https://stratakit.bentley.com/docs/components/togglebutton/) component to toggle between two state.
 *
 * If rendering an icon, be sure to append `#icon-large` to the icon URL.
 *
 * Example:
 * ```jsx
 * <Toolbar.Item
 *   render={
 *     <IconButton label="…">
 *       <Icon href={`${placeholderIcon}#icon-large`} size="large" />
 *     </IconButton>
 *    }
 * />
 * ```
 */
const ToolbarItem = forwardRef<"button", ToolbarItemProps>(
	(props, forwardedRef) => {
		return (
			<Toolbar.ToolbarItem
				{...props}
				className={cx("🥝ToolbarItem", props.className)}
				ref={forwardedRef}
			/>
		);
	},
);
DEV: ToolbarItem.displayName = "Toolbar.Item";

// ----------------------------------------------------------------------------

export { ToolbarGroup as Group, ToolbarItem as Item, ToolbarRoot as Root };
