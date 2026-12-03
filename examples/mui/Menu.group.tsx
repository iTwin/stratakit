/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Button from "@mui/material/Button";
import ListItem from "@mui/material/ListItem";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { svgChevronDown } from "@stratakit/icons/chevron-down";
import { svgChevronUp } from "@stratakit/icons/chevron-up";
import { Icon } from "@stratakit/mui";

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
				Group menu
			</Button>
			<Menu
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				slotProps={{
					list: {
						render: <div />,
					},
				}}
			>
				<MenuGroup label="Group 1">
					<MenuItem
						onClick={handleClose}
						role="menuitem"
						render={<button />}
						nativeButton
						style={{ inlineSize: "100%" }}
					>
						Item 1
					</MenuItem>
					<MenuItem
						onClick={handleClose}
						role="menuitem"
						render={<button />}
						nativeButton
						style={{ inlineSize: "100%" }}
					>
						Item 2
					</MenuItem>
					<MenuItem
						onClick={handleClose}
						role="menuitem"
						render={<button />}
						nativeButton
						style={{ inlineSize: "100%" }}
					>
						Item 3
					</MenuItem>
				</MenuGroup>
				<MenuGroup label="Group 2">
					<MenuItem
						onClick={handleClose}
						role="menuitem"
						render={<button />}
						nativeButton
						style={{ inlineSize: "100%" }}
					>
						Item 4
					</MenuItem>
					<MenuItem
						onClick={handleClose}
						role="menuitem"
						render={<button />}
						nativeButton
						style={{ inlineSize: "100%" }}
					>
						Item 5
					</MenuItem>
				</MenuGroup>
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
			<ListItem id={id} aria-hidden="true" render={<div />}>
				{props.label}
			</ListItem>
			{props.children}
		</div>
	);
}
