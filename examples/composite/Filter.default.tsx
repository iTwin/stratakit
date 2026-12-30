/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { Icon } from "@stratakit/foundations";
import { svgFlag } from "@stratakit/icons/flag";
import { issues, searchPeople, staticPeople } from "./Filter/Data.ts";
import { FilterBar } from "./Filter/FilterBar.tsx";
import { FilterButtonAndPanel } from "./Filter/FilterButtonAndPanel.tsx";
import { FilterLabel } from "./Filter/FilterLabel.tsx";
import { buildMatcherForProperties } from "./Filter/matcher.ts";
import {
	AvatarAndName,
	AvatarsAndNames,
	IssueTable,
	labelForStatus,
} from "./Filter/UIHelpers.tsx";

import type {
	CustomProperty,
	DateProperty,
	FilterArrayForProperties,
	LongListProperty,
	NumberProperty,
	PropertyValuePickerProps,
	ShortListProperty,
	TextProperty,
} from "./Filter/core.ts";
import type { Issue, Person, Status } from "./Filter/Data.ts";

import styles from "./Filter.default.module.css";

const properties = {
	status: {
		label: "Status",
		type: "short-list" as const,
		operator: "any-of" as const,
		values: ["new", "in-progress", "complete", "rejected"] as Status[],
		valueLabelComponent: ({ value }: { value: Status }) =>
			labelForStatus(value),
	} satisfies ShortListProperty<Status>,
	title: {
		label: "Title",
		type: "text" as const,
	} satisfies TextProperty,
	assignedTo: {
		label: "Assigned to",
		type: "long-list" as const,
		keyFunction: (value: Person) => value.email,
		toString: (value: Person) => value.name,
		values: searchPeople,
		valueLabelComponent: ({ value }: { value: Person }) => (
			<AvatarAndName person={value} />
		),
		multipleValueLabelComponent: ({ values }: { values: Person[] }) => (
			<AvatarsAndNames people={values} />
		),
	} satisfies LongListProperty<Person>,
	openDate: { type: "date" as const, label: "Opened" } satisfies DateProperty,
	usersAffected: {
		type: "number" as const,
		label: "Users affected",
	} satisfies NumberProperty,
	highPriority: {
		type: "custom" as const,
		label: "High priority",
		pickerComponent: ({
			label,
			value,
			onValueChange,
		}: PropertyValuePickerProps<boolean>) => (
			<FormControlLabel
				control={
					<Switch
						checked={!!value}
						onChange={(event) => {
							onValueChange(event.target.checked ? true : undefined);
						}}
					/>
				}
				label={label}
			/>
		),
		filterLabelComponent: () => (
			<span className={styles.highPriorityLabel}>
				<Icon href={svgFlag} /> High Priority
			</span>
		),
	} satisfies CustomProperty<boolean>,
};

const startingFilters: FilterArrayForProperties<typeof properties> = [
	{ id: "1", property: "status", operator: "any-of", value: ["new" as Status] },
	{
		id: "2",
		property: "assignedTo",
		operator: "equals",
		value: staticPeople[1],
	},
];

export default function FilterExample() {
	const [filters, setFilters] = React.useState(startingFilters);

	const data = React.useMemo(() => {
		const matcher = buildMatcherForProperties<typeof properties, Issue>(
			filters,
			properties,
		);
		return issues.filter(matcher);
	}, [filters]);

	return (
		<div>
			<div className={styles.toolbar}>
				<FilterButtonAndPanel
					properties={properties}
					filters={filters}
					onFiltersChange={setFilters}
				/>
			</div>

			<FilterBar
				filters={filters}
				onFiltersChange={setFilters}
				filterLabelComponent={(props) => (
					<FilterLabel properties={properties} {...props} />
				)}
			/>

			<IssueTable data={data} />

			<div className={styles.controls}>
				<Button onClick={() => setFilters(startingFilters)}> reset</Button>
			</div>
		</div>
	);
}
