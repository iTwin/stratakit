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
	{ name: "Mario", email: "mario@test.invalid" },
	{ name: "Luigi", email: "mario@test.invalid" },
	{ name: "Jane Doe", email: "jane.doe@test.invalid" },
].map((p) => ({
	...p,
	thumbnailUrl: `https://i.pravatar.cc/24?u=${p.name}`,
}));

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
