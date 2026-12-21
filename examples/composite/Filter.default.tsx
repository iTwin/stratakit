/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import AvatarGroup from "@mui/material/Avatar";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { Filters } from "./Filter/Filter.tsx";

import type { FilterArrayForProperties } from "./Filter/core.ts";

type Status = "new" | "in-progress" | "complete" | "rejected";
type Person = {
	name: string;
	email: string;
};

function labelForStatus(status: Status) {
	switch (status) {
		case "new":
			return "New";
		case "in-progress":
			return "In progress";
		case "complete":
			return "Complete";
		case "rejected":
			return "Rejected";
	}
}

const properties = {
	status: {
		label: "Status",
		type: "short-list" as const,
		multiple: true as const,
		values: ["new", "in-progress", "complete", "rejected"] as Status[],
		valueLabelComponent: ({ value }: { value: Status }) =>
			labelForStatus(value),
	},
	author: {
		label: "Author",
		type: "long-list" as const,
		multiple: true as const,
		getKeyFunction: (value: Person) => value.email,
		values: async () => [{ name: "Jane Doe", email: "jane.doe@test.invalid" }],
		valueLabelComponent: ({ value }: { value: Person }) => (
			<>
				<Avatar sx={{ width: 24, height: 24 }} />
				{value.name}
			</>
		),
		multipleValueLabelComponent: ({ values }: { values: Person[] }) => (
			<>
				<AvatarGroup max={3}>
					{values.map((person) => (
						<Avatar key={person.email} sx={{ width: 24, height: 24 }} />
					))}
				</AvatarGroup>
				{values
					.slice(0, 2)
					.map((person) => person.name)
					.join(", ")}
				{values.length > 2 && `, and ${values.length - 2} more`}
			</>
		),
	},
};

const startingFilters: FilterArrayForProperties<typeof properties> = [
	{ id: "1", property: "status", value: ["new" as Status] },
	{
		id: "2",
		property: "author",
		value: [
			{ name: "Jane.Doe", email: "Jane.Done@test.invalid" },
			{ name: "Mario", email: "mario@test.invalid" },
			{ name: "Luigi", email: "luigi@test.invalid" },
		],
	},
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
