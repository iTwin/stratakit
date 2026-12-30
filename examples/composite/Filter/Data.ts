/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
export type Status = "new" | "in-progress" | "complete" | "rejected";
export type Person = {
	name: string;
	email: string;
	thumbnailUrl: string;
};

export type Issue = {
	id: string;
	title: string;
	status: Status;
	assignedTo: Person;
	openDate: Date;
	usersAffected: number;
	highPriority: boolean;
};

async function getAllUsers() {
	const response = await fetch(
		"https://randomuser.me/api/?results=20&inc=name,email,picture&seed=stratakit",
	);

	if (!response.ok) {
		throw new Error(`Failed to fetch users: ${response.status}`);
	}

	const { results } = await response.json();
	const typedResults = results as {
		name: { first: string; last: string };
		email: string;
		picture: { thumbnail: string };
	}[];

	return typedResults.map(({ name, email, picture }) => ({
		name: `${name.first} ${name.last}`,
		email,
		thumbnailUrl: picture.thumbnail,
	}));
}

let allPeoplePromise: Promise<Person[]> | undefined;

export const staticPeople = [
	{ name: "Mario Mario", email: "mario@test.invalid" },
	{ name: "Luigi Mario", email: "luigi@test.invalid" },
	{ name: "Simon Belmont", email: "simon@test.invalid" },
	{ name: "Samus Aran", email: "samus@test.invalid" },
	{ name: "Fox McCloud", email: "fox@test.invalid" },
	{ name: "Ash Ketchum", email: "ash@test.invalid" },
	{ name: "Jane Doe", email: "jane.doe@test.invalid" },
].map((p) => ({
	...p,
	thumbnailUrl: `https://i.pravatar.cc/24?u=${p.name}`,
}));

export const issues: Issue[] = [
	{
		id: "ISS-001",
		title: "Unable to save changes to a project",
		status: "new",
		assignedTo: staticPeople[0],
		openDate: new Date("2025-01-08T00:00:00Z"),
		usersAffected: 42,
		highPriority: true,
	},
	{
		id: "ISS-002",
		title: "Search results are slow to load",
		status: "in-progress",
		assignedTo: staticPeople[1],
		openDate: new Date("2025-01-15T00:00:00Z"),
		usersAffected: 120,
		highPriority: true,
	},
	{
		id: "ISS-003",
		title: "Update the onboarding instructions",
		status: "complete",
		assignedTo: staticPeople[2],
		openDate: new Date("2025-02-03T00:00:00Z"),
		usersAffected: 18,
		highPriority: false,
	},
	{
		id: "ISS-004",
		title: "Notifications appear twice",
		status: "in-progress",
		assignedTo: staticPeople[3],
		openDate: new Date("2025-02-12T00:00:00Z"),
		usersAffected: 65,
		highPriority: false,
	},
	{
		id: "ISS-005",
		title: "Export fails for large reports",
		status: "new",
		assignedTo: staticPeople[4],
		openDate: new Date("2025-03-01T00:00:00Z"),
		usersAffected: 27,
		highPriority: true,
	},
	{
		id: "ISS-006",
		title: "Add keyboard shortcuts to the editor",
		status: "rejected",
		assignedTo: staticPeople[5],
		openDate: new Date("2025-03-14T00:00:00Z"),
		usersAffected: 9,
		highPriority: false,
	},
	{
		id: "ISS-007",
		title: "Profile images do not update",
		status: "complete",
		assignedTo: staticPeople[6],
		openDate: new Date("2025-04-04T00:00:00Z"),
		usersAffected: 34,
		highPriority: false,
	},
	{
		id: "ISS-008",
		title: "Dashboard displays an empty chart",
		status: "new",
		assignedTo: staticPeople[1],
		openDate: new Date("2025-04-18T00:00:00Z"),
		usersAffected: 81,
		highPriority: true,
	},
	{
		id: "ISS-009",
		title: "Improve error message for expired sessions",
		status: "in-progress",
		assignedTo: staticPeople[3],
		openDate: new Date("2025-05-02T00:00:00Z"),
		usersAffected: 53,
		highPriority: false,
	},
	{
		id: "ISS-010",
		title: "Filter selection resets unexpectedly",
		status: "complete",
		assignedTo: staticPeople[5],
		openDate: new Date("2025-05-19T00:00:00Z"),
		usersAffected: 76,
		highPriority: true,
	},
];

export async function searchPeople(search: string) {
	if (!allPeoplePromise) {
		allPeoplePromise = getAllUsers();
	}

	let allPeople: Person[];
	try {
		allPeople = await allPeoplePromise;
	} catch (error) {
		console.error(error);
		allPeoplePromise = undefined;
		throw error;
	}
	allPeople = [...staticPeople, ...allPeople];

	if (!search) {
		return allPeople;
	}

	return allPeople.filter((person) =>
		person.name.split(" ").find((name) => name.startsWith(search)),
	);
}
