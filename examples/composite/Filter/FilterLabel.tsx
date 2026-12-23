/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Stack from "@mui/material/Stack";
import {
	defaultKeyFunction,
	type Filter,
	type FilterTypesForProperties,
	isMultipleValue,
	type Properties,
} from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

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
		DefaultValueLabel) as React.ComponentType<{
		value: unknown;
	}>;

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

export function FilterLabel<P extends Properties<P>>({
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
