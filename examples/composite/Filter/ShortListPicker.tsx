/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import { defaultKeyFunction } from "./core.ts";
import { DefaultValueLabel } from "./DefaultValueLabel.tsx";

import type { ShortListProperty } from "./core.ts";

export function ShortListPicker<T>(props: {
	definition: ShortListProperty<T>;
	value: T[];
	onValueChange: (value: T[]) => void;
}) {
	const { value: currentValues, onValueChange, definition } = props;
	const allValues = definition.values;
	const ValueLable = definition.valueLabelComponent ?? DefaultValueLabel;
	const keyFor = definition.getKeyFunction ?? defaultKeyFunction;
	const activeKeys = new Set(currentValues?.map(keyFor));
	return (
		<Stack>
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
										onValueChange(currentValues.filter((v) => v !== value));
									}
								}}
								checked={activeKeys.has(key)}
							/>
						}
						label={<ValueLable value={value} />}
					/>
				);
			})}
		</Stack>
	);
}
