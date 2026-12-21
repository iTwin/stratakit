/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "#playwright";

test("default", async ({ page }) => {
	await page.goto("/tests/tree");

	const tree = page.getByRole("tree");
	await expect(tree).toBeVisible();

	const items = page.getByRole("treeitem");
	await expect(items).toHaveCount(7);

	const item1 = items.filter({
		has: page.getByText("Item 1", { exact: true }),
	});
	await expect(item1).toBeVisible();
	await expect(item1).toHaveAttribute("aria-expanded", "true");
	await expect(item1).toHaveAttribute("aria-level", "1");
	await expect(item1).toHaveAttribute("aria-posinset", "1");
	await expect(item1).toHaveAttribute("aria-setsize", "3");

	const item1_1 = items.filter({
		has: page.getByText("Item 1.1"),
	});
	await expect(item1_1).toBeVisible();
	await expect(item1_1).not.toHaveAttribute("aria-expanded");
	await expect(item1_1).toHaveAttribute("aria-level", "2");
	await expect(item1_1).toHaveAttribute("aria-posinset", "1");
	await expect(item1_1).toHaveAttribute("aria-setsize", "3");
});

test("expansion", async ({ page }) => {
	const parent = page.getByRole("treeitem", { name: "Parent" });
	const child = page.getByRole("treeitem", { name: "Child Item 1" });

	await test.step("expansion is the default action when not selectable", async () => {
		await page.goto("/tests/tree?_expansion");

		// Initially collapsed
		await expect(parent).toHaveAttribute("aria-expanded", "false");
		await expect(child).not.toBeVisible();

		// Expand when clicking the entire item
		await parent.click();
		await expect(parent).toHaveAttribute("aria-expanded", "true");
		await expect(child).toBeVisible();

		// Collapse when clicking the entire item again
		await parent.click();
		await expect(parent).toHaveAttribute("aria-expanded", "false");
		await expect(child).not.toBeVisible();

		// Similarly, expand/collapse when pressing Enter
		await expect(parent).toBeFocused();
		await page.keyboard.press("Enter");
		await expect(parent).toHaveAttribute("aria-expanded", "true");
		await expect(child).toBeVisible();
		await page.keyboard.press("Enter");
		await expect(parent).toHaveAttribute("aria-expanded", "false");
		await expect(child).not.toBeVisible();
	});

	await test.step("expansion is not the default action when selectable", async () => {
		await page.goto("/tests/tree?_expansion&selectable");

		// Do not expand when clicking a selectable item
		await parent.click();
		await expect(parent).toHaveAttribute("aria-expanded", "false");
		await expect(child).not.toBeVisible();

		// Expand when clicking just the chevron
		const chevron = parent.locator("svg");
		await chevron.click();
		await expect(parent).toHaveAttribute("aria-expanded", "true");
		await expect(child).toBeVisible();
	});
});

test("actions", async ({ page, browserName }) => {
	test.fixme(
		browserName === "firefox",
		"This fails here but works in Firefox (manual)",
	);

	await page.goto("/tests/tree");

	const item1_1 = page.getByRole("treeitem", { name: "Item 1.1" });
	const item1_2 = page.getByRole("treeitem", { name: "Item 1.2" });
	const toolbar1_1 = item1_1.getByRole("toolbar");

	await expect(toolbar1_1).not.toBeVisible();

	// Hover to show actions
	await item1_1.hover();
	await expect(toolbar1_1).toBeVisible();

	// Hover away to hide actions
	await item1_2.hover();
	await expect(toolbar1_1).not.toBeVisible();
});

test("actions overflow", async ({ page }) => {
	await page.goto("/tests/tree?actions&dot");

	const treeitem = page.getByRole("treeitem");
	const toolbar = treeitem.getByRole("toolbar");
	const actions = toolbar.getByRole("button", { name: /Action \d/ });
	const more = toolbar.getByRole("button", { name: "More" });
	const menu = page.getByRole("menu");
	const menuitems = menu.getByRole("menuitem");
	const menuitem = menuitems.first();

	// Hover to show actions
	await treeitem.hover();
	await expect(toolbar).toBeVisible();

	// 3rd action and onwards should overflow
	await expect(actions).toHaveCount(2);
	await expect(more).toHaveAccessibleName("More");

	// Overflow menu
	await more.click();
	await expect(menu).toMatchAriaSnapshot(`
	  - menu "More":
	    - menuitem "Action 3"
	    - menuitem "Action 4"
	    - menuitem "Action 5"
	`);

	// Dot
	const firstAction = actions.first();
	await expect(firstAction).toHaveAccessibleDescription("Something's going on");
	await expect(menuitem).toHaveAccessibleDescription("Something's going on");

	// Should show at most 2 inline actions
	await page.goto("/tests/tree?actions&inline=5&menu=0");
	await treeitem.hover();
	await expect(actions).toHaveCount(2);
	await expect(more).not.toBeVisible();

	// Should show at most 2 inline actions and a menu.
	await page.goto("/tests/tree?actions&inline=5&menu=2");
	await treeitem.hover();
	await expect(actions).toHaveCount(2);
	await expect(more).toBeVisible();
});

test("description", async ({ page }) => {
	await page.goto("/tests/tree?description");

	const item1_1 = page.getByRole("treeitem").filter({
		has: page.getByText("Item 1.1"),
	});
	await expect(item1_1).toHaveAccessibleDescription("Additional description");
});

test("decoration as description", async ({ page }) => {
	await page.goto("/tests/tree");

	const item1 = page.getByRole("treeitem").filter({
		has: page.getByText("Item 1", { exact: true }),
	});
	await expect(item1).toHaveAccessibleDescription("decoration");
});

test("description and decoration as description", async ({ page }) => {
	await page.goto("/tests/tree?description");

	const item1 = page.getByRole("treeitem").filter({
		has: page.getByText("Item 1", { exact: true }),
	});
	await expect(item1).toHaveAccessibleDescription(
		"Additional description decoration",
	);
});

test.describe("keyboard", () => {
	test("navigation and expansion", async ({ page }) => {
		await page.goto("/tests/tree?_expansion");

		const item_1_leaf = page.getByRole("treeitem", {
			name: "First Item",
		});
		const item_2_parent = page.getByRole("treeitem", {
			name: "Parent Item",
		});
		const item_2_1_leaf = page.getByRole("treeitem", {
			name: "Child Item 1",
		});
		const item_2_2_parent = page.getByRole("treeitem", {
			name: "Child Item 2",
		});
		const item_2_2_1_leaf = page.getByRole("treeitem", {
			name: "Deeply Nested Child",
		});
		const item_2_3_leaf = page.getByRole("treeitem", {
			name: "Child Item 3",
		});
		const item_3_leaf = page.getByRole("treeitem", {
			name: "Last Item",
		});

		await expect(page.getByRole("tree")).toBeVisible();
		await page.keyboard.press("Tab");

		await test.step("ArrowRight and ArrowLeft do nothing for a leaf", async () => {
			await expect(item_1_leaf).toBeFocused();
			await expect(item_1_leaf).not.toHaveAttribute("aria-expanded");
			await page.keyboard.press("ArrowRight");
			await expect(item_1_leaf).toBeFocused();
			await expect(item_1_leaf).not.toHaveAttribute("aria-expanded");
			await page.keyboard.press("ArrowLeft");
			await expect(item_1_leaf).toBeFocused();
			await expect(item_1_leaf).not.toHaveAttribute("aria-expanded");
		});

		await test.step("ArrowDown moves to next sibling without expanding next sibling", async () => {
			await page.keyboard.press("ArrowDown");
			await expect(item_2_parent).toBeFocused();
			await expect(item_2_parent).toHaveAttribute("aria-expanded", "false");
			await expect(item_2_1_leaf).not.toBeVisible();
			await expect(item_2_2_parent).not.toBeVisible();
		});

		await test.step("ArrowRight on collapsed item expands it but does not move focus", async () => {
			await page.keyboard.press("ArrowRight");
			await expect(item_2_parent).toBeFocused();
			await expect(item_2_parent).toHaveAttribute("aria-expanded", "true");
			await expect(item_2_1_leaf).toBeVisible();
			await expect(item_2_2_parent).toBeVisible();
		});

		await test.step("ArrowRight on expanded item moves focus to first child", async () => {
			await page.keyboard.press("ArrowRight");
			await expect(item_2_1_leaf).toBeFocused();
		});

		await test.step("ArrowLeft on leaf item moves focus to parent", async () => {
			await item_2_3_leaf.focus();
			await page.keyboard.press("ArrowLeft");
			await expect(item_2_parent).toBeFocused();
		});

		await test.step("ArrowLeft on expanded item collapses but does not move focus", async () => {
			await item_2_2_parent.click();
			await expect(item_2_2_parent).toBeFocused();
			await expect(item_2_2_parent).toHaveAttribute("aria-expanded", "true");
			await expect(item_2_2_1_leaf).toBeVisible();

			await page.keyboard.press("ArrowLeft");

			await expect(item_2_2_parent).toBeFocused();
			await expect(item_2_2_parent).toHaveAttribute("aria-expanded", "false");
			await expect(item_2_2_1_leaf).not.toBeVisible();
		});

		await test.step("ArrowLeft on collapsed item moves focus to parent", async () => {
			await expect(item_2_parent).toHaveAttribute("aria-expanded", "true");
			await expect(item_2_2_parent).toHaveAttribute("aria-expanded", "false");

			await page.keyboard.press("ArrowLeft");

			await expect(item_2_parent).toBeFocused();
			await expect(item_2_parent).toHaveAttribute("aria-expanded", "true");
			await expect(item_2_2_parent).toHaveAttribute("aria-expanded", "false");
		});

		await test.step("ArrowUp moves to previous item", async () => {
			await page.keyboard.press("ArrowUp");
			await expect(item_1_leaf).toBeFocused();
		});

		await test.step("End moves focus to last item", async () => {
			await page.keyboard.press("End");
			await expect(item_3_leaf).toBeFocused();
		});

		await test.step("Home moves focus to first item", async () => {
			await page.keyboard.press("Home");
			await expect(item_1_leaf).toBeFocused();
		});
	});

	test("keyboard navigation ignores non-tree items", async ({ page }) => {
		await page.goto("/tests/tree?_invalidTreeTest");
		const parent = page.getByRole("treeitem", { name: "Parent" });
		const child = page.getByRole("treeitem", { name: "Child" });

		await parent.focus();
		await page.keyboard.press("ArrowRight");
		await expect(child).toBeFocused();
		await page.keyboard.press("ArrowLeft");
		await expect(parent).toBeFocused();
		await page.keyboard.press("ArrowDown");
		await expect(child).toBeFocused();
	});

	test("skips hidden actions", async ({ page }) => {
		await page.goto("/tests/tree?actions&hiddenIds=2");
		await expect(page.getByRole("tree")).toBeVisible();

		await page.keyboard.press("Tab");
		// Wait for actions toolbar to become visible before tabbing to it.
		await expect(page.getByRole("toolbar")).toBeVisible();
		await page.keyboard.press("Tab");
		await expect(page.getByRole("button", { name: "Action 1" })).toBeFocused();
		await page.keyboard.press("ArrowRight");
		await expect(page.getByRole("button", { name: "More" })).toBeFocused();
	});

	test("selection", async ({ page }) => {
		await page.goto("/tests/tree");

		const tree = page.getByRole("tree");
		const item1 = tree.getByRole("treeitem").filter({
			has: page.getByText("Item 1", { exact: true }),
		});

		// Initial: Unselected
		await page.keyboard.press("Tab");
		await expect(item1).toBeFocused();
		await expect(item1).toHaveAttribute("aria-selected", "false");

		// Space: Select
		await page.keyboard.press("Space");
		await expect(item1).toHaveAttribute("aria-selected", "true");

		// Enter: Deselect
		await page.keyboard.press("Enter");
		await expect(item1).toHaveAttribute("aria-selected", "false");
	});

	test("actions", async ({ page }) => {
		test.fixme();

		await page.goto("/tests/tree");

		const item1 = page.getByRole("treeitem", { name: "Item 1", exact: true });
		const item1_1 = page.getByRole("treeitem", { name: "Item 1.1" });
		const toolbar1_1 = item1_1.getByRole("toolbar");
		const toolbar1_1Actions = toolbar1_1.getByRole("button");

		await expect(toolbar1_1).not.toBeVisible();

		// Initial: Tab to enter tree
		await page.keyboard.press("Tab");
		await expect(item1).toBeFocused();

		// ⬇️ focus Item 1.1
		await page.keyboard.press("ArrowDown");
		await expect(item1_1).toBeFocused();
		await expect(toolbar1_1).toBeVisible();
		await expect(toolbar1_1Actions).toHaveCount(2);

		// Tab: focus first action within Item 1.1
		await page.keyboard.press("Tab");
		await expect(toolbar1_1Actions.first()).toBeFocused();

		// ➡️ focus next action within Item 1.1
		await page.keyboard.press("ArrowRight");
		await expect(toolbar1_1Actions.last()).toBeFocused();
	});

	test("action tooltip", async ({ page }) => {
		await page.goto("/tests/tree?actions");

		const treeitem = page.getByRole("treeitem", { name: "Item 1" });
		const action = page.getByRole("button", { name: "Action 1" });
		const tooltip = page.getByRole("tooltip", { name: "Action 1" });

		await page.keyboard.press("Tab");
		await expect(treeitem).toBeFocused();
		await expect(action).toBeVisible();

		await page.keyboard.press("Tab");
		await expect(action).toBeFocused();
		await expect(tooltip).toBeVisible();

		// tooltip should dismiss when pressing Esc
		await page.keyboard.press("Escape");
		await expect(tooltip).not.toBeVisible();
	});
});

test.describe("@visual", () => {
	test("default", async ({ page }) => {
		await page.goto("/tests/tree");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("hovered item", async ({ page }) => {
		await page.goto("/tests/tree");

		const item = page.getByRole("treeitem", { name: "Item 1.2" });
		item.hover();

		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("focused item", async ({ page }) => {
		await page.goto("/tests/tree");

		const item = page.getByRole("treeitem", { name: "Item 1.2" });
		item.focus();

		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("overflow", async ({ page }) => {
		await page.goto("/tests/tree?overflow");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("selected", async ({ page }) => {
		await page.goto("/tests/tree?selected");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("description", async ({ page }) => {
		await page.goto("/tests/tree?description");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("error", async ({ page }) => {
		await page.goto("/tests/tree?error");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("forced-colors default", async ({ page }) => {
		await page.goto("/tests/tree");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await page.emulateMedia({ forcedColors: "active" });
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("forced-colors focused item", async ({ page }) => {
		await page.goto("/tests/tree");

		const item = page.getByRole("treeitem", { name: "Item 1.2" });
		item.focus();
		await page.emulateMedia({ forcedColors: "active" });
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("forced-colors overflow", async ({ page }) => {
		await page.goto("/tests/tree?overflow");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await page.emulateMedia({ forcedColors: "active" });
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("forced-colors selected", async ({ page }) => {
		await page.goto("/tests/tree?selected");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await page.emulateMedia({ forcedColors: "active" });
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("forced-colors description", async ({ page }) => {
		await page.goto("/tests/tree?description");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await page.emulateMedia({ forcedColors: "active" });
		await expect(page.locator("body")).toHaveScreenshot();
	});

	test("forced-colors error", async ({ page }) => {
		await page.goto("/tests/tree?error");
		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();
		await page.emulateMedia({ forcedColors: "active" });
		await expect(page.locator("body")).toHaveScreenshot();
	});
});

test.describe("@a11y", () => {
	test("Axe Page Scan", async ({ page }) => {
		await page.goto("/tests/tree");

		const tree = page.getByRole("tree");
		await expect(tree).toBeVisible();

		const axe = new AxeBuilder({ page });
		const accessibilityScan = await axe.analyze();
		expect(accessibilityScan.violations).toEqual([]);
	});
});
