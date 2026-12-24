/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { useHref, useLocation } from "react-router";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import { svgComponentsLarge } from "@stratakit/icons/components";
import { svgDismissLarge } from "@stratakit/icons/dismiss";
import { svgDocumentationLarge } from "@stratakit/icons/documentation";
import { svgSettingsLarge } from "@stratakit/icons/settings";
import { Icon } from "@stratakit/mui";
import { unstable_NavigationRail as NavigationRail } from "@stratakit/structures";
import { SettingsDialog, useSettingsStore } from "./~settings.tsx";
import { isProduction } from "./~utils.tsx";
import { SvgBentleyLogo } from "./assets/SvgBentleyLogo.tsx";
import { SvgStrataKitLogo } from "./assets/SvgStrataKitLogo.tsx";

import styles from "./~navigation.module.css";
import svgIcons from "./assets/icons.svg";
import svgMui from "./assets/mui.svg";
import svgSandbox from "./assets/sandbox.svg";
import svgTokens from "./assets/tokens.svg";

// ----------------------------------------------------------------------------

// TODO: Find better icons for some of these items
const navItems = [
	[
		{ path: "/tokens", label: "Tokens", icon: `${svgTokens}#icon` },
		{ path: "/icons", label: "Icons", icon: `${svgIcons}#icon` },
		{ path: "/mui", label: "MUI components", icon: `${svgMui}#icon` },
		{
			path: "/tests",
			label: "StrataKit components",
			icon: svgComponentsLarge,
			startingPath: "/tests/anchor", // Use first component starting path to avoid landing on empty page
		},
		{ path: "/sandbox", label: "Sandbox", icon: `${svgSandbox}#icon` },
	],
	[
		isProduction && {
			path: "/docs",
			label: "Documentation",
			icon: svgDocumentationLarge,
		},
	].filter(Boolean),
] as {
	path: string;
	label: string;
	icon: React.JSX.Element | string;
	startingPath?: string;
}[][];

// ----------------------------------------------------------------------------

/** Provides the main content's `id` that the skip link points to. */
export const SkipLinkContext = React.createContext<{ id: string } | null>(null);

/** Provided by the layout on narrow viewports, where the Drawer is rendered. */
export const NavigationDrawerContext = React.createContext<{
	open: boolean;
	setOpen: (open: boolean) => void;
} | null>(null);

// ----------------------------------------------------------------------------

/** Must be rendered inside `NavigationDrawerContext`. */
export function AppNavigationDrawer() {
	const { open = false, setOpen } = React.use(NavigationDrawerContext) ?? {};

	return (
		<Drawer open={open} onClose={() => setOpen?.(false)}>
			<AppNavigationRail
				className={styles.drawerNav}
				expanded // Stay expanded inside the Drawer
			/>
		</Drawer>
	);
}

// ----------------------------------------------------------------------------

interface AppNavigationRailProps
	extends Omit<React.ComponentProps<"nav">, "children">,
		Pick<React.ComponentProps<typeof NavigationRail.Root>, "expanded"> {}

export function AppNavigationRail(props: AppNavigationRailProps) {
	const skipLink = React.use(SkipLinkContext);
	const drawer = React.use(NavigationDrawerContext);

	const [settingsOpen, setSettingsOpen] = React.useState(false);
	const location = useLocation();
	const debugMode = useSettingsStore((state) => state.debugMode);

	return (
		<NavigationRail.Root {...props}>
			<NavigationRail.Header>
				{skipLink && (
					<Button
						className={styles.skipLink}
						render={<a href={`#${skipLink.id}`} />}
					>
						Skip to content
					</Button>
				)}
				<IconButton
					label="Home"
					labelPlacement="right"
					render={<RegularLink to="/" />}
					edge="both"
				>
					<Icon
						size="large"
						className={styles.logo}
						render={debugMode ? <SvgStrataKitLogo /> : <SvgBentleyLogo />}
					/>
				</IconButton>
				{drawer ? (
					<IconButton
						label="Close navigation"
						labelPlacement="right"
						onClick={() => drawer.setOpen(false)}
						className={styles.dismissButton}
						edge="end"
					>
						<Icon href={svgDismissLarge} size="large" />
					</IconButton>
				) : (
					<NavigationRail.ToggleButton />
				)}
			</NavigationRail.Header>

			<NavigationRail.Content>
				{navItems.length > 0 &&
					navItems.map((group, groupIndex) => (
						<React.Fragment key={group.map((item) => item.path).join(",")}>
							<NavigationRail.List
								items={group.map((item) => {
									const isActive = location.pathname.startsWith(item.path);

									return (
										<NavigationRail.Link
											key={item.path}
											icon={item.icon}
											label={item.label}
											active={isActive}
											render={
												<RegularLink to={item.startingPath || item.path} />
											}
										/>
									);
								})}
							/>
							{groupIndex < navItems.length - 1 && (
								<Divider role="presentation" />
							)}
						</React.Fragment>
					))}
			</NavigationRail.Content>

			<NavigationRail.Footer>
				<NavigationRail.Button
					label="Settings"
					icon={svgSettingsLarge}
					onClick={() => setSettingsOpen(true)}
				/>
				<SettingsDialog
					open={settingsOpen}
					onClose={() => setSettingsOpen(false)}
				/>
			</NavigationRail.Footer>
		</NavigationRail.Root>
	);
}

// ----------------------------------------------------------------------------

interface RegularLinkProps
	extends Omit<React.ComponentPropsWithoutRef<"a">, "href"> {
	to: string;
}

/** Wrapper over `<a>` that resolves URLs using react-router.  */
function RegularLink({ to, ...props }: RegularLinkProps) {
	return <a href={useHref(to)} {...props} />;
}
