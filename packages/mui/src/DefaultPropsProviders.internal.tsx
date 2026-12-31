/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { ThemeProvider } from "@mui/material/styles";
import {
	DividerContext,
	TooltipContext,
} from "@stratakit/foundations/secret-internals";
import { useSafeContext } from "@stratakit/internal-utils/hooks";

import type { Theme } from "@mui/material/styles";
import type * as React from "react";

// ----------------------------------------------------------------------------

export function DividerThemeProvider(props: React.PropsWithChildren) {
	const { orientation } = useSafeContext(DividerContext);

	return (
		<ThemeProvider<Theme>
			theme={(outerTheme) => {
				return {
					...outerTheme,
					components: {
						...outerTheme.components,
						MuiDivider: {
							...outerTheme.components?.MuiDivider,
							defaultProps: {
								...outerTheme.components?.MuiDivider?.defaultProps,
								orientation,
							},
						},
					},
				};
			}}
			{...props}
		/>
	);
}
DEV: DividerThemeProvider.displayName = "DividerThemeProvider";

// ----------------------------------------------------------------------------

export function TooltipThemeProvider(props: React.PropsWithChildren) {
	const { placement } = useSafeContext(TooltipContext);

	return (
		<ThemeProvider<Theme>
			theme={(outerTheme) => {
				return {
					...outerTheme,
					components: {
						...outerTheme.components,
						MuiTooltip: {
							...outerTheme.components?.MuiTooltip,
							defaultProps: {
								...outerTheme.components?.MuiTooltip?.defaultProps,
								placement,
							},
						},
					},
				};
			}}
			{...props}
		/>
	);
}
DEV: TooltipThemeProvider.displayName = "TooltipThemeProvider";

// ----------------------------------------------------------------------------
