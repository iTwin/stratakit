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
import {
	type DateProperty,
	isProperty,
	type NumberProperty,
	operatorForProperty,
	type Property,
	type PropertyValuePickerProps,
	type RangeValue,
} from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

interface RangeMinimumMaximum<T> {
	minimum?: T;
	maximum?: T;
}

type PropertyWithRangeMinMax<T> = Property<T> & RangeMinimumMaximum<T>;

export interface EndpointValuePickerProps<T>
	extends PropertyValuePickerProps<T>,
		RangeMinimumMaximum<T> {
	label: string;
}

interface RangeProps<T>
	extends PropertyValuePickerProps<RangeValue<T>>,
		RangeMinimumMaximum<T> {}

interface RangePropsWithProperty<T, P extends PropertyWithRangeMinMax<T>>
	extends RangeProps<T> {
	property: P;
}

type CustomRangeProperty<T> = PropertyWithRangeMinMax<T> & {
	type: "custom";
	operator: "range";
	pickerComponent: React.ComponentType<PropertyValuePickerProps<RangeValue<T>>>;
};

type NumberRangePickerProps = RangePropsWithProperty<number, NumberProperty>;
type DateRangePickerProps = RangePropsWithProperty<Date, DateProperty>;

type RangePickerProps<T> =
	| NumberRangePickerProps
	| DateRangePickerProps
	| RangePropsWithProperty<T, CustomRangeProperty<T>>;

export function RangePicker<T>(props: RangePickerProps<T>) {
	if (isNumberRangeProps(props)) {
		if (props.property.pickerComponent) {
			const Picker = props.property.pickerComponent as React.ComponentType<
				RangeProps<number>
			>;
			return <Picker {...props} />;
		}

		return <RangeInputs {...props} valuePicker={NumberPicker} />;
	}

	if (isDateRangeProps(props)) {
		const Picker = props.property.pickerComponent as React.ComponentType<
			RangeProps<Date>
		>;
		if (Picker) {
			return <Picker {...props} />;
		}

		return <RangeInputs {...props} valuePicker={DatePicker} />;
	}

	const Picker = props.property.pickerComponent as React.ComponentType<
		RangeProps<T>
	>;
	return <Picker {...props} />;
}

export function isRangePickerProps<T>(props: {
	property: unknown;
	value: unknown;
	onValueChange: unknown;
}): props is RangePickerProps<T> {
	const { property, onValueChange } = props;
	return (
		isProperty(property) &&
		operatorForProperty(property) === "range" &&
		typeof onValueChange === "function"
	);
}

function isNumberRangeProps<T>(
	props: RangePickerProps<T>,
): props is NumberRangePickerProps {
	return props.property.type === "number";
}

function isDateRangeProps<T>(
	props: RangePickerProps<T>,
): props is DateRangePickerProps {
	return props.property.type === "date";
}

function RangeInputs<T>({
	property,
	value,
	onValueChange,
	valuePicker: ValuePicker,
}: RangePropsWithProperty<T, PropertyWithRangeMinMax<T>> & {
	valuePicker: React.ComponentType<EndpointValuePickerProps<T>>;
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

function NumberPicker(props: EndpointValuePickerProps<number>) {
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

function DatePicker(props: EndpointValuePickerProps<Date>) {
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
