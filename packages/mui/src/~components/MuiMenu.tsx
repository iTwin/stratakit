/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Role } from "@ariakit/react/role";
import MenuList from "@mui/material/MenuList";
import { ThemeProvider } from "@mui/material/styles";
import { useMergedRefs } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import { useFallbackLabel } from "./MuiPopover.js";
import { MuiSelectSizeContext } from "./MuiSelect.js";

import type { MenuOwnerState } from "@mui/material/Menu";
import type { MenuListProps } from "@mui/material/MenuList";
import type { Theme } from "@mui/material/styles";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

interface MuiMenuListSlotProps extends MenuListProps {
	ownerState?: Pick<MenuOwnerState, "anchorEl">;
}

const MuiMenuListSlot = forwardRef<"ul", MuiMenuListSlotProps>(
	(props, forwardedRef) => {
		const selectSize = React.useContext(MuiSelectSizeContext);

		const dense = (() => {
			if (props.dense !== undefined) return props.dense;
			if (selectSize) return selectSize === "small"; // use dense Menu for small Select
			return undefined;
		})();

		return (
			<MenuList
				{...props}
				dense={dense}
				ref={useMergedRefs(forwardedRef, useFallbackLabel(props))}
			/>
		);
	},
);
DEV: MuiMenuListSlot.displayName = "MuiMenuListSlot";

// ----------------------------------------------------------------------------

const MuiMenuList = forwardRef<"ul", BaseProps<"ul">>((props, forwardedRef) => {
	// Change default elements only for `role="menu"`.
	const isMenu = (props.role ?? "menu") === "menu";

	return (
		<ThemeProvider<Theme>
			theme={(outerTheme) => {
				if (isMenu) {
					return {
						...outerTheme,
						components: {
							...outerTheme.components,
							MuiMenuItem: {
								...outerTheme.components?.MuiMenuItem,
								defaultProps: {
									...outerTheme.components?.MuiMenuItem?.defaultProps,
									render: <Role.button />,
									nativeButton: true,
								},
							},
							MuiListSubheader: {
								...outerTheme.components?.MuiListSubheader,
								defaultProps: {
									...outerTheme.components?.MuiListSubheader?.defaultProps,
									disableSticky: true,
								},
							},
						},
					};
				}

				return outerTheme;
			}}
		>
			<Role.ul
				render={isMenu ? <Role.div /> : undefined}
				{...props}
				ref={forwardedRef}
			/>
		</ThemeProvider>
	);
});

// ----------------------------------------------------------------------------

export { MuiMenuList, MuiMenuListSlot };
