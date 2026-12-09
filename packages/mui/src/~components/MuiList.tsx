/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Role } from "@ariakit/react/role";
import { ThemeProvider } from "@mui/material/styles";
import {
	useControlledState,
	useEventHandlers,
} from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import { ChevronDownIcon } from "../Icon.js";
import { MuiButtonBase } from "./MuiButtonBase.js";

import type { ListProps } from "@mui/material/List";
import type { ListItemProps } from "@mui/material/ListItem";
import type { Theme } from "@mui/material/styles";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const MuiListItemContext = React.createContext<
	| {
			expanded: boolean;
			setExpanded: (expanded: boolean) => void;
	  }
	| undefined
>(undefined);

// ----------------------------------------------------------------------------

const MuiList = forwardRef<"ul", ListProps>((props, forwardedRef) => {
	const { indented = false, ...rest } = props;

	const itemCtx = React.useContext(MuiListItemContext);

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
			<Role.ul
				hidden={itemCtx ? !itemCtx.expanded : undefined}
				{...rest}
				data-_sk-indented={indented}
				ref={forwardedRef}
			/>
		</ThemeProvider>
	);
});
DEV: MuiList.displayName = "MuiList";

// ----------------------------------------------------------------------------

interface MuiListItemProps extends BaseProps<"li">, ListItemProps {}

const MuiListItem = forwardRef<"li", MuiListItemProps>(
	(props, forwardedRef) => {
		const {
			expanded: expandedProp,
			defaultExpanded,
			onExpandedChange,
			...rest
		} = props;

		const [expanded, setExpanded] = useControlledState(
			defaultExpanded ?? false,
			expandedProp,
			onExpandedChange as React.Dispatch<React.SetStateAction<boolean>>,
		);

		const isExpander =
			expandedProp !== undefined || defaultExpanded !== undefined;
		return (
			<MuiListItemContext.Provider
				value={
					isExpander
						? {
								expanded,
								setExpanded,
							}
						: undefined
				}
			>
				<Role.li
					data-_sk-expander={isExpander ? "true" : undefined}
					{...rest}
					ref={forwardedRef}
				/>
			</MuiListItemContext.Provider>
		);
	},
);
DEV: MuiListItem.displayName = "MuiListItem";

// ----------------------------------------------------------------------------

const MuiListItemButton = forwardRef<"button", BaseProps<"button">>(
	(props, forwardedRef) => {
		const { expanded, setExpanded } =
			React.useContext(MuiListItemContext) ?? {};

		return (
			<MuiButtonBase
				aria-expanded={expanded}
				{...props}
				onClick={useEventHandlers(props.onClick, () => {
					setExpanded?.(!expanded);
				})}
				ref={forwardedRef}
			>
				{props.children}
				{expanded === undefined ? null : (
					<ChevronDownIcon className="🥝MuiListItemButtonChevron" />
				)}
			</MuiButtonBase>
		);
	},
);
DEV: MuiListItemButton.displayName = "MuiListItemButton";

// ----------------------------------------------------------------------------

export { MuiList, MuiListItem, MuiListItemButton };
