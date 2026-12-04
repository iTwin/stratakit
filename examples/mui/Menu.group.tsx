/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Button from "@mui/material/Button";
import ListSubheader from "@mui/material/ListSubheader";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { svgChevronDown } from "@stratakit/icons/chevron-down";
import { svgChevronUp } from "@stratakit/icons/chevron-up";
import { Icon } from "@stratakit/mui";

import styles from "./Menu.group.module.css";

export default () => {
	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
	const open = Boolean(anchorEl);
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<>
			<Button
				aria-haspopup="true"
				aria-expanded={open ? "true" : "false"}
				endIcon={<Icon href={open ? svgChevronUp : svgChevronDown} />}
				onClick={(event) => setAnchorEl(event.currentTarget)}
			>
				User actions
			</Button>
			<Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
				<MenuItem onClick={handleClose}>Profile</MenuItem>
				<MenuItem onClick={handleClose} divider>
					My account
				</MenuItem>
				<MenuGroup label="Help">
					<MenuItem onClick={handleClose}>Documentation</MenuItem>
					<MenuItem onClick={handleClose}>Support</MenuItem>
					<MenuItem onClick={handleClose} divider>
						AI chat
					</MenuItem>
				</MenuGroup>
				<MenuItem onClick={handleClose}>Logout</MenuItem>
			</Menu>
		</>
	);
};

interface MenuGroupProps {
	label: string;
	children?: React.ReactNode;
}

function MenuGroup(props: MenuGroupProps) {
	const id = React.useId();
	return (
		<div role="group" aria-labelledby={id}>
			<ListSubheader
				className={styles.menuGroupLabel}
				id={id}
				aria-hidden="true"
				render={<div />}
			>
				{props.label}
			</ListSubheader>
			{props.children}
		</div>
	);
}
