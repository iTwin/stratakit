/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Role } from "@ariakit/react/role";
import { type Theme, ThemeProvider } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { isBrowser } from "@stratakit/internal-utils/dom";
import {
	useEventHandlers,
	useSafeContext,
} from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";

import type { TabProps } from "@mui/material/Tab";
import type { TabsProps } from "@mui/material/Tabs";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const MuiTabsContext = React.createContext<
	| {
			setTabActions: (actions: React.ReactNode) => void;
	  }
	| undefined
>(undefined);

// ----------------------------------------------------------------------------

const supportsAnchorPositioning =
	isBrowser &&
	typeof CSS !== "undefined" &&
	CSS.supports?.("anchor-name", "--_sk-tab-actions");

// ----------------------------------------------------------------------------

interface MuiTabsProps extends BaseProps<"div">, Pick<TabsProps, "size"> {}

const MuiTabs = forwardRef<"div", MuiTabsProps>((props, forwardedRef) => {
	const { size = "medium", ...rest } = props;

	const [tabActions, setTabActions] =
		React.useState<React.ReactNode>(undefined);

	return (
		<MuiTabsContext.Provider value={{ setTabActions }}>
			<Role.div
				{...rest}
				data-_sk-size={size !== "medium" ? size : undefined}
				ref={forwardedRef}
			>
				{props.children}
				{tabActions}
			</Role.div>
		</MuiTabsContext.Provider>
	);
});
DEV: MuiTabs.displayName = "MuiTabs";

// ----------------------------------------------------------------------------

interface MuiTabProps extends BaseProps<"button">, Pick<TabProps, "actions"> {}

const MuiTab = forwardRef<"button", MuiTabProps>((props, forwardedRef) => {
	const { actions, ...rest } = props;

	const { setTabActions } = useSafeContext(MuiTabsContext);

	const [tabActionsVisible, setTabActionsVisible] = React.useState(false);
	const [tabActionsFocused, setTabActionsFocused] = React.useState(false);

	const tabActionsRef = React.useRef<HTMLDivElement>(null);

	const motionOk = useMediaQuery("(prefers-reduced-motion: no-preference)");

	React.useEffect(() => {
		return () => {
			setTabActions(undefined);
			setTabActionsVisible(false);
			setTabActionsFocused(false);
		};
	}, [setTabActions]);

	const tabActions = (
		<MuiTabActions
			onBlur={(e) => {
				// Skip if focus moved to another tab action.
				if (tabActionsRef.current?.contains(e.relatedTarget)) return;

				// Focus moved outside of tab actions, hide them.
				setTabActions(undefined);
				setTabActionsVisible(false);
				setTabActionsFocused(false);
			}}
			ref={tabActionsRef}
		>
			{actions}
		</MuiTabActions>
	);

	return (
		<Role.button
			{...rest}
			// Ensures that shift+tab returns focus to the current tab
			tabIndex={tabActionsFocused ? 0 : props.tabIndex}
			onFocus={useEventHandlers(props.onFocus, (e) => {
				setTabActions(tabActions);
				setTabActionsVisible(true);
				e?.currentTarget?.scrollIntoView({
					block: "nearest",
					inline: "nearest",
					behavior: motionOk ? "smooth" : "auto",
				});
			})}
			onBlur={useEventHandlers(props.onBlur, (e) => {
				if (tabActionsRef.current?.contains(e.relatedTarget)) {
					// Focus moved to tab actions, make current tab focusable.
					setTabActionsFocused(true);
					return;
				}

				// Focus moved to other control, do not display actions.
				setTabActions(undefined);
				setTabActionsVisible(false);
				setTabActionsFocused(false);
			})}
			ref={forwardedRef}
		>
			{props.children}
			<ThemeProvider<Theme>
				theme={(outerTheme) => ({
					...outerTheme,
					components: {
						...outerTheme.components,
						MuiIconButton: {
							...outerTheme.components?.MuiIconButton,
							defaultProps: {
								...outerTheme.components?.MuiIconButton?.defaultProps,
								render: ({ tabIndex, ...rest }) => <span {...rest} />,
								nativeButton: false,
								role: undefined,
							},
						},
					},
				})}
			>
				<MuiTabActions
					hidden={!supportsAnchorPositioning}
					data-_sk-decorative
					data-_sk-anchor={tabActionsVisible ? "true" : undefined}
				>
					{actions}
				</MuiTabActions>
			</ThemeProvider>
		</Role.button>
	);
});
DEV: MuiTab.displayName = "MuiTab";

// ----------------------------------------------------------------------------

const MuiTabActions = forwardRef<"div", BaseProps>((props, forwardedRef) => {
	return (
		<div
			{...props}
			className={cx("🥝MuiTabActions", props.className)}
			ref={forwardedRef}
		>
			{props.children}
		</div>
	);
});

// ----------------------------------------------------------------------------

export { MuiTab, MuiTabs };
