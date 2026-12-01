import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { useCreateAtom } from "@tanstack/react-store";
import {
	createColumnHelper,
	FlexRender,
	rowSelectionFeature,
	tableFeatures,
	useTable,
} from "@tanstack/react-table";
import { makeData } from "./makeData";

import type { RowSelectionState } from "@tanstack/react-table";
import type * as React from "react";
import type { Person } from "./makeData";

const features = tableFeatures({
	rowSelectionFeature,
});

const columnHelper = createColumnHelper<typeof features, Person>();

const data = makeData(12);

const columns = columnHelper.columns([
	columnHelper.display({
		id: "select",
		cell: ({ row }) => (
			<Checkbox
				checked={row.getIsSelected()}
				disabled={!row.getCanSelect()}
				onChange={row.getToggleSelectedHandler()}
				slotProps={{
					input: {
						"aria-label": `Select  ${row.getValue("name")}`,
					},
				}}
			/>
		),
	}),
	columnHelper.accessor((row) => `${row.firstName} ${row.lastName}`, {
		id: "name",
		header: "Name",
		cell: ({ row }) => (
			<Link href="#" data-row-selection-ignore>
				{row.getValue("name")}
			</Link>
		),
	}),
	columnHelper.accessor("age", {
		header: "Age",
	}),
	columnHelper.accessor("visits", {
		header: "Visits",
	}),
	columnHelper.accessor("status", {
		header: "Status",
	}),
	columnHelper.accessor("progress", {
		header: "Profile",
	}),
]);

export default function App() {
	const rowSelectionAtom = useCreateAtom<RowSelectionState>({});

	const table = useTable({
		features,
		atoms: {
			rowSelection: rowSelectionAtom,
		},
		columns,
		data,
		getRowId: (row) => String(row.id),
		enableRowSelection: true,
		enableRowRangeSelection: false,
	});

	const selectedRows = Object.keys(table.state.rowSelection).length;
	const totalRows = table.getRowModel().rows.length;
	const selectedRowText = `${selectedRows.toLocaleString()} of ${totalRows.toLocaleString()} rows selected`;

	return (
		<TableContainer>
			<Table aria-label="People">
				<TableHead>
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id}>
							{headerGroup.headers.map((header) => {
								return (
									<TableCell
										key={header.id}
										colSpan={header.colSpan}
										padding={header.id === "select" ? "checkbox" : "normal"}
									>
										<FlexRender header={header} />
									</TableCell>
								);
							})}
						</TableRow>
					))}
				</TableHead>
				<TableBody>
					{table.getRowModel().rows.map((row) => {
						return (
							<TableRow
								key={row.id}
								selected={row.getIsSelected()}
								// Row clicks alone aren't keyboard-accessible, but the checkbox
								// already covers keyboard users; the click handler just makes the
								// whole row a convenient pointer target.
								onClick={rowSelectionClickHandler}
							>
								{row.getAllCells().map((cell) => {
									return (
										<TableCell
											key={cell.id}
											padding={
												cell.column.id === "select" ? "checkbox" : "normal"
											}
										>
											<FlexRender cell={cell} />
										</TableCell>
									);
								})}
							</TableRow>
						);
					})}
				</TableBody>
				<TableFooter>
					<TableRow>
						<TableCell colSpan={table.getAllColumns().length}>
							<span aria-live="polite">{selectedRowText}</span>
						</TableCell>
					</TableRow>
				</TableFooter>
			</Table>
		</TableContainer>
	);
}

function rowSelectionClickHandler(
	event: React.MouseEvent<HTMLTableRowElement>,
) {
	// Ignore clicks on interactive elements.  Customize selector to meet your needs
	if ((event.target as HTMLElement).closest("a, button, [role=button]")) {
		return;
	}

	// Ignore click if text selection is being made.
	const selection = window.getSelection();
	if (selection && !selection.isCollapsed) {
		return;
	}

	const checkbox = event.currentTarget.querySelector<HTMLInputElement>(
		"input[type=checkbox]",
	);
	if (checkbox === event.target) {
		return;
	}

	checkbox?.click();
}
