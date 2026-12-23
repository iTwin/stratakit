/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Typography from "@mui/material/Typography";
import { operatorForProperty } from "./core.ts";
import { LongListSinglePicker } from "./LongListPicker.tsx";
import {
	ShortListMultiplePicker,
	ShortListSinglePicker,
} from "./ShortListPicker.tsx";

import type {
	CustomProperty,
	FilterArrayForProperties,
	LongListProperty,
	Properties,
	PropertyFilterValue,
	PropertyName,
	PropertyValuePickerProps,
	ShortListProperty,
} from "./core.ts";

// type OperatorField<O extends Operator> = O extends "equals" ? { operator?: O } : { operator: O };

// type PickerFilter<K extends PropertyKey, D, O extends PropertyOperator<D>> = Extract<
// 	Filter<{ [Name in K]: PropertyFilterType<D> }, K>,
// 	OperatorField<O>
// >;

// type PickerPropsFor<PropertyName extends PropertyKey, D> = D extends unknown
// 	? {
// 			[O in PropertyOperator<D>]: {
// 				name: PropertyName;
// 				operator: O;
// 				property: D & OperatorField<O>;
// 				filter?: PickerFilter<PropertyName, D, O>;
// 				onFilterChange: (filter: PickerFilter<PropertyName, D, O> | undefined) => void;
// 			};
// 		}[PropertyOperator<D>]
// 	: never;

function isShortListSingleProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T> & {
	property: ShortListProperty<T> & { operator?: "equals" };
} {
	const property = props.property as ShortListProperty<T>;
	const operator = operatorForProperty(property);
	return property.type === "short-list" && operator === "equals";
}

function isShortListMultipleProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T[]> & {
	property: ShortListProperty<T> & { operator: "one-of" };
} {
	const property = props.property as ShortListProperty<T>;
	const operator = operatorForProperty(property);
	return property.type === "short-list" && operator === "one-of";
}

function isLongListSingleProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T> & {
	property: LongListProperty<T> & { operator?: "equals" };
} {
	const property = props.property as LongListProperty<T>;
	const operator = operatorForProperty(property);
	return property.type === "long-list" && operator === "equals";
}

function isCustomPickerProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T> & {
	property: CustomProperty<T> & { operator?: "equals" };
} {
	const property = props.property as CustomProperty<T>;
	const operator = operatorForProperty(property);
	return property.type === "custom" && operator === "equals";
}

type ValuePickerProps<
	P extends Properties<P>,
	Name extends PropertyName<P>,
> = PropertyValuePickerProps<PropertyFilterValue<P[Name]>> & {
	property: P[Name];
};

function ValuePicker<P extends Properties<P>, Name extends PropertyName<P>>(
	props: ValuePickerProps<P, Name>,
) {
	if (isCustomPickerProps(props)) {
		const Picker = props.property.pickerComponent;
		return <Picker {...props} />;
	}

	if (isShortListMultipleProps(props)) {
		return <ShortListMultiplePicker {...props} />;
	}

	if (isShortListSingleProps(props)) {
		return <ShortListSinglePicker {...props} />;
	}

	if (isLongListSingleProps(props)) {
		return <LongListSinglePicker {...props} />;
	}

	throw new Error("Unknown filter value picker");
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
				const operator = operatorForProperty(property);
				const appliedFilterIndex = filters.findIndex(
					(filter) => filter.property === name && filter.operator === operator,
				);
				const untypedFilter =
					appliedFilterIndex === -1 ? undefined : filters[appliedFilterIndex];
				const appliedFilter = untypedFilter as
					| undefined
					| (FilterArrayForProperties<P>[number] & {
							value: PropertyFilterValue<typeof property>;
					  });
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
									operator: operatorForProperty(property),
									value: newValue,
								} as FilterArrayForProperties<P>[number];
								onFiltersChange([...filters, newFilter]);
							}}
						/>
					</div>
				);
			})}
		</div>
	);
}
