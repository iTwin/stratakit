/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import IconButton from "@mui/material/IconButton";
import { svgAddLarge } from "@stratakit/icons/add";
import { svgDeleteLarge } from "@stratakit/icons/delete";
import { svgEditLarge } from "@stratakit/icons/edit";
import { svgRedoLarge } from "@stratakit/icons/redo";
import { svgSaveLarge } from "@stratakit/icons/save";
import { svgUndoLarge } from "@stratakit/icons/undo";
import { Icon } from "@stratakit/mui";
import { unstable_Toolbar as Toolbar } from "@stratakit/structures";

export default () => {
	return (
		<Toolbar.Root variant="solid" aria-label="Scene controls">
			<Toolbar.Group aria-label="Editing">
				<Toolbar.Item
					render={
						<IconButton label="Add">
							<Icon href={svgAddLarge} size="large" />
						</IconButton>
					}
				/>
				<Toolbar.Item
					render={
						<IconButton label="Edit">
							<Icon href={svgEditLarge} size="large" />
						</IconButton>
					}
				/>
				<Toolbar.Item
					render={
						<IconButton label="Delete">
							<Icon href={svgDeleteLarge} size="large" />
						</IconButton>
					}
				/>
			</Toolbar.Group>

			<Toolbar.Group aria-label="History">
				<Toolbar.Item
					render={
						<IconButton label="Undo">
							<Icon href={svgUndoLarge} size="large" />
						</IconButton>
					}
				/>
				<Toolbar.Item
					render={
						<IconButton label="Redo">
							<Icon href={svgRedoLarge} size="large" />
						</IconButton>
					}
				/>
				<Toolbar.Item
					render={
						<IconButton label="Save">
							<Icon href={svgSaveLarge} size="large" />
						</IconButton>
					}
				/>
			</Toolbar.Group>
		</Toolbar.Root>
	);
};
