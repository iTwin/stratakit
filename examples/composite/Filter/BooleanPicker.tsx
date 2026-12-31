/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import { isBooleanProperty } from "./core.ts";
import { ShortListSinglePicker } from "./ShortListPicker.tsx";

import type { BooleanProperty, PropertyValuePickerProps } from "./core.ts";

interface BooleanPickerProps extends PropertyValuePickerProps<boolean> {
	property: BooleanProperty;
}

export function isBooleanPickerProps(props: {
	property: unknown;
}): props is BooleanPickerProps {
	return isBooleanProperty(props.property);
}

export function BooleanPicker(props: BooleanPickerProps) {
	const { property, ...rest } = props;
	return (
		<ShortListSinglePicker
			{...rest}
			property={{
				label: property.label,
				values: [true, false],
				valueLabelComponent: property.valueLabelComponent,
			}}
		/>
	);
}
