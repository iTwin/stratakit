/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { svgPlaceholder } from "@stratakit/icons/placeholder";
import { Icon } from "@stratakit/mui";

export default () => {
	return (
		<List disablePadding dense>
			<ListItem disablePadding>
				<ListItemButton href="#dashboard" nativeButton={false}>
					<ListItemIcon>
						<Icon href={svgPlaceholder} />
					</ListItemIcon>
					<ListItemText primary="Dashboard" />
				</ListItemButton>
			</ListItem>
			<ListItem disablePadding defaultExpanded={true}>
				<ListItemButton>
					<ListItemIcon>
						<Icon href={svgPlaceholder} />
					</ListItemIcon>
					<ListItemText primary="Management" />
				</ListItemButton>
				<List disablePadding indented>
					<ListItem disablePadding>
						<ListItemButton href="#users" nativeButton={false}>
							<ListItemIcon>
								<Icon href={svgPlaceholder} />
							</ListItemIcon>
							<ListItemText primary="Users" />
						</ListItemButton>
					</ListItem>
					<ListItem disablePadding>
						<ListItemButton selected href="#teams" nativeButton={false}>
							<ListItemIcon>
								<Icon href={svgPlaceholder} />
							</ListItemIcon>
							<ListItemText primary="Teams" />
						</ListItemButton>
					</ListItem>
				</List>
			</ListItem>
			<ListItem disablePadding>
				<ListItemButton href="#reports" nativeButton={false}>
					<ListItemIcon>
						<Icon href={svgPlaceholder} />
					</ListItemIcon>
					<ListItemText primary="Reports" />
				</ListItemButton>
			</ListItem>
		</List>
	);
};
