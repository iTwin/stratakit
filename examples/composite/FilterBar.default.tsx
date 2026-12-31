/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import { FilterBar } from "./Filter/FilterBar.tsx";

import type { Filter } from "./Filter/core.ts";

type FilterMap = {
	status: { equals: string };
	author: { equals: string };
};

export default function FilterBarExample() {
	const [filters, setFilters] = React.useState<Filter<FilterMap>[]>([
		{ id: "1", property: "status", operator: "equals", value: "error" },
		{ id: "2", property: "author", operator: "equals", value: "Jane.Doe" },
	]);

	return (
		<FilterBar<FilterMap> filters={filters} onFiltersChange={setFilters} />
	);
}
