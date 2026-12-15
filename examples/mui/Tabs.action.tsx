/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { svgDismiss } from "@stratakit/icons/dismiss";
import { svgWindowPopout } from "@stratakit/icons/window-popout";
import { Icon } from "@stratakit/mui";

import styles from "./Tabs.action.module.css";

export default () => {
	const [value, setValue] = React.useState(0);

	const baseId = React.useId();

	return (
		<>
			<Button>Ok</Button>
			<Box className={styles.container}>
				<Tabs value={value} onChange={(_, value) => setValue(value)}>
					<Tab
						label="Item One"
						id={`${baseId}-tab0`}
						actions={[
							<IconButton key="close" label="Close Item One">
								<Icon href={svgDismiss} />
							</IconButton>,
							<IconButton key="popout" label="Popout Item One">
								<Icon href={svgWindowPopout} />
							</IconButton>,
						]}
					/>
					<Tab label="Item Two" id={`${baseId}-tab1`} />
					<Tab
						label="Item Three"
						id={`${baseId}-tab2`}
						actions={[
							<IconButton key="close" label="Close Item Three">
								<Icon href={svgDismiss} />
							</IconButton>,
						]}
					/>
				</Tabs>
				{value === 0 && (
					<div role="tabpanel" aria-labelledby={`${baseId}-tab0`}>
						Item One
					</div>
				)}
				{value === 1 && (
					<div role="tabpanel" aria-labelledby={`${baseId}-tab1`}>
						Item Two
					</div>
				)}
				{value === 2 && (
					<div role="tabpanel" aria-labelledby={`${baseId}-tab2`}>
						Item Three
					</div>
				)}
			</Box>
			<Button>Ok</Button>
		</>
	);
};
