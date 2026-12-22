/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import {
	Collection,
	CollectionItem,
	useCollectionStore,
} from "@ariakit/react/collection";
import { Role } from "@ariakit/react/role";
import { useStoreState } from "@ariakit/react/store";
import { ThemeProvider } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useEventHandlers } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";

import type { CollectionItemProps } from "@ariakit/react/collection";
import type { Theme } from "@mui/material/styles";
import type { TabProps } from "@mui/material/Tab";
import type Tabs from "@mui/material/Tabs";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

type TabsProps = React.ComponentProps<typeof Tabs>;

interface MuiTabsProps extends BaseProps<"div">, Pick<TabsProps, "size"> {}

const MuiTabs = forwardRef<"div", MuiTabsProps>((props, forwardedRef) => {
	const { size = "medium", ...rest } = props;

	return (
		<Role.div
			{...rest}
			data-_sk-size={size !== "medium" ? size : undefined}
			ref={forwardedRef}
		/>
	);
});
DEV: MuiTabs.displayName = "MuiTabs";

// ----------------------------------------------------------------------------

const MuiTabsList = forwardRef<"div", MuiTabsProps>((props, forwardedRef) => {
	const collection = useCollectionStore();
	const ariaOwns = useStoreState(collection, (state) => {
		const tabIds = state.renderedItems.map((item) => item.id);
		if (tabIds.length === 0) return undefined;
		return tabIds.join(" ");
	});

	return (
		<>
			<Role.div
				role="tablist"
				className="🥝MuiTabsListSemantics"
				aria-owns={ariaOwns}
			/>
			<Collection
				store={collection}
				{...props}
				role={props.role === "tablist" ? undefined : props.role}
				ref={forwardedRef}
			/>
		</>
	);
});
DEV: MuiTabsList.displayName = "MuiTabsList";

// ----------------------------------------------------------------------------

interface MuiTabProps extends BaseProps<"button">, Pick<TabProps, "actions"> {}

const MuiTab = forwardRef<"button", MuiTabProps>((props, forwardedRef) => {
	const { actions, ...rest } = props;
	const motionOk = useMediaQuery("(prefers-reduced-motion: no-preference)");
	const tabActive = props.tabIndex === 0;

	return (
		<Role.div className="🥝MuiTabWrapper">
			<CollectionItem
				render={<button />}
				{...(rest as CollectionItemProps)}
				onFocus={
					useEventHandlers(props.onFocus, (event) => {
						event?.currentTarget?.scrollIntoView({
							block: "nearest",
							inline: "nearest",
							behavior: motionOk ? "smooth" : "auto",
						});
					}) as unknown as CollectionItemProps["onFocus"]
				}
				ref={forwardedRef as CollectionItemProps["ref"]}
			/>
			<MuiTabActions active={tabActive}>{actions}</MuiTabActions>
		</Role.div>
	);
});
DEV: MuiTab.displayName = "MuiTab";

// ----------------------------------------------------------------------------

interface MuiTabActionsProps extends BaseProps<"div"> {
	active: boolean;
}

const MuiTabActions = forwardRef<"div", MuiTabActionsProps>(
	(props, forwardedRef) => {
		const { active, ...rest } = props;

		return (
			<ThemeProvider<Theme>
				theme={(outerTheme) => {
					if (active) return outerTheme;

					return {
						...outerTheme,
						components: {
							...outerTheme.components,
							MuiIconButton: {
								...outerTheme.components?.MuiIconButton,
								defaultProps: {
									...outerTheme.components?.MuiIconButton?.defaultProps,
									tabIndex: -1,
								},
							},
						},
					};
				}}
			>
				<Role.div {...rest} className="🥝MuiTabActions" ref={forwardedRef} />
			</ThemeProvider>
		);
	},
);
DEV: MuiTabActions.displayName = "MuiTabActions";

// ----------------------------------------------------------------------------

export { MuiTab, MuiTabs, MuiTabsList };
