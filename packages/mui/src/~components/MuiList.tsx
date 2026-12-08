/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { useMergedRefs } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import { MuiButtonBase } from "./MuiButtonBase.js";

import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const MuiListItemButton = forwardRef<"button", BaseProps<"button">>(
	(props, forwardedRef) => {
		const { "aria-pressed": ariaPressed } = props;
		const isSelected = props.className?.includes("Mui-selected");

		const [tagName, setTagName] = React.useState<string | undefined>(undefined);
		const determineTagName = React.useCallback(
			(element: HTMLElement | null) => {
				if (!element) return;
				setTagName(element.tagName);
			},
			[],
		);

		DEV: {
			if (isSelected && tagName === "BUTTON" && ariaPressed === undefined) {
				console.error(
					"ListItemButton: `aria-pressed` is required when button is selectable.",
				);
			}
		}

		return (
			<MuiButtonBase
				aria-current={isSelected && tagName === "A" ? "true" : undefined}
				aria-pressed={isSelected && tagName === "BUTTON" ? "true" : undefined}
				{...props}
				ref={useMergedRefs(determineTagName, forwardedRef)}
			/>
		);
	},
);
DEV: MuiListItemButton.displayName = "MuiListItemButton";

// ----------------------------------------------------------------------------

export { MuiListItemButton };
