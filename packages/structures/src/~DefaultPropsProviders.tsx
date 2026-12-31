/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { Role } from "@ariakit/react/role";
import {
	DividerContext,
	RootContext,
	TooltipContext,
} from "@stratakit/foundations/secret-internals";
import { useSafeContext } from "@stratakit/internal-utils/hooks";

// ----------------------------------------------------------------------------

type DividerContextValue = NonNullable<
	React.ContextType<typeof DividerContext>
>;

export function DividerProvider(
	props: React.PropsWithChildren<DividerContextValue>,
) {
	const { children, orientation } = props;

	const { defaultPropsProviders } = useSafeContext(RootContext);

	return (
		<DividerContext.Provider value={{ orientation }}>
			<Role render={defaultPropsProviders?.divider ?? <React.Fragment />}>
				{children}
			</Role>
		</DividerContext.Provider>
	);
}
DEV: DividerProvider.displayName = "DividerProvider";

// ----------------------------------------------------------------------------

type TooltipContextValue = NonNullable<
	React.ContextType<typeof TooltipContext>
>;

export function TooltipProvider(
	props: React.PropsWithChildren<TooltipContextValue>,
) {
	const { children, placement } = props;

	const { defaultPropsProviders } = useSafeContext(RootContext);

	return (
		<TooltipContext.Provider value={{ placement }}>
			<Role render={defaultPropsProviders?.tooltip ?? <React.Fragment />}>
				{children}
			</Role>
		</TooltipContext.Provider>
	);
}
DEV: TooltipProvider.displayName = "TooltipProvider";

// ----------------------------------------------------------------------------
