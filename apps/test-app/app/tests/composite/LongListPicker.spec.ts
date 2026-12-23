/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import { expect, test } from "#playwright";

test.use({ baseURL: "http://localhost:1800/standalone" });

test("loads suggestions, debounces search, and selects and clears a value", async ({
	mount,
	page,
}) => {
	await mount("tests/composite/LongListPicker.fixture");
	const input = page.getByRole("combobox", { name: "Person" });
	await input.click();
	await expect(page.getByText("Loading…")).toBeVisible();
	await expect(
		page.getByRole("option", { name: "Person: Jane Doe" }),
	).toBeVisible();
	await expect(page.getByTestId("requests")).toHaveText('[""]');

	await input.fill("ali");
	await input.fill("alias");
	await expect(page.getByTestId("requests")).toHaveText('[""]');
	await expect(page.getByTestId("requests")).toHaveText('["","alias"]');
	await page.getByRole("option", { name: "Person: Jane Doe" }).click();
	await expect(input.locator("..")).toContainText("Person: Jane Doe");
	await expect(page.getByTestId("filters")).toContainText('"id":"jane"');

	await page.getByRole("button", { name: "Clear" }).click();
	await expect(page.getByTestId("filters")).toHaveText("[]");
});

test("ignores stale requests and displays errors until a new search", async ({
	mount,
	page,
}) => {
	await mount("tests/composite/LongListPicker.fixture");
	const input = page.getByRole("combobox", { name: "Person" });
	await input.click();
	await expect(
		page.getByRole("option", { name: "Person: Jane Doe" }),
	).toBeVisible();
	await input.fill("slow");
	await expect(page.getByTestId("requests")).toContainText('"slow"');
	await input.fill("fast");
	await expect(page.getByTestId("requests")).toContainText('"fast"');
	await expect(
		page.getByRole("option", { name: "Person: Jane Doe" }),
	).toBeVisible();
	await page.waitForTimeout(1000);
	await expect(
		page.getByRole("option", { name: "Person: Jane Doe" }),
	).toBeVisible();
	await expect(page.getByText("Old result")).not.toBeVisible();

	await input.fill("error");
	await expect(page.getByText("Unable to load suggestions")).toBeVisible();
	await expect(input).toHaveAttribute("aria-invalid", "true");
	await input.fill("again");
	await expect(
		page.getByRole("option", { name: "Person: Jane Doe" }),
	).toBeVisible();
	await expect(input).toHaveAttribute("aria-invalid", "false");
});

test("supports a falsy value and default value label", async ({
	mount,
	page,
}) => {
	await mount("tests/composite/LongListPicker.fixture");
	const input = page.getByRole("combobox", { name: "Number" });
	await input.click();
	await page.getByRole("option", { name: "0" }).click();
	await expect(input.locator("..")).toContainText("0");
	await expect(page.getByTestId("filters")).toContainText('"value":0');
	await page.getByRole("button", { name: "Clear" }).click();
	await expect(page.getByTestId("filters")).toHaveText("[]");
});
