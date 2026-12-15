/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { svgDelete } from "@stratakit/icons/delete";
import { svgEmail } from "@stratakit/icons/email";
import { svgError } from "@stratakit/icons/error";
import { Icon } from "@stratakit/mui";

export default () => {
	return (
		<List disablePadding indented>
			<ListItem disablePadding>
				<ListItemButton selected aria-pressed="true">
					<ListItemIcon>
						<Icon href={svgEmail} />
					</ListItemIcon>
					<ListItemText primary="All Mail" />
				</ListItemButton>
			</ListItem>
			<ListItem disablePadding>
				<ListItemButton>
					<ListItemIcon>
						<Icon href={svgError} />
					</ListItemIcon>
					<ListItemText primary="Spam" />
				</ListItemButton>
			</ListItem>
			<ListItem disablePadding>
				<ListItemButton>
					<ListItemIcon>
						<Icon href={svgDelete} />
					</ListItemIcon>
					<ListItemText primary="Trash" />
				</ListItemButton>
			</ListItem>
		</List>
	);
};
