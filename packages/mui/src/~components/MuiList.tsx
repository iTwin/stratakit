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
		const {
			"aria-pressed": ariaPressed,
			"aria-selected": ariaSelected,
			role: roleProp,
		} = props;
		const isSelected = props.className?.includes("Mui-selected");

		const [tagName, setTagName] = React.useState<string | undefined>(undefined);
		const determineTagName = React.useCallback(
			(element: HTMLElement | null) => {
				if (!element) return;
				setTagName(element.tagName);
			},
			[],
		);

		const role = (() => {
			if (roleProp) return roleProp;
			if (tagName === "A") return "link";
			if (tagName === "BUTTON") return "button";
			return undefined;
		})();
		const ariaSelectable = ["gridcell", "option", "row", "tab"].includes(
			role ?? "",
		);

		DEV: {
			if (isSelected && role === "button" && ariaPressed === undefined) {
				console.error(
					"ListItemButton: `aria-pressed` is required when button is toggleable.",
				);
			}
			if (isSelected && ariaSelectable && ariaSelected === undefined) {
				console.error(
					`ListItemButton: \`aria-selected\` is required when \`role="${role}"\` is selectable.`,
				);
			}
		}

		return (
			<MuiButtonBase
				aria-current={isSelected && role === "link" ? "true" : undefined}
				aria-pressed={isSelected && role === "button" ? "true" : undefined}
				aria-selected={isSelected && ariaSelectable ? "true" : undefined}
				{...props}
				ref={useMergedRefs(determineTagName, forwardedRef)}
			/>
		);
	},
);
DEV: MuiListItemButton.displayName = "MuiListItemButton";

// ----------------------------------------------------------------------------

export { MuiListItemButton };
