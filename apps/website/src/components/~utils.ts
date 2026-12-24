/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import { getStoredColorScheme } from "internal/color-scheme-storage.ts";

// ----------------------------------------------------------------------------

/** Returns the URL of a `test-app` route. */
export function getTestAppUrl({ path = "" } = {}) {
	// During development, we use a separate dev server.
	if (import.meta.env.DEV) {
		return new URL(path, "http://localhost:1800/");
	}

	// The `test-app` is hosted one level above the `/docs` base.
	const base = import.meta.env.BASE_URL.replace(/\/$/, "");
	return new URL(`${base}/../${path}`, import.meta.env.SITE);
}

// ----------------------------------------------------------------------------

export function useColorScheme(): "light" | "dark" {
	const prefersDarkQuery = React.useMemo(
		() => window.matchMedia("(prefers-color-scheme: dark)"),
		[],
	);

	return React.useSyncExternalStore(
		React.useCallback(
			(notify) => {
				prefersDarkQuery?.addEventListener("change", notify);
				window.addEventListener("color-scheme:change", notify);

				return () => {
					prefersDarkQuery?.removeEventListener("change", notify);
					window.removeEventListener("color-scheme:change", notify);
				};
			},
			[prefersDarkQuery],
		),
		() => {
			const localSetting = getStoredColorScheme();
			if (localSetting === "light" || localSetting === "dark") {
				return localSetting;
			}
			return prefersDarkQuery.matches ? "dark" : "light";
		},
		() => "dark",
	);
}
