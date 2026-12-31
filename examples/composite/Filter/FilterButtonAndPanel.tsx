/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Drawer from "@mui/material/Drawer";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { FilterButton } from "./FilterButton.tsx";
import { FilterPanel } from "./FilterPanel.tsx";

import type { FilterArrayForProperties, Properties } from "./core.ts";

export function FilterButtonAndPanel<P extends Properties<P>>(props: {
	properties: P;
	filters: FilterArrayForProperties<P>;
	onFiltersChange: (filters: FilterArrayForProperties<P>) => void;
}) {
	const { filters, properties, onFiltersChange } = props;
	const headingId = React.useId();
	const [open, setOpen] = React.useState(false);
	const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
		null,
	);

	const isLarge = useMediaQuery("(min-width: 800px)");

	const Container = isLarge ? PopoverContainer : DrawerContainer;

	return (
		<>
			<FilterButton
				count={filters.length}
				ref={setAnchorEl}
				aria-haspopup="dialog"
				aria-expanded={open}
				onClick={() => setOpen(true)}
			/>
			<Container
				onOpenChange={setOpen}
				open={open}
				headingId={headingId}
				anchor={anchorEl}
			>
				<Typography
					variant="headline-sm"
					render={<h2 />}
					id={headingId}
					gutterBottom={true}
				>
					FILTERS
				</Typography>
				<FilterPanel
					properties={properties}
					filters={filters}
					onFiltersChange={onFiltersChange}
				/>
			</Container>
		</>
	);
}

interface ContainerProps extends React.PropsWithChildren {
	open: boolean;
	onOpenChange: (value: boolean) => void;
	headingId: string;
	anchor: HTMLButtonElement | null;
}

function DrawerContainer(props: ContainerProps) {
	const isPortrait = useMediaQuery("(orientation: portrait)");

	const { open, onOpenChange, children, headingId } = props;
	return (
		<Drawer
			open={open}
			onClose={() => onOpenChange(false)}
			anchor={isPortrait ? "bottom" : "left"}
			slotProps={{
				paper: {
					style: { padding: "var(--stratakit-space-400)" },
					"aria-labelledby": headingId,
				},
			}}
		>
			{children}
		</Drawer>
	);
}

function PopoverContainer(props: ContainerProps) {
	const { open, onOpenChange, children, headingId, anchor } = props;
	return (
		<Popover
			open={open}
			anchorEl={anchor}
			onClose={() => onOpenChange(false)}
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
			{children}
		</Popover>
	);
}
