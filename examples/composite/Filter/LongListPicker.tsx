/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import TextField from "@mui/material/TextField";
import { visuallyHidden } from "@mui/utils";
import {
	defaultKeyFunction,
	isLongListProperty,
	operatorForProperty,
} from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

import type {
	LongListProperty,
	Property,
	PropertyValuePickerProps,
} from "./core.ts";

type LongListSingleProps<T> = PropertyValuePickerProps<T> & {
	property: LongListProperty<T> & { operator?: "equals" };
};

export function LongListSinglePicker<T>(props: LongListSingleProps<T>) {
	const { value, onValueChange, property } = props;
	const { values, valueLabelComponent: ValueLabel = DefaultValueLabel } =
		property;
	const keyFor = property.keyFunction ?? defaultKeyFunction;
	const labelFor = property.toString ?? String;
	const [open, setOpen] = React.useState(false);
	const [search, setSearch] = React.useState({ text: "", delay: 0 });
	const [options, setOptions] = React.useState<T[]>([]);
	const [loading, setLoading] = React.useState(false);
	const [error, setError] = React.useState(false);

	React.useEffect(() => {
		if (!open) return;

		let active = true;
		setLoading(true);
		setError(false);
		setOptions([]);

		const timer = setTimeout(() => {
			Promise.resolve()
				.then(() => values(search.text))
				.then(
					(result) => {
						if (!active) return;
						setOptions(result);
						setLoading(false);
					},
					() => {
						if (!active) return;
						setError(true);
						setLoading(false);
					},
				);
		}, search.delay);

		return () => {
			active = false;
			clearTimeout(timer);
		};
	}, [open, search, values]);

	return (
		<Autocomplete<T>
			open={open}
			onOpen={() => setOpen(true)}
			onClose={() => {
				setOpen(false);
				setSearch({ text: "", delay: 0 });
			}}
			value={value ?? null}
			onChange={(_event, newValue) => onValueChange(newValue ?? undefined)}
			onInputChange={(_event, text, reason) => {
				if (reason === "input" || reason === "clear") {
					setSearch({ text, delay: 300 });
				}
			}}
			options={options}
			filterOptions={(results) => results}
			getOptionKey={keyFor}
			getOptionLabel={labelFor}
			isOptionEqualToValue={(option, selected) =>
				keyFor(option) === keyFor(selected)
			}
			loading={loading}
			noOptionsText={error ? "Unable to load suggestions" : "No options"}
			renderOption={(optionProps, option) => {
				const { key, ...otherProps } = optionProps;
				return (
					<li key={key} {...otherProps}>
						<ValueLabel value={option} />
					</li>
				);
			}}
			renderValue={(value, getItemProps) => (
				<ValueLabel value={value} {...getItemProps()} />
			)}
			renderInput={(params) => (
				<TextField
					{...params}
					label={property.label}
					error={error}
					slotProps={{
						...params.slotProps,
						inputLabel: {
							style: visuallyHidden,
						},
						input: {
							...params.slotProps.input,
							endAdornment: (
								<>
									{loading && <CircularProgress size={20} />}
									{params.slotProps.input.endAdornment}
								</>
							),
						},
					}}
				/>
			)}
		/>
	);
}

export function isLongListSingleProps<T>(props: {
	property: unknown;
}): props is PropertyValuePickerProps<T> & {
	property: LongListProperty<T> & { operator?: "equals" };
} {
	const property = props.property as Property<T>;
	return (
		isLongListProperty(property) && operatorForProperty(property) === "equals"
	);
}
