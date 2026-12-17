/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import * as AriakitMenu from "@ariakit/react/menu";
import { useStoreState } from "@ariakit/react/store";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import { listClasses } from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { menuClasses } from "@mui/material/Menu";
import { type MenuItemProps, menuItemClasses } from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import { PortalContext } from "@stratakit/foundations";
import { svgChevronDown } from "@stratakit/icons/chevron-down";
import { svgChevronRight } from "@stratakit/icons/chevron-right";
import { svgChevronUp } from "@stratakit/icons/chevron-up";
import { Icon } from "@stratakit/mui";
import cx from "classnames";

import styles from "./Menu.submenu.module.css";

export default () => {
	const menuStore = AriakitMenu.useMenuStore();
	const open = useStoreState(menuStore, "open");

	return (
		<AriakitMenu.MenuProvider store={menuStore}>
			<Button
				endIcon={<Icon href={open ? svgChevronUp : svgChevronDown} />}
				render={<AriakitMenu.MenuButton />}
			>
				File actions
			</Button>
			<Menu>
				<MenuItem>Rename</MenuItem>
				<AriakitMenu.MenuProvider>
					<AriakitMenu.MenuButton render={<MenuItem />}>
						<ListItemText>Share</ListItemText>
						<Icon href={svgChevronRight} />
					</AriakitMenu.MenuButton>
					<Menu>
						<MenuItem>Copy link</MenuItem>
						<MenuItem>Send by email</MenuItem>
						<MenuItem disabled>Invite by snail mail</MenuItem>
					</Menu>
				</AriakitMenu.MenuProvider>
				<MenuItem>Delete</MenuItem>
			</Menu>
		</AriakitMenu.MenuProvider>
	);
};

function Menu(props: React.ComponentProps<"div"> & { dense?: boolean }) {
	const { dense, ...rest } = props;

	const menuStore = AriakitMenu.useMenuContext();
	const isSubmenu = !!menuStore?.parent;

	return (
		<AriakitMenu.Menu
			render={<Paper elevation={8} />}
			portal
			portalElement={React.use(PortalContext)?.container}
			gutter={isSubmenu ? 2 : 8}
			shift={isSubmenu ? -4 : undefined}
			{...rest}
			className={cx(
				menuClasses.root,
				menuClasses.paper,
				menuClasses.list,
				{ [listClasses.dense]: dense },
				styles.menu,
				props.className,
			)}
		/>
	);
}

function MenuItem(
	props: React.ComponentProps<"button"> &
		Pick<
			MenuItemProps,
			"selected" | "divider" | "disabled" | "render" | "nativeButton"
		>,
) {
	const { selected, divider, ...rest } = props;

	return (
		<ListItem
			disablePadding
			render={
				<ButtonBase
					nativeButton
					{...rest}
					render={
						<AriakitMenu.MenuItem
							role={selected !== undefined ? "menuitemcheckbox" : undefined}
							aria-checked={selected !== undefined ? selected : undefined}
							disabled={props.disabled}
							render={props.render}
						/>
					}
					className={cx(
						menuItemClasses.root,
						{
							[menuItemClasses.selected]: selected,
							[menuItemClasses.divider]: divider,
							[menuItemClasses.disabled]: props.disabled,
						},
						props.className,
					)}
				/>
			}
		/>
	);
}
