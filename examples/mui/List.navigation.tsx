/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { svgChevronDown } from "@stratakit/icons/chevron-down";
import { svgChevronUp } from "@stratakit/icons/chevron-up";
import { svgPlaceholder } from "@stratakit/icons/placeholder";
import { Icon } from "@stratakit/mui";

import styles from "./List.navigation.module.css";

export default () => {
	const [open, setOpen] = React.useState(false);

	const handleClick = () => {
		setOpen(!open);
	};

	return (
		<List disablePadding dense>
			<ListItem disablePadding>
				<ListItemButton render={<a />} nativeButton={false}>
					<ListItemIcon>
						<Icon href={svgPlaceholder} />
					</ListItemIcon>
					<ListItemText primary="Dashboard" />
				</ListItemButton>
			</ListItem>

			<ListItem className={styles.disclosure} disablePadding>
				<ListItemButton
					onClick={handleClick}
					aria-expanded={open}
					aria-controls="management-group"
				>
					<ListItemIcon>
						<Icon href={svgPlaceholder} />
					</ListItemIcon>
					<ListItemText primary="Management" />
					<Icon href={open ? svgChevronUp : svgChevronDown} />
				</ListItemButton>
				<List
					id="management-group"
					className={styles.group}
					disablePadding
					hidden={open ? undefined : true}
				>
					<ListItem disablePadding>
						<ListItemButton
							className={styles.groupButton}
							render={<a />}
							nativeButton={false}
						>
							<ListItemIcon>
								<Icon href={svgPlaceholder} />
							</ListItemIcon>
							<ListItemText primary="Users" />
						</ListItemButton>
					</ListItem>
					<ListItem disablePadding>
						<ListItemButton
							className={styles.groupButton}
							selected
							data-selected="true"
							render={<a />}
							nativeButton={false}
						>
							<ListItemIcon>
								<Icon href={svgPlaceholder} />
							</ListItemIcon>
							<ListItemText primary="Teams" />
						</ListItemButton>
					</ListItem>
				</List>
			</ListItem>
			<ListItem disablePadding>
				<ListItemButton render={<a />} nativeButton={false}>
					<ListItemIcon>
						<Icon href={svgPlaceholder} />
					</ListItemIcon>
					<ListItemText primary="Reports" />
				</ListItemButton>
			</ListItem>
		</List>
	);
};
