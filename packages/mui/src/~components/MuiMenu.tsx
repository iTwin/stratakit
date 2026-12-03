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

// ----------------------------------------------------------------------------

interface MuiMenuListSlotProps extends MenuListProps {
	ownerState?: Pick<MenuOwnerState, "anchorEl">;
}

const MuiMenuListSlot = forwardRef<"div", MuiMenuListSlotProps>(
	(props, forwardedRef) => {
		const selectSize = React.useContext(MuiSelectSizeContext);

		const dense = (() => {
			if (props.dense !== undefined) return props.dense;
			if (selectSize) return selectSize === "small"; // use dense Menu for small Select
			return undefined;
		})();

		return (
			<ThemeProvider<Theme>
				theme={(outerTheme) => {
					// Change default elements only for `role="menu"` and `role="menuitem"`.
					if ((props.role ?? "menu") !== "menu") return outerTheme;
					return {
						...outerTheme,
						components: {
							...outerTheme.components,
							MuiMenuList: {
								...outerTheme.components?.MuiMenuList,
								defaultProps: {
									...outerTheme.components?.MuiMenuList?.defaultProps,
									component: Role.div,
								},
							},
							MuiMenuItem: {
								...outerTheme.components?.MuiMenuItem,
								defaultProps: {
									...outerTheme.components?.MuiMenuItem?.defaultProps,
									component: Role.button,
									nativeButton: true,
								},
							},
						},
					};
				}}
			>
				<MenuList
					{...props}
					dense={dense}
					ref={useMergedRefs(forwardedRef, useFallbackLabel(props))}
				/>
			</ThemeProvider>
		);
	},
);
DEV: MuiMenuListSlot.displayName = "MuiMenuListSlot";

// ----------------------------------------------------------------------------

export { MuiMenuListSlot };
