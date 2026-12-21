/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
	defaultKeyFunction,
	type Filter,
	type FilterArrayForProperties,
	type FilterTypesForProperties,
	isLongListProperty,
	isShortListProperty,
	type Properties,
	type ValueFromProperty,
} from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";
import { FilterBar } from "./FilterBar.tsx";
import { FilterButton } from "./FilterButton.tsx";
import { FilterPanel } from "./Panel.tsx";

import styles from "./Filter.module.css";

function FilterLabel<P extends Properties<P>>({
	filter,
	properties,
}: {
	filter: Filter<FilterTypesForProperties<P>>;
	properties: Properties<P>;
}) {
	const property = properties[filter.property];
	const ValueLabel = property.valueLabelComponent ?? DefaultValueLabel;

	if (isShortListProperty(property) || isLongListProperty(property)) {
		const valueArray = filter.value as ValueFromProperty<typeof property>;
		const getKey = property.getKeyFunction ?? defaultKeyFunction;
		return (
			<Stack spacing={1} direction="row" className={styles.chip}>
				<span>
					{property.label}
					{": "}
				</span>
				<span>
					{valueArray.map((value, index) => (
						<span key={getKey(value)}>
							{index > 0 && ", "}
							<ValueLabel value={value} />
						</span>
					))}
				</span>
			</Stack>
		);
	}

	return (
		<>
			{property.label}: <ValueLabel value={filter.value} />
		</>
	);
}

export function Filters<P extends Properties<P>>(props: {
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
					definitions={properties}
					filters={filters}
					onFiltersChange={onFiltersChange}
				/>
			</Popover>
			<Stack spacing={2} style={{ alignItems: "flex-start" }}>
				<FilterButton
					count={filters.length}
					ref={setAnchorEl}
					aria-haspopup="dialog"
					aria-expanded={open}
					onClick={() => setOpen(true)}
				/>
				<FilterBar<FilterTypesForProperties<P>>
					filters={filters}
					onFiltersChange={onFiltersChange}
					filterLabelComponent={(props) => (
						<FilterLabel properties={properties} {...props} />
					)}
				/>
			</Stack>
		</>
	);
}
