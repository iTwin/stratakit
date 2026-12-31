/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

import type * as React from "react";
import type { BaseFilterPropertyOperatorTypeMap, Filter } from "./core.ts";

function DefaultFilterLabel<F extends BaseFilterPropertyOperatorTypeMap>({
	filter,
}: {
	filter: Filter<F>;
}) {
	return `${String(filter.property)}: ${JSON.stringify(filter.value)}`;
}

interface FilterBarProps<F extends BaseFilterPropertyOperatorTypeMap> {
	filters: Filter<F>[];
	onFiltersChange: (value: Filter<F>[]) => void;
	localization?: {
		clear?: string;
	};
	filterLabelComponent?: React.ComponentType<{ filter: Filter<F> }>;
}

export function FilterBar<F extends BaseFilterPropertyOperatorTypeMap>(
	props: FilterBarProps<F>,
) {
	const {
		filters,
		onFiltersChange,
		localization,
		filterLabelComponent: Label = DefaultFilterLabel,
	} = props;

	if (filters.length === 0) {
		return null;
	}

	return (
		<Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }}>
			{filters.map((filter) => (
				<Chip
					key={filter.id}
					label={<Label filter={filter} />}
					onDelete={() => {
						const value = filters.filter((existing) => existing !== filter);
						onFiltersChange(value);
					}}
				/>
			))}
			<Button onClick={() => onFiltersChange([])}>
				{localization?.clear ?? "Clear filters"}
			</Button>
		</Stack>
	);
}
