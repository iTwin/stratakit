/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import { FilterButton } from "./FilterButton.tsx";
import { FilterPanel } from "./FilterPanel.tsx";

import type { FilterArrayForProperties, Properties } from "./core.ts";

export function FilterButtonAndPanel<P extends Properties<P>>(props: {
	properties: P;
	filters: FilterArrayForProperties<P>;
	onFiltersChange: (filters: FilterArrayForProperties<P>) => void;
}) {
	const { onFiltersChange, filters, properties } = props;
	const headingId = React.useId();
	const [open, setOpen] = React.useState(false);
	const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
		null,
	);

	return (
		<>
			<FilterButton
				count={filters.length}
				ref={setAnchorEl}
				aria-haspopup="dialog"
				aria-expanded={open}
				onClick={() => setOpen(true)}
			/>
			<Popover
				open={open}
				anchorEl={anchorEl}
				onClose={() => setOpen(false)}
				anchorOrigin={{
					vertical: "bottom",
					horizontal: "left",
				}}
				slotProps={{
					paper: {
						style: { padding: "var(--stratakit-space-400)" },
						"aria-labelledby": headingId,
					},
				}}
			>
				<Typography
					variant="headline-sm"
					render={<h2 />}
					id={headingId}
					gutterBottom={true}
				>
					Filters
				</Typography>
				<FilterPanel
					properties={properties}
					filters={filters}
					onFiltersChange={onFiltersChange}
				/>
			</Popover>
		</>
	);
}
