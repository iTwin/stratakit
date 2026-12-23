/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import { FilterPanel } from "examples/composite/Filter/FilterPanel.tsx";

import type { FilterArrayForProperties } from "examples/composite/Filter/core.ts";

type Person = { id: string; name: string };

export default function LongListPickerFixture() {
	const [requests, setRequests] = React.useState<string[]>([]);
	const values = React.useCallback(
		async (search: string): Promise<Person[]> => {
			setRequests((previous) => [...previous, search]);
			await new Promise((resolve) =>
				setTimeout(resolve, search === "slow" ? 1200 : 150),
			);
			if (search === "error") throw new Error("Request failed");
			if (search === "slow") return [{ id: "slow", name: "Old result" }];
			return [{ id: "jane", name: "Jane Doe" }];
		},
		[],
	);
	const properties = React.useMemo(
		() => ({
			person: {
				type: "long-list" as const,
				label: "Person",
				values,
				toString: (person: Person) => person.name,
				valueLabelComponent: ({ value }: { value: Person }) => (
					<strong>Person: {value.name}</strong>
				),
			},
			number: {
				type: "long-list" as const,
				label: "Number",
				values: async () => [0, 1],
			},
		}),
		[values],
	);
	const [filters, setFilters] = React.useState<
		FilterArrayForProperties<typeof properties>
	>([]);

	return (
		<>
			<FilterPanel
				properties={properties}
				filters={filters}
				onFiltersChange={setFilters}
			/>
			<output data-testid="requests">{JSON.stringify(requests)}</output>
			<output data-testid="filters">{JSON.stringify(filters)}</output>
		</>
	);
}
