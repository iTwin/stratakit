/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Outlet } from "react-router";
import { Header } from "./~header.tsx";
import {
	AppNavigationDrawer,
	AppNavigationRail,
	NavigationDrawerContext,
	SkipLinkContext,
} from "./~navigation.tsx";
import { useIsWideScreen, useLocalStorage } from "./~utils.tsx";

import styles from "./~layout.module.css";

// ----------------------------------------------------------------------------

/**
 * A layout route that wraps pages with the NavigationRail and Header.
 * The NavigationRail collapses into a Drawer on narrow viewports.
 *
 * @see https://reactrouter.com/start/framework/routing#layout-routes
 */
export default function AppLayout() {
	const [drawerOpen, setDrawerOpen] = React.useState(false);
	const isWideScreen = useIsWideScreen();

	const showNavigation = useLocalStorage("🥝:show-navigation") !== "false";

	const mainContentId = React.useId();
	const mainContent = React.useDeferredValue(<Outlet />, null); // Defer rendering main content

	// Reset the drawer open state when switching to the wide layout.
	if (isWideScreen && drawerOpen) setDrawerOpen(false);

	// Hide navigation if localStorage flag is set, or until the screen size is known
	if (!showNavigation || isWideScreen === undefined) {
		return <>{mainContent}</>;
	}

	// The same tree is rendered on all screen sizes so that state is preserved when resizing.
	return (
		<SkipLinkContext value={isWideScreen ? { id: mainContentId } : null}>
			<NavigationDrawerContext
				value={
					isWideScreen ? null : { open: drawerOpen, setOpen: setDrawerOpen }
				}
			>
				<div className={styles.layout}>
					{/* Preserve the expanded state across resizes (e.g. wide → narrow → wide). */}
					<React.Activity mode={isWideScreen ? "visible" : "hidden"}>
						<AppNavigationRail className={styles.appNav} />
					</React.Activity>
					{!isWideScreen && <AppNavigationDrawer />}

					<div className={styles.mainContentWrapper}>
						{/* Prevent focus outline from getting clipped */}
						<style>{`[id=${mainContentId}] { outline-offset: -4px; }`}</style>
						<Header />
						<div className={styles.mainContent}>{mainContent}</div>
					</div>
				</div>
			</NavigationDrawerContext>
		</SkipLinkContext>
	);
}
