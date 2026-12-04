/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import { expect, test } from "#playwright";

test.use({ baseURL: "http://localhost:1800/standalone" });

test("showcase", { tag: "@visual-2" }, async ({ page, mount }, { project }) => {
	test.fixme(
		project.name === "chromium-forced-colors",
		"https://github.com/microsoft/playwright/issues/44041",
	);

	await mount("mui/Table.showcase");
	await expect(page).toHaveScreenshot({ fullPage: true });
});
