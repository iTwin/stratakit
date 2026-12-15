/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Role } from "@ariakit/react/role";
import { ThemeProvider } from "@mui/material/styles";
import { useMergedRefs } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import { MuiButtonBase } from "./MuiButtonBase.js";

import type { ListProps } from "@mui/material/List";
import type { Theme } from "@mui/material/styles";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const MuiList = forwardRef<"ul", ListProps>((props, forwardedRef) => {
	const { indented = false, ...rest } = props;

	return (
		<ThemeProvider<Theme>
			theme={(outerTheme) => ({
				...outerTheme,
				components: {
					...outerTheme.components,
					MuiList: {
						...outerTheme.components?.MuiList,
						defaultProps: {
							...outerTheme.components?.MuiList?.defaultProps,
							indented: true,
						},
					},
				},
			})}
		>
			<Role.ul {...rest} data-_sk-indented={indented} ref={forwardedRef} />
		</ThemeProvider>
	);
});
DEV: MuiList.displayName = "MuiList";

// ----------------------------------------------------------------------------

const MuiListItemButton = forwardRef<"button", BaseProps<"button">>(
	(props, forwardedRef) => {
		const {
			"aria-pressed": ariaPressed,
			"aria-selected": ariaSelected,
			"aria-checked": ariaChecked,
		} = props;
		const isSelected = props.className?.includes("Mui-selected");

		const [element, setElement] = React.useState<HTMLElement | null>(null);

		DEV: {
			const [tagName, setTagName] = React.useState<string | undefined>(
				undefined,
			);
			const [roleAttr, setRoleAttr] = React.useState<string | undefined>(
				undefined,
			);

			React.useEffect(() => {
				if (!element) return;
				setRoleAttr(element.getAttribute("role") ?? undefined);
				setTagName(element.tagName);
			}, [element]);

			const role = (() => {
				if (roleAttr !== undefined) return roleAttr;
				if (tagName === "A") return "link";
				if (tagName === "BUTTON") return "button";
				return undefined;
			})();
			const ariaSelectable = ["gridcell", "option", "row", "tab"].includes(
				role ?? "",
			);

			if (
				isSelected &&
				role === "button" &&
				ariaPressed === undefined &&
				!("aria-current" in props)
			) {
				console.error(
					"ListItemButton: `aria-pressed` is required when button is toggleable.",
				);
			}
			if (
				isSelected &&
				ariaSelectable &&
				ariaSelected === undefined &&
				!("aria-current" in props)
			) {
				console.error(
					`ListItemButton: \`aria-selected\` is required when \`role="${role}"\` is selectable.`,
				);
			}
		}

		return (
			<MuiButtonBase
				aria-current={
					isSelected &&
					ariaPressed === undefined &&
					ariaSelected === undefined &&
					ariaChecked === undefined
						? "true"
						: undefined
				}
				{...props}
				ref={useMergedRefs(setElement, forwardedRef)}
			/>
		);
	},
);
DEV: MuiListItemButton.displayName = "MuiListItemButton";

// ----------------------------------------------------------------------------

export { MuiList, MuiListItemButton };
