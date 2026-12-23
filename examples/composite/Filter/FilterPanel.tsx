/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Typography from "@mui/material/Typography";
import {
	isCustomProperty,
	isLongListProperty,
	isShortListProperty,
} from "./core.ts";
import { LongListSinglePicker } from "./LongListPicker.tsx";
import { ShortListPicker } from "./ShortListPicker.tsx";

import type {
	FilterArrayForProperties,
	FilterValueFromProperty,
	Properties,
	PropertyName,
	PropertyValuePickerProps,
} from "./core.ts";

type ValuePickerProps<
	P extends Properties<P>,
	Name extends PropertyName<P>,
> = PropertyValuePickerProps<FilterValueFromProperty<P[Name]>> & {
	property: P[Name];
};

function ValuePicker<P extends Properties<P>, Name extends PropertyName<P>>(
	props: ValuePickerProps<P, Name>,
) {
	const { property } = props;

	if (isCustomProperty<FilterValueFromProperty<P[Name]>>(property)) {
		const Picker = property.pickerComponent;
		return <Picker {...props} />;
	}

	if (isShortListProperty<FilterValueFromProperty<P[Name]>>(property)) {
		return <ShortListPicker {...props} property={property} />;
	}

	if (
		isLongListProperty<FilterValueFromProperty<P[Name]>>(property) &&
		!property.multiple
	) {
		return <LongListSinglePicker {...props} property={property} />;
	}
}

export function FilterPanel<P extends Properties<P>>(props: {
	properties: Properties<P>;
	filters: FilterArrayForProperties<P>;
	onFiltersChange: (filters: FilterArrayForProperties<P>) => void;
}) {
	const { properties, filters, onFiltersChange } = props;
	const propertyNames = Object.keys(properties) as Array<keyof P & string>;
	return (
		<div style={{ minWidth: "240px" }}>
			{propertyNames.map((name) => {
				const property = properties[name];
				const appliedFilterIndex = filters.findIndex(
					(filter) => filter.property === name,
				);
				const appliedFilter =
					appliedFilterIndex === -1 ? undefined : filters[appliedFilterIndex];
				return (
					<div key={name}>
						<Typography variant="body-md" color="textSecondary">
							{property.label}
						</Typography>
						<ValuePicker
							property={property}
							value={appliedFilter?.value}
							onValueChange={(newValue) => {
								if (newValue === undefined) {
									if (appliedFilterIndex !== -1) {
										onFiltersChange(filters.toSpliced(appliedFilterIndex, 1));
									}
									return;
								}

								if (appliedFilter) {
									const updateFilter = {
										...appliedFilter,
										value: newValue,
									};
									const newFilters = filters.toSpliced(
										appliedFilterIndex,
										1,
										updateFilter,
									);
									onFiltersChange(newFilters);
									return;
								}

								const newFilter = {
									id: crypto.randomUUID(),
									property: name,
									value: newValue,
								};
								onFiltersChange([...filters, newFilter]);
							}}
						/>
					</div>
				);
			})}
		</div>
	);
}
