/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { Role } from "@ariakit/react/role";
import { ThemeProvider } from "@mui/material/styles";
import { forwardRef } from "@stratakit/internal-utils/react";

import type { ListProps } from "@mui/material/List";
import type { Theme } from "@mui/material/styles";

// ----------------------------------------------------------------------------

const MuiList = forwardRef<"ul", ListProps>((props, forwardedRef) => {
	const { indented = false, ...rest } = props;

	return (
		<ThemeProvider<Theme>
			theme={(outerTheme) => ({
				...outerTheme,
				components: {
					...outerTheme.components,
					MuiList: {
						...outerTheme.components?.MuiList,
						defaultProps: {
							...outerTheme.components?.MuiList?.defaultProps,
							indented: true,
						},
					},
				},
			})}
		>
			<Role.ul {...rest} data-_sk-indented={indented} ref={forwardedRef} />
		</ThemeProvider>
	);
});
DEV: MuiList.displayName = "MuiList";

// ----------------------------------------------------------------------------

export { MuiList };
