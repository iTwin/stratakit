/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { Role } from "@ariakit/react/role";
import { forwardRef } from "@stratakit/internal-utils/react";

import type { StackOwnProps } from "@mui/material/Stack";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

interface MuiStackProps
	extends BaseProps<"div">,
		Pick<StackOwnProps, "alignItems" | "justifyContent" | "flexWrap"> {}

const MuiStack = forwardRef<"div", MuiStackProps>((props, forwardedRef) => {
	const { alignItems, justifyContent, flexWrap, ...rest } = props;

	const style =
		alignItems !== undefined ||
		justifyContent !== undefined ||
		flexWrap !== undefined
			? { alignItems, justifyContent, flexWrap, ...props.style }
			: props.style;

	return <Role.div {...rest} style={style} ref={forwardedRef} />;
});
DEV: MuiStack.displayName = "MuiStack";

// ----------------------------------------------------------------------------

export { MuiStack };
