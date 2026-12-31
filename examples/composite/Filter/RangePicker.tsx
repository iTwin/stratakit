/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { visuallyHidden } from "@mui/utils";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

import type {
	DateProperty,
	NumberProperty,
	OrderedProperty,
	PropertyValuePickerProps,
	RangeValue,
} from "./core.ts";

interface RangeMinimumMaximum<T> {
	minimum?: T;
	maximum?: T;
}

export interface RangeValuePickerProps<T>
	extends PropertyValuePickerProps<T>,
		RangeMinimumMaximum<T> {
	label: string;
}

interface RangeProps<T, P extends OrderedProperty<T>>
	extends PropertyValuePickerProps<RangeValue<T>>,
		RangeMinimumMaximum<T> {
	property: P;
}

type CustomRangeProperty<T> = OrderedProperty<T> & {
	type: "custom";
	operator: "range";
	pickerComponent: React.ComponentType<PropertyValuePickerProps<RangeValue<T>>>;
};

type NumberRangePickerProps = RangeProps<number, NumberProperty>;
type DateRangePickerProps = RangeProps<Date, DateProperty>;

export type RangePickerProps<T> =
	| (T extends number ? NumberRangePickerProps : never)
	| (T extends Date ? DateRangePickerProps : never)
	| RangeProps<T, CustomRangeProperty<T>>;

export function RangePicker<T>(props: RangePickerProps<T>) {
	if (isNumberRangeProps(props)) {
		const Picker = props.property.pickerComponent;
		if (Picker) {
			return <Picker {...props} />;
		}

		return <RangeInputs {...props} valuePicker={NumberPicker} />;
	}

	if (isDateRangeProps(props)) {
		const Picker = props.property.pickerComponent;
		if (Picker) {
			return <Picker {...props} />;
		}

		return <RangeInputs {...props} valuePicker={DatePicker} />;
	}

	const Picker = props.property.pickerComponent;
	return <Picker {...props} />;
}

export function isRangePickerProps<T>(props: {
	property: unknown;
	value: unknown;
	onValueChange: unknown;
}): props is RangePickerProps<T> {
	const property = props.property;
	if (
		typeof property === "object" &&
		property !== null &&
		"type" in property &&
		(property.type === "number" || property.type === "date") &&
		typeof props.onValueChange === "function"
	) {
		if (props.value === undefined) return true;
		if (!Array.isArray(props.value) || props.value.length !== 2) return false;
		return props.value.every((value) =>
			property.type === "number"
				? value === undefined || typeof value === "number"
				: value === undefined || value instanceof Date,
		);
	}
	return false;
}

function isNumberRangeProps<T>(
	props: RangePickerProps<T>,
): props is RangePickerProps<T> & NumberRangePickerProps {
	return props.property.type === "number";
}

function isDateRangeProps<T>(
	props: RangePickerProps<T>,
): props is RangePickerProps<T> & DateRangePickerProps {
	return props.property.type === "date";
}

function RangeInputs<T>({
	property,
	value,
	onValueChange,
	valuePicker: ValuePicker,
}: RangeProps<T, OrderedProperty<T>> & {
	valuePicker: React.ComponentType<RangeValuePickerProps<T>>;
}) {
	const startValue = value ? value[0] : undefined;
	const endValue = value ? value[1] : undefined;
	return (
		<Stack spacing={4} direction="row">
			<ValuePicker
				label="START"
				minimum={property.minimum}
				maximum={property.maximum}
				value={startValue}
				onValueChange={(newValue) =>
					onValueChange(rangeValue(newValue, endValue))
				}
			/>
			<ValuePicker
				label="END"
				minimum={property.minimum}
				maximum={property.maximum}
				value={endValue}
				onValueChange={(newValue) =>
					onValueChange(rangeValue(startValue, newValue))
				}
			/>
		</Stack>
	);
}

function rangeValue<T>(start: T | undefined, end: T | undefined) {
	if (typeof start === "undefined" && typeof end === "undefined") {
		return undefined;
	}
	return [start, end] as [T | undefined, T | undefined];
}

function NumberPicker(props: RangeValuePickerProps<number>) {
	const { value, onValueChange, ...rest } = props;
	return (
		<TextField
			type="number"
			value={typeof value === "undefined" ? "" : String(value)}
			onChange={(event) => {
				const newStringValue = event?.currentTarget.value;
				const newNumberValue = newStringValue
					? Number(newStringValue)
					: undefined;
				onValueChange(newNumberValue);
			}}
			{...rest}
		/>
	);
}

function DatePicker(props: RangeValuePickerProps<Date>) {
	const { value, onValueChange, ...rest } = props;
	return (
		<TextField
			type="date"
			value={typeof value === "undefined" ? "" : value.toString()}
			onChange={(event) => {
				const newStringValue = event?.currentTarget.value;
				const newDateValue = newStringValue
					? new Date(newStringValue)
					: undefined;
				onValueChange(newDateValue);
			}}
			{...rest}
		/>
	);
}

interface SliderRangePickerProps
	extends PropertyValuePickerProps<RangeValue<number>>,
		Required<RangeMinimumMaximum<number>> {
	label: React.ReactNode;
}

export function SliderRangePicker(props: SliderRangePickerProps) {
	const id = React.useId();
	const Value = DefaultValueLabel;
	const { minimum, maximum, label, value = [] } = props;
	const [start = minimum, end = maximum] = value;

	return (
		<FormControl fullWidth>
			<FormLabel htmlFor={id} style={visuallyHidden}>
				{label}
			</FormLabel>
			<Stack spacing={2} direction="row" sx={{ alignItems: "center", mb: 2 }}>
				<Value aria-hidden="true" value={minimum} />
				<Slider
					slotProps={{ input: { id } }}
					value={[start, end]}
					min={minimum}
					max={maximum}
					onChange={(_event, newValue) => {
						const [newStart, newEnd] = newValue as [number, number];
						if (newStart === minimum && newEnd === maximum) {
							props.onValueChange(undefined);
							return;
						}
						const trimEnds = [
							newStart === minimum ? undefined : newStart,
							newEnd === maximum ? undefined : newEnd,
						] as RangeValue<number>;
						props.onValueChange(trimEnds);
					}}
				/>
				<Value aria-hidden="true" value={maximum} />
			</Stack>
		</FormControl>
	);
}
