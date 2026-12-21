/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Typography from "@mui/material/Typography";
import { isCustomProperty, isShortListProperty } from "./core.ts";
import { ShortListPicker } from "./ShortListPicker.tsx";

import type {
	FilterArrayForProperties,
	Properties,
	PropertyName,
	PropertyValuePickerProps,
	ValueFromProperty,
} from "./core.ts";

type ValuePickerProps<
	P extends Properties<P>,
	Name extends PropertyName<P>,
> = PropertyValuePickerProps<ValueFromProperty<P[Name]>> & {
	properties: P;
	propertyName: Name;
};

function ValuePicker<P extends Properties<P>, Name extends PropertyName<P>>(
	props: ValuePickerProps<P, Name>,
) {
	const { value, onChange, propertyName, properties } = props;

	if (isCustomProperty(properties)) {
		const Picker = properties.pickerComponent;
		return (
			<Picker
				value={value}
				onChange={onChange}
				valueLabelComponent={properties.valueLabelComponent}
			/>
		);
	}

	if (isShortListProperty(properties)) {
		return (
			<ShortListPicker
				definition={properties}
				value={value?.value}
				onValueChange={(newValue) => {
					// Nothing selected or everything selected means no filter
					if (
						newValue.length === properties.values.length ||
						newValue.length === 0
					) {
						onChange(undefined);
						return;
					}
					onChange({
						id: crypto.randomUUID(),
						property: propertyName,
						value: newValue,
					});
				}}
			/>
		);
	}
}

export function FilterPanel<P extends Properties<P>>(props: {
	definitions: Properties<P>;
	filters: FilterArrayForProperties<P>;
	onFiltersChange: (filters: FilterArrayForProperties<P>) => void;
}) {
	const { definitions, filters, onFiltersChange } = props;
	return (
		<div>
			{Object.entries(definitions).map(([name, definition]) => {
				const appliedFilterIntex = filters.findIndex(
					(filter) => filter.property === name,
				);
				const appliedFilter =
					appliedFilterIntex === -1 ? undefined : filters[appliedFilterIntex];
				return (
					<div key={name}>
						<Typography>{name}</Typography>
						<ValuePicker
							propertyName={name}
							properties={definition}
							value={appliedFilter}
							onChange={(newValue) => {
								if (!newValue) {
									onFiltersChange(filters.toSpliced(appliedFilterIntex, 1));
									return;
								}

								const newFilters = filters.toSpliced(
									appliedFilterIntex,
									1,
									newValue,
								);
								onFiltersChange(newFilters);
							}}
						/>
					</div>
				);
			})}
		</div>
	);
}
