/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Avatar from "@mui/material/Avatar";
import AvatarGroup from "@mui/material/AvatarGroup";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import visuallyHidden from "@mui/utils/visuallyHidden";
import { Icon } from "@stratakit/foundations";
import { svgFlag } from "@stratakit/icons/flag";

import type { Issue, Person, Status } from "./Data.ts";

import style from "./UIHelpers.module.css";

export function labelForStatus(status: Status) {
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

export function AvatarAndName({ person }: { person: Person }) {
	return (
		<div className={style.person}>
			<Avatar sx={{ width: 24, height: 24 }} src={person.thumbnailUrl} />
			<span>{person.name}</span>
		</div>
	);
}

export function AvatarsAndNames({ people }: { people: Person[] }) {
	return (
		<>
			<AvatarGroup max={3}>
				{people.map((person) => (
					<Avatar
						key={person.email}
						sx={{ width: 24, height: 24 }}
						src={person.thumbnailUrl}
					/>
				))}
			</AvatarGroup>
			{people
				.slice(0, 2)
				.map((person) => person.name)
				.join(", ")}
			{people.length > 2 && `, and ${people.length - 2} more`}
		</>
	);
}

export function IssueTable({ data }: { data: Issue[] }) {
	const dateFormatter = Intl.DateTimeFormat(navigator.language, {
		month: "short",
		day: "numeric",
		year: "numeric",
	});

	return (
		<TableContainer>
			<Table>
				<caption style={visuallyHidden}>Issues</caption>
				<TableHead>
					<TableRow>
						<TableCell>Id</TableCell>
						<TableCell>Title</TableCell>
						<TableCell>Status</TableCell>
						<TableCell>Assigned to</TableCell>
						<TableCell>Opened</TableCell>
						<TableCell>Users</TableCell>
						<TableCell>High Priority</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{data.map((row) => (
						<TableRow key={row.id}>
							<TableCell>{row.id}</TableCell>
							<TableCell>{row.title}</TableCell>
							<TableCell>{labelForStatus(row.status)}</TableCell>
							<TableCell>
								<AvatarAndName person={row.assignedTo} />
							</TableCell>
							<TableCell>{dateFormatter.format(row.openDate)}</TableCell>
							<TableCell>{row.usersAffected}</TableCell>
							<TableCell>
								{row.highPriority && <Icon href={svgFlag} />}
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
}
