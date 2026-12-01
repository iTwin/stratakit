/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Button from "@mui/material/Button";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";

import styles from "./Popover.default.module.css";

export default () => {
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
				About non-modal
			</Button>
			<Popover
				open={open}
				anchorEl={anchorEl}
				onClose={() => setOpen(false)} // TODO: delay when closing
				anchorOrigin={{
					vertical: "bottom",
					horizontal: "left",
				}}
				slotProps={{
					paper: {
						className: styles.popover,
						"aria-labelledby": headingId,
					},
				}}
				nonModal
				anchorReference="none" // Positioning issue with `keepMounted`. Let Ariakit handle positioning (no good way to handle via theme, e.g. change `anchorOrigin` based on `nonModal`)
			>
				<Typography
					variant="headline-sm"
					render={<h2 />}
					id={headingId}
					gutterBottom={true}
				>
					Non-Modal Popover
				</Typography>
				<Typography gutterBottom>
					A non-modal popover does not block interaction with the rest of the
					application.
				</Typography>
				<div
					style={{
						gap: "var(--stratakit-space-200)",
						display: "flex",
						justifyContent: "flex-end",
					}}
				>
					<Button onClick={() => setOpen(false)}>Cancel</Button>
					<Button onClick={() => setOpen(false)} color="primary">
						Got it
					</Button>
				</div>
			</Popover>
		</>
	);
};
