/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Stack from "@mui/material/Stack";
import {
	defaultKeyFunction,
	type FilterArrayForProperties,
	isMultipleValue,
	isRangeFilter,
	type Properties,
	type Property,
	type RangeValue,
} from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

export function FilterLabel<P extends Properties<P>>({
	filter,
	properties,
}: {
	filter: FilterArrayForProperties<P>[number];
	properties: Properties<P>;
}) {
	const property = properties[filter.property] as Property<unknown>;
	const FilterLabel = property.filterLabelComponent as
		| React.ComponentType<{ filter: typeof filter }>
		| undefined;
	if (FilterLabel) {
		return <FilterLabel filter={filter} />;
	}

	return (
		<Stack direction="row" spacing={1}>
			<span>{property.label}: </span>
			<FilterValue filter={filter} properties={properties} />
		</Stack>
	);
}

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

interface RangeLabelProps<T> {
	value: RangeValue<T> | undefined;
	labelComponent: React.ComponentType<{ value: T }>;
}

function RangeLabel<T>(props: RangeLabelProps<T>) {
	const { value, labelComponent: Label } = props;
	const startValue = value ? value[0] : undefined;
	const endValue = value ? value[1] : undefined;
	const hasStart = typeof startValue !== "undefined";
	const hasEnd = typeof endValue !== "undefined";

	if (hasStart && hasEnd) {
		if (Object.is(startValue, endValue)) {
			return <Label value={startValue} />;
		}

		return (
			<>
				<Label value={startValue} /> - <Label value={endValue} />
			</>
		);
	}

	if (hasStart) {
		return (
			<>
				&gt; <Label value={startValue} />
			</>
		);
	}

	if (hasEnd) {
		return (
			<>
				&lt; <Label value={endValue} />
			</>
		);
	}
}

function FilterValue<P extends Properties<P>>({
	filter,
	properties,
}: {
	filter: FilterArrayForProperties<P>[number];
	properties: Properties<P>;
}) {
	const property = properties[filter.property] as Property<unknown>;
	const ValueLabel = (property.valueLabelComponent ??
		DefaultValueLabel) as React.ComponentType<{
		value: unknown;
	}>;

	if (isRangeFilter(filter)) {
		return <RangeLabel value={filter.value} labelComponent={ValueLabel} />;
	}

	if (!isMultipleValue(property)) {
		return <ValueLabel value={filter.value} />;
	}

	if (!Array.isArray(filter.value)) {
		throw new Error("A multiple-value filter must contain an array");
	}

	const Labels =
		property.multipleValueLabelComponent ?? DefaultMultipleValueList;
	const keyFunction = property.keyFunction ?? defaultKeyFunction;
	return (
		<Labels
			values={filter.value}
			keyFunction={keyFunction}
			valueLabelComponent={ValueLabel}
		/>
	);
}
