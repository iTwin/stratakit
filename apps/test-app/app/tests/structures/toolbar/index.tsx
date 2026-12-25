/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ToggleButton from "@mui/material/ToggleButton";
import { Icon } from "@stratakit/foundations";
import { svgPlaceholderLarge } from "@stratakit/icons/placeholder";
import { unstable_Toolbar as Toolbar } from "@stratakit/structures";
import { definePage } from "~/~utils.tsx";

export default definePage(
	function Page() {
		const [active, setActive_] = React.useState("");
		const setActive = (id: string) => {
			setActive_((prev) => (prev === id ? "" : id));
		};
		const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
		const open = Boolean(anchorEl);
		const handleClose = () => {
			setAnchorEl(null);
		};
		return (
			<Toolbar.Group variant="solid">
				<Toolbar.Item
					render={
						<ToggleButton
							label="Click me"
							selected={active === "1"}
							onChange={() => setActive("1")}
							value="1"
						>
							<Icon href={svgPlaceholderLarge} size="large" />
						</ToggleButton>
					}
				/>
				<Toolbar.Item
					render={(itemProps) => (
						<>
							<IconButton
								{...itemProps}
								color={undefined}
								label="Click me"
								aria-haspopup="true"
								aria-expanded={open ? "true" : "false"}
								onClick={(event) => setAnchorEl(event.currentTarget)}
							>
								<Icon href={svgPlaceholderLarge} size="large" />
							</IconButton>
							<Menu
								anchorEl={anchorEl}
								open={open}
								onClose={handleClose}
								slotProps={{
									list: {
										dense: true,
									},
								}}
							>
								<MenuItem onClick={handleClose}>Action 1</MenuItem>
								<MenuItem onClick={handleClose}>Action 2</MenuItem>
								<MenuItem onClick={handleClose}>Action 3</MenuItem>
							</Menu>
						</>
					)}
				/>
				<Toolbar.Item
					render={
						<ToggleButton
							label="Click me"
							selected={active === "3"}
							onChange={() => setActive("3")}
							value="3"
						>
							<Icon href={svgPlaceholderLarge} size="large" />
						</ToggleButton>
					}
				/>
			</Toolbar.Group>
		);
	},
	{
		visual: () => <VisualTest />,
		vertical: () => <TestToolbar orientation="vertical" />,
		emphasis: () => <TestToolbar orientation="horizontal" variant="emphasis" />,
	},
);

interface TestToolbarProps {
	orientation: "horizontal" | "vertical";
	hasPopup?: boolean;
	variant?: React.ComponentProps<typeof Toolbar.Group>["variant"];
}

function TestToolbar({
	orientation,
	hasPopup,
	variant = "solid",
}: TestToolbarProps) {
	const labelPlacement = orientation === "vertical" ? "right" : undefined;
	return (
		<Toolbar.Group variant={variant} orientation={orientation}>
			<Toolbar.Item
				render={
					<IconButton label="Click me" labelPlacement={labelPlacement}>
						<Icon href={svgPlaceholderLarge} size="large" />
					</IconButton>
				}
			/>
			<Divider
				orientation={orientation === "horizontal" ? "vertical" : "horizontal"}
				flexItem
				margin
				variant="middle"
			/>
			<Toolbar.Item
				render={
					<ToggleButton
						label="Click me"
						selected
						value="1"
						labelPlacement={labelPlacement}
					>
						<Icon href={svgPlaceholderLarge} size="large" />
					</ToggleButton>
				}
			/>
			<Toolbar.Item
				render={
					<IconButton
						label="Click me"
						labelPlacement={labelPlacement}
						aria-haspopup={hasPopup ? "true" : undefined} // Just for visual test. Do not do this in real code.
					>
						<Icon href={svgPlaceholderLarge} size="large" />
					</IconButton>
				}
			/>
		</Toolbar.Group>
	);
}

function VisualTest() {
	return (
		<div
			style={{
				display: "flex",
				gap: "var(--stratakit-space-200)",
				flexDirection: "column",
				alignItems: "flex-start",
			}}
		>
			<TestToolbar orientation="horizontal" hasPopup />
			<TestToolbar orientation="vertical" />
		</div>
	);
}
