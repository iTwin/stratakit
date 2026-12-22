/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { svgMenuLarge } from "@stratakit/icons/menu";
import { Icon } from "@stratakit/mui";
import { NavigationDrawerContext } from "./~navigation.tsx";

import styles from "./~header.module.css";

// ----------------------------------------------------------------------------

export function Header() {
	const drawer = React.use(NavigationDrawerContext);

	return (
		<header className={styles.header}>
			{drawer && (
				<IconButton
					label="Open navigation"
					labelPlacement="right"
					onClick={() => drawer.setOpen(true)}
					edge="start"
				>
					<Icon href={svgMenuLarge} size="large" />
				</IconButton>
			)}
			<Typography variant="body-lg">StrataKit</Typography>
		</header>
	);
}
