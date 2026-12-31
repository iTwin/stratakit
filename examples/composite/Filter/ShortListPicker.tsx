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
import {
	defaultKeyFunction,
	isShortListProperty,
	operatorForProperty,
} from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

import type {
	Property,
	PropertyValuePickerProps,
	ShortListProperty,
} from "./core.ts";

type MinimalShortListProperty<T> = Pick<
	ShortListProperty<T>,
	"values" | "valueLabelComponent" | "keyFunction" | "label"
>;

type ShortListMultipleProps<T> = PropertyValuePickerProps<T[]> & {
	property: MinimalShortListProperty<T>;
};
type ShortListSingleProps<T> = PropertyValuePickerProps<T> & {
	property: MinimalShortListProperty<T>;
};

const ANY_VALUE = "";

export function ShortListSinglePicker<T>(props: ShortListSingleProps<T>) {
	const { value, onValueChange, property } = props;
	const allValues = property.values;
	const ValueLable = property.valueLabelComponent ?? DefaultValueLabel;
	const keyFor = property.keyFunction ?? defaultKeyFunction;
	return (
		<RadioGroup
			value={typeof value === "undefined" ? ANY_VALUE : keyFor(value)}
			onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
				const newKey = event.target.value;
				if (newKey === ANY_VALUE) {
					onValueChange(undefined);
					return;
				}
				const match = allValues.find((v) => keyFor(v) === newKey);
				onValueChange(match);
			}}
		>
			<FormControlLabel control={<Radio value={ANY_VALUE} />} label="ANY" />
			{allValues.map((value) => {
				const key = keyFor(value);
				return (
					<FormControlLabel
						key={key}
						control={<Radio value={key} />}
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
	const keyFor = property.keyFunction ?? defaultKeyFunction;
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
	const property = props.property as Property<unknown>;
	if (!isShortListProperty(property)) {
		return false;
	}
	const operator = operatorForProperty(property);
	return operator === "equals";
}

export function isShortListMultipleProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T[]> & {
	property: ShortListProperty<T> & { operator: "any-of" };
} {
	const property = props.property as Property<T>;
	if (!isShortListProperty(property)) {
		return false;
	}
	const operator = operatorForProperty(property);
	return operator === "any-of";
}
