/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import { FilterBar } from "./Filter/FilterBar.tsx";

export default function FilterBarExample() {
	const [filters, setFilters] = React.useState([
		{ id: "1", property: "status", value: "error" },
		{ id: "2", property: "author", value: "Jane.Doe" },
	]);
	return (
		<FilterBar
			filters={filters}
			onFiltersChanged={({ value }) => {
				setFilters(value);
			}}
		/>
	);
}
