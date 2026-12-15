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
	useMergedRefs,
} from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import { ChevronDownIcon } from "../Icon.js";
import { MuiButtonBase } from "./MuiButtonBase.js";

import type { ListProps } from "@mui/material/List";
import type { ListItemProps } from "@mui/material/ListItem";
import type { Theme } from "@mui/material/styles";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const MuiExpandableListItemContext = React.createContext<
	| {
			expanded: boolean;
			setExpanded: (expanded: boolean) => void;
	  }
	| undefined
>(undefined);

// ----------------------------------------------------------------------------

const MuiList = forwardRef<"ul", ListProps>((props, forwardedRef) => {
	const { indented = false, ...rest } = props;

	const expandableCtx = React.useContext(MuiExpandableListItemContext);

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
			<MuiExpandableListItemContext.Provider value={undefined}>
				<Role.ul
					hidden={expandableCtx ? !expandableCtx.expanded : undefined}
					{...rest}
					data-_sk-indented={indented}
					ref={forwardedRef}
				/>
			</MuiExpandableListItemContext.Provider>
		</ThemeProvider>
	);
});
DEV: MuiList.displayName = "MuiList";

// ----------------------------------------------------------------------------

const MuiExpandableListItem = forwardRef<"li", ListItemProps>(
	(props, forwardedRef) => {
		const {
			expanded: expandedProp,
			defaultExpanded = false,
			onExpandedChange,
			...rest
		} = props;

		const [expanded, setExpanded] = useControlledState(
			defaultExpanded,
			expandedProp,
			onExpandedChange as React.Dispatch<React.SetStateAction<boolean>>,
		);

		return (
			<MuiExpandableListItemContext.Provider
				value={{
					expanded,
					setExpanded,
				}}
			>
				<Role.li data-_sk-expander="true" {...rest} ref={forwardedRef} />
			</MuiExpandableListItemContext.Provider>
		);
	},
);
DEV: MuiExpandableListItem.displayName = "MuiExpandableListItem";

// ----------------------------------------------------------------------------

const MuiListItem = forwardRef<"li", ListItemProps>((props, forwardedRef) => {
	const { expanded, defaultExpanded, onExpandedChange, ...rest } = props;

	if (
		expanded !== undefined ||
		defaultExpanded !== undefined ||
		onExpandedChange !== undefined
	) {
		return <MuiExpandableListItem {...props} ref={forwardedRef} />;
	}

	return <Role.li {...rest} ref={forwardedRef} />;
});
DEV: MuiListItem.displayName = "MuiListItem";

// ----------------------------------------------------------------------------

const MuiListItemButton = forwardRef<"button", BaseProps<"button">>(
	(props, forwardedRef) => {
		const {
			"aria-pressed": ariaPressed,
			"aria-selected": ariaSelected,
			"aria-checked": ariaChecked,
		} = props;
		const { expanded, setExpanded } =
			React.useContext(MuiExpandableListItemContext) ?? {};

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
				expanded === undefined &&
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
				expanded === undefined &&
				!("aria-current" in props)
			) {
				console.error(
					`ListItemButton: \`aria-selected\` is required when \`role="${role}"\` is selectable.`,
				);
			}
			if (isSelected && expanded) {
				console.error(
					"ListItemButton: `selected` prop should not be used in expandable `ListItem`",
				);
			}
		}

		return (
			<MuiButtonBase
				aria-current={
					isSelected &&
					expanded === undefined &&
					ariaPressed === undefined &&
					ariaSelected === undefined &&
					ariaChecked === undefined
						? "true"
						: undefined
				}
				aria-expanded={expanded}
				{...props}
				onClick={useEventHandlers(props.onClick, () => {
					setExpanded?.(!expanded);
				})}
				ref={useMergedRefs(setElement, forwardedRef)}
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
