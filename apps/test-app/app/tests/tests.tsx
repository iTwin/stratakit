/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Link, Outlet, useMatches } from "react-router";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { Text, VisuallyHidden } from "@stratakit/bricks";
import cx from "classnames";
import { components } from "~/~meta.ts";
import { SkipLinkContext } from "~/~navigation.tsx";
import {
	isProduction,
	toKebabCase,
	useLocalStorage,
	VariantsListContext,
	VariantsListProvider,
} from "~/~utils.tsx";

import styles from "./tests.module.css";

// ----------------------------------------------------------------------------

export default function Page() {
	const matches = useMatches();
	const title = (matches.at(-1)?.handle as { title: string })?.title ?? "Tests";
	const currentPath = matches.at(-1)?.pathname ?? "";

	const showNavigation = useLocalStorage("🥝:show-navigation") !== "false";

	return (
		<>
			<title>{`${title} – StrataKit`}</title>
			<VariantsListProvider>
				<div className={styles.page}>
					{showNavigation ? (
						<SecondaryNavigation currentPath={currentPath} />
					) : null}

					<main className={styles.main} id={React.use(SkipLinkContext)?.id}>
						<VisuallyHidden render={(props) => <h1 {...props} />}>
							{title}
						</VisuallyHidden>

						<Outlet />
					</main>
				</div>
			</VariantsListProvider>
		</>
	);
}

// ----------------------------------------------------------------------------

const packages = ["bricks", "structures", "foundations"] as const;

function isPrivate(packageName: string, component: string) {
	return isProduction && packageName === "structures" && component === "List";
}

function SecondaryNavigation({ currentPath }: { currentPath: string }) {
	const { variants } = React.useContext(VariantsListContext);
	const headingId = React.useId();

	return (
		<nav className={cx(styles.secondaryNav)} aria-labelledby={headingId}>
			<VisuallyHidden render={<h2 />} id={headingId}>
				StrataKit components
			</VisuallyHidden>

			{packages.map((packageName) => {
				const componentList = components[packageName];

				return (
					<React.Fragment key={packageName}>
						<Text variant="body-md" render={<h3 />} className={styles.h3}>
							{packageName}
						</Text>
						<List className={styles.navList} disablePadding dense>
							{componentList
								.filter(
									(componentName) => !isPrivate(packageName, componentName),
								)
								.map((componentName) => {
									const href = `/tests/${toKebabCase(componentName)}`;
									const isActive = currentPath === href;

									// Display variants for the current component
									if (isActive && variants.length > 0) {
										return (
											<ListItem
												key={componentName}
												disablePadding
												defaultExpanded
											>
												<ListItemButton>
													<ListItemText primary={componentName} />
												</ListItemButton>
												<List disablePadding dense indented>
													{variants.map((variant) => (
														<ListItem key={variant.name} disablePadding>
															<ListItemButton
																selected={variant.isCurrent}
																nativeButton={false}
																render={
																	<Link to={{ search: variant.url }} replace />
																}
															>
																<ListItemText primary={variant.name} />
															</ListItemButton>
														</ListItem>
													))}
												</List>
											</ListItem>
										);
									}

									return (
										<ListItem key={componentName} disablePadding>
											<ListItemButton
												selected={isActive}
												nativeButton={false}
												href={href}
												render={<Link to={href} />}
											>
												<ListItemText primary={componentName} />
											</ListItemButton>
										</ListItem>
									);
								})}
						</List>
					</React.Fragment>
				);
			})}
		</nav>
	);
}
