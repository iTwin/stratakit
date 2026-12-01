import Checkbox from "@mui/material/Checkbox";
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
		cell: ({ row }) => {
			const name = row.getValue("name") as string;
			const inputProps = {
				"aria-label": `Select  ${name}`,
				"data-row-selection-checkbox": "",
			};
			return (
				<Checkbox
					checked={row.getIsSelected()}
					disabled={!row.getCanSelect()}
					onChange={row.getToggleSelectedHandler()}
					slotProps={{ input: inputProps }}
				/>
			);
		},
	}),
	columnHelper.accessor((row) => `${row.firstName} ${row.lastName}`, {
		id: "name",
		header: "Name",
		cell: ({ row }) => (
			<a href="#" data-ignore-for-row-selection>
				{row.getValue("name")}
			</a>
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

/**
 * Treat clicking on a non-interactive area of the row the same as clicking on the selection checkbox.
 *
 * Areas of the row that are interactive (such as links, buttons, etc.) should be identified with
 * the data-row-selection-ignore attribute.
 */
function rowSelectionClickHandler(
	event: React.MouseEvent<HTMLTableRowElement>,
) {
	if ((event.target as HTMLElement).closest("[data-row-selection-ignore]")) {
		return;
	}
	if (isSelectionInSingleRow()) {
		return;
	}
	const checkbox = event.currentTarget.querySelector(
		"input[data-row-selection-checkbox]",
	);
	if (checkbox === event.target) {
		return;
	}
	const checkboxClickEvent = new MouseEvent("click", event.nativeEvent);
	checkbox?.dispatchEvent(checkboxClickEvent);
}

/**
 * @returns false if selection spans multiple rows, or there is no selection in the table.
 */
function isSelectionInSingleRow() {
	const selection = window.getSelection();
	if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
		return false;
	}
	if (selection.rangeCount > 1) {
		return true;
	}
	const range = selection.getRangeAt(0);
	const node = range.commonAncestorContainer;
	const el = node instanceof Element ? node : node.parentElement;
	return Boolean(el?.closest("tr"));
}
