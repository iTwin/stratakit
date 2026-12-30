/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
	DividerContext,
	TooltipContext,
} from "@stratakit/foundations/secret-internals";

import type { Theme } from "@mui/material/styles";

// ----------------------------------------------------------------------------

/**
 * Applies the defaults set by StrataKit contexts (e.g. `DividerContext`) to the default props of MUI components.
 *
 * MUI resolves the default props before rendering the customized components, which is too late for them to consume
 * these contexts. Instead, this provider must be rendered between the context providers and the MUI components.
 */
export function ContextThemeProvider(props: React.PropsWithChildren) {
	const dividerContext = React.useContext(DividerContext);
	const tooltipContext = React.useContext(TooltipContext);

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
								...(dividerContext
									? {
											orientation: dividerContext.orientation,
										}
									: {}),
							},
						},
						MuiTooltip: {
							...outerTheme.components?.MuiTooltip,
							defaultProps: {
								...outerTheme.components?.MuiTooltip?.defaultProps,
								...(tooltipContext
									? {
											placement: tooltipContext.placement,
										}
									: {}),
							},
						},
					},
				};
			}}
			{...props}
		/>
	);
}
DEV: ContextThemeProvider.displayName = "ContextThemeProvider";

// ----------------------------------------------------------------------------
