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
	isMultipleValue,
	type Properties,
} from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";
import { FilterBar } from "./FilterBar.tsx";
import { FilterButton } from "./FilterButton.tsx";
import { FilterPanel } from "./FilterPanel.tsx";

function DefaultMultipleValueList<T>(props: {
	values: T[];
	keyFunction: (value: T) => string;
	valueLabelComponent: React.ComponentType<{ value: T }>;
}) {
	const { values, keyFunction, valueLabelComponent: Label } = props;

	return values.map((value, index) => (
		<React.Fragment key={keyFunction(value)}>
			{index > 0 && ", "}
			<Label value={value} />
		</React.Fragment>
	));
}

function FilterValue<P extends Properties<P>>({
	filter,
	properties,
}: {
	filter: Filter<FilterTypesForProperties<P>>;
	properties: Properties<P>;
}) {
	const property = properties[filter.property];
	const ValueLabel = (property.valueLabelComponent ??
		DefaultValueLabel) as React.ComponentType<{ value: unknown }>;

	if (!isMultipleValue(property)) {
		return <ValueLabel value={filter.value} />;
	}

	if (!Array.isArray(filter.value)) {
		throw new Error("A multiple-value filter must contain an array");
	}

	const Labels =
		property.multipleValueLabelComponent ?? DefaultMultipleValueList;
	const keyFunction = property.getKeyFunction ?? defaultKeyFunction;
	return (
		<Labels
			values={filter.value}
			keyFunction={keyFunction}
			valueLabelComponent={ValueLabel}
		/>
	);
}

function FilterLabel<P extends Properties<P>>({
	filter,
	properties,
}: {
	filter: Filter<FilterTypesForProperties<P>>;
	properties: Properties<P>;
}) {
	const property = properties[filter.property];
	return (
		<Stack direction="row" spacing={1}>
			<span>{property.label}: </span>
			<FilterValue filter={filter} properties={properties} />
		</Stack>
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
					properties={properties}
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
