/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Stack from "@mui/material/Stack";
import MenuDefault from "examples/mui/Menu.default.tsx";
import MenuDense from "examples/mui/Menu.dense.tsx";
import MenuGroup from "examples/mui/Menu.group.tsx";
import MenuSelectable from "examples/mui/Menu.selectable.tsx";
import MenuSubmenu from "examples/mui/Menu.submenu.tsx";
import MenuListDefault_ from "examples/mui/MenuList._default.tsx";

export default function MenuExamples() {
	return (
		<Stack spacing={4} sx={{ alignItems: "start" }}>
			<MenuDefault />
			<MenuDense />
			<MenuSelectable />
			<MenuGroup />
			<MenuSubmenu />
			<MenuListDefault_ />
		</Stack>
	);
}
