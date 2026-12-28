/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { visuallyHidden } from "@mui/utils";
import { Icon } from "@stratakit/foundations";
import { svgDismiss } from "@stratakit/icons/dismiss";

import type { PropertyValuePickerProps, TextProperty } from "./core.ts";

export function TextPicker(
	props: PropertyValuePickerProps<string> & { property: TextProperty },
) {
	const { value, onValueChange, property } = props;
	return (
		<TextField
			label={property.label}
			value={value}
			onChange={(event) => onValueChange(event.currentTarget.value)}
			slotProps={{
				inputLabel: {
					style: visuallyHidden,
				},
				input: {
					endAdornment: !!value && (
						<InputAdornment position="end">
							<IconButton
								label="Clear search" /* TODO localize */
								size="small"
								onClick={() => {
									onValueChange(undefined);
								}}
							>
								<Icon href={svgDismiss} />
							</IconButton>
						</InputAdornment>
					),
				},
			}}
		/>
	);
}

export function isTextPickerProps(props: {
	property: unknown;
}): props is PropertyValuePickerProps<string> & {
	property: TextProperty;
} {
	const property = props.property as TextProperty;
	return property.type === "text";
}
