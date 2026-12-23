/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import ReactDOM from "react-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { svgDismiss } from "@stratakit/icons/dismiss";
import { svgWindowPopout } from "@stratakit/icons/window-popout";
import { Icon } from "@stratakit/mui";

import styles from "./Tabs.actions.module.css";

export default () => {
	const [value, setValue] = React.useState(0);
	const [closed, setClosed] = React.useState<number[]>([]);

	const tabsRef = React.useRef<HTMLDivElement>(null);

	const baseId = React.useId();

	const closeTab = (value: number) => {
		ReactDOM.flushSync(() => setClosed([...closed, value]));

		const tabsEl = tabsRef.current;
		if (!tabsEl) return;

		const tabEl = tabsEl.querySelector(`[role="tab"]`) as
			| HTMLElement
			| undefined;
		tabEl?.focus();
	};

	return (
		<>
			<Button>Ok</Button>
			<Box className={styles.container}>
				<Tabs
					// https://github.com/iTwin/stratakit/pull/2291#discussion_r4947420390
					key={closed.length}
					value={value}
					onChange={(_, value) => setValue(value)}
					ref={tabsRef}
				>
					{closed.includes(0) ? null : (
						<Tab
							label="Item One"
							id={`${baseId}-tab0`}
							actions={[
								<IconButton
									key="close"
									label="Close Item One"
									onClick={() => closeTab(0)}
								>
									<Icon href={svgDismiss} />
								</IconButton>,
								<IconButton key="popout" label="Popout Item One">
									<Icon href={svgWindowPopout} />
								</IconButton>,
							]}
						/>
					)}
					<Tab label="Item Two" id={`${baseId}-tab1`} />
					{closed.includes(2) ? null : (
						<Tab
							label="Item Three"
							id={`${baseId}-tab2`}
							actions={[
								<IconButton
									key="close"
									label="Close Item Three"
									onClick={() => closeTab(2)}
								>
									<Icon href={svgDismiss} />
								</IconButton>,
							]}
						/>
					)}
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
