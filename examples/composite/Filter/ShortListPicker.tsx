/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import { visuallyHidden } from "@mui/utils";
import { defaultKeyFunction, operatorForProperty } from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

import type { PropertyValuePickerProps, ShortListProperty } from "./core.ts";

type ShortListMultipleProps<T> = PropertyValuePickerProps<T[]> & {
	property: ShortListProperty<T>;
};
type ShortListSingleProps<T> = PropertyValuePickerProps<T> & {
	property: ShortListProperty<T>;
};

export function ShortListSinglePicker<T>(props: ShortListSingleProps<T>) {
	const { value, onValueChange, property } = props;
	const allValues = property.values;
	const ValueLable = property.valueLabelComponent ?? DefaultValueLabel;
	const keyFor = property.getKeyFunction ?? defaultKeyFunction;
	return (
		<RadioGroup
			value={typeof value !== "undefined" ? keyFor(value) : undefined}
			onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
				const newKey = event.target.value;
				const match = allValues.find((v) => keyFor(v) === newKey);
				onValueChange(match);
			}}
		>
			{allValues.map((value) => {
				const key = keyFor(value);
				return (
					<FormControlLabel
						key={key}
						control={<Radio />}
						label={<ValueLable value={value} />}
					/>
				);
			})}
		</RadioGroup>
	);
}

export function ShortListMultiplePicker<T>(props: ShortListMultipleProps<T>) {
	const { value: currentValues, onValueChange, property } = props;
	const allValues = property.values;
	const ValueLable = property.valueLabelComponent ?? DefaultValueLabel;
	const keyFor = property.getKeyFunction ?? defaultKeyFunction;
	const activeKeys = new Set(currentValues?.map(keyFor));
	return (
		<FormControl render={<fieldset />}>
			<legend style={visuallyHidden}>{property.label}</legend>
			{allValues.map((value) => {
				const key = keyFor(value);
				return (
					<FormControlLabel
						key={key}
						control={
							<Checkbox
								value={key}
								onChange={(event) => {
									if (event.currentTarget.checked) {
										onValueChange(
											currentValues ? [...currentValues, value] : [value],
										);
									} else {
										onValueChange(
											currentValues
												? currentValues.filter((v) => v !== value)
												: [value],
										);
									}
								}}
								checked={activeKeys.has(key)}
							/>
						}
						label={<ValueLable value={value} />}
					/>
				);
			})}
		</FormControl>
	);
}

export function isShortListSingleProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T> & {
	property: ShortListProperty<T> & { operator?: "equals" };
} {
	const property = props.property as ShortListProperty<T>;
	const operator = operatorForProperty(property);
	return property.type === "short-list" && operator === "equals";
}

export function isShortListMultipleProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T[]> & {
	property: ShortListProperty<T> & { operator: "any-of" };
} {
	const property = props.property as ShortListProperty<T>;
	const operator = operatorForProperty(property);
	return property.type === "short-list" && operator === "any-of";
}
