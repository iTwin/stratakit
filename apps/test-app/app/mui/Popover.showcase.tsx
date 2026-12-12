/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import VisuallyHidden from "@stratakit/bricks/VisuallyHidden";
import PopoverNested_ from "examples/mui/Popover._nested.tsx";
import PopoverDefault from "examples/mui/Popover.default.tsx";

import type { PopoverProps } from "@mui/material/Popover";

export default function PopoverExamples() {
	return (
		<Stack spacing={4} sx={{ alignItems: "start" }}>
			<PopoverDefault />
			<PopoverNested_ />
			<PopoverPlacement />
			<VisuallyHidden tabIndex={0}>Tab stop for focus</VisuallyHidden>
		</Stack>
	);
}

export function PopoverPlacement() {
	return (
		<Stack spacing={4} sx={{ alignSelf: "center" }}>
			<PlacedPopover
				triggerLabel="Bottom"
				anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
				transformOrigin={{ vertical: "top", horizontal: "center" }}
			/>
			<PlacedPopover
				triggerLabel="Bottom start"
				anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
			/>
			<PlacedPopover
				triggerLabel="Bottom end"
				anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
				transformOrigin={{ vertical: "top", horizontal: "right" }}
			/>
			<PlacedPopover
				triggerLabel="Left"
				anchorOrigin={{ vertical: "center", horizontal: "left" }}
				transformOrigin={{ vertical: "center", horizontal: "right" }}
			/>
			<PlacedPopover
				triggerLabel="Left start"
				transformOrigin={{ vertical: "top", horizontal: "right" }}
			/>
			<PlacedPopover
				triggerLabel="Left end"
				anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
				transformOrigin={{ vertical: "bottom", horizontal: "right" }}
			/>
			<PlacedPopover
				triggerLabel="Right"
				anchorOrigin={{ vertical: "center", horizontal: "right" }}
				transformOrigin={{ vertical: "center", horizontal: "left" }}
			/>
			<PlacedPopover
				triggerLabel="Right start"
				anchorOrigin={{ vertical: "top", horizontal: "right" }}
			/>
			<PlacedPopover
				triggerLabel="Right end"
				anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
				transformOrigin={{ vertical: "bottom", horizontal: "left" }}
			/>
			<PlacedPopover
				triggerLabel="Top"
				anchorOrigin={{ vertical: "top", horizontal: "center" }}
				transformOrigin={{ vertical: "bottom", horizontal: "center" }}
			/>
			<PlacedPopover
				triggerLabel="Top start"
				transformOrigin={{ vertical: "bottom", horizontal: "left" }}
			/>
			<PlacedPopover
				triggerLabel="Top end"
				anchorOrigin={{ vertical: "top", horizontal: "right" }}
				transformOrigin={{ vertical: "bottom", horizontal: "right" }}
			/>
		</Stack>
	);
}

interface PlacedPopoverProps {
	triggerLabel: string;
	anchorOrigin?: PopoverProps["anchorOrigin"];
	transformOrigin?: PopoverProps["transformOrigin"];
}

function PlacedPopover(props: PlacedPopoverProps) {
	const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
		null,
	);
	const [open, setOpen] = React.useState(false);
	const headingId = React.useId();

	return (
		<>
			<Button
				aria-haspopup="dialog"
				aria-expanded={open}
				onClick={() => setOpen((prev) => !prev)}
				ref={setAnchorEl}
			>
				{props.triggerLabel}
			</Button>
			<Popover
				open={open}
				anchorEl={anchorEl}
				onClose={() => setOpen(false)}
				anchorOrigin={props.anchorOrigin}
				transformOrigin={props.transformOrigin}
				slotProps={{
					paper: {
						"aria-labelledby": headingId,
					},
				}}
			>
				<Typography>
					anchorOrigin=
					{props.anchorOrigin ? JSON.stringify(props.anchorOrigin) : "default"}
				</Typography>
				<Typography>
					transformOrigin=
					{props.transformOrigin
						? JSON.stringify(props.transformOrigin)
						: "default"}
				</Typography>
			</Popover>
		</>
	);
}
