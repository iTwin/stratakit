/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import { Filters } from "./Filter/Filter.tsx";

import type { FilterArrayForProperties } from "./Filter/core.ts";

type Status = "new" | "in-progress" | "complete" | "rejected";
type Person = {
	name: string;
	email: string;
};

const properties = {
	status: {
		label: "Status",
		type: "short-list" as const,
		values: ["new", "in-progress", "complete", "rejected"] as Status[],
		valueLabelComponent: ({ value }: { value: Status }) => {
			switch (value) {
				case "new":
					return "New";
				case "in-progress":
					return "In progress";
				case "complete":
					return "Complete";
				case "rejected":
					return "Rejected";
			}
		},
	},
	author: {
		label: "Author",
		type: "long-list" as const,
		getKeyFunction: (value: Person) => value.email,
		values: async () => [{ name: "Jane Doe" }],
		valueLabelComponent: ({ value }: { value: Person }) => (
			<Stack direction="row" spacing={1} style={{ alignItems: "center" }}>
				<Avatar sx={{ width: 24, height: 24 }} />
				<span>{value.name}</span>
			</Stack>
		),
	},
};

const startingFilters: FilterArrayForProperties<typeof properties> = [
	{ id: "1", property: "status", value: ["new"] },
	{ id: "2", property: "author", value: [{ name: "Jane.Doe" }] },
];

export default function FilterExample() {
	const [filters, setFilters] = React.useState(startingFilters);

	return (
		<div>
			<Filters
				filters={filters}
				properties={properties}
				onFiltersChange={setFilters}
			/>
			<Divider margin />
			<Button onClick={() => setFilters(startingFilters)}> reset</Button>
		</div>
	);
}
