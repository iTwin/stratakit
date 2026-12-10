/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import * as AkPopover from "@ariakit/react/popover";
import { PortalContext as AkPortalContext } from "@ariakit/react/portal";
import { useStoreState } from "@ariakit/react/store";
import { PopoverPaper } from "@mui/material/Popover";
import { PortalContext } from "@stratakit/foundations";
import { useMergedRefs } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";
import { PortalProvider } from "../PortalProvider.js";

import type {
	PopoverOrigin,
	PopoverOwnerState,
	PopoverProps,
} from "@mui/material/Popover";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

interface MuiPopoverRootSlotProps extends PopoverProps {
	ownerState?: PopoverOwnerState;
}

/**
 * Overrides `PopoverRoot` -> `Modal` component.
 * Uses Ariakit's popover to avoid focus trap and implement click-through.
 */
const MuiPopoverRootSlot = forwardRef<"div", MuiPopoverRootSlotProps>(
	(props, forwardedRef) => {
		const {
			// biome-ignore-start lint/correctness/noUnusedVariables: Unused props of `Dialog`
			anchorOrigin,
			classes,
			closeAfterTransition = false,
			container: _container,
			component,
			disableAutoFocus = false,
			disableEnforceFocus = false,
			disablePortal = false,
			disableRestoreFocus = false,
			disableScrollLock = false,
			hideBackdrop = false,
			keepMounted = false,
			onClose,
			onTransitionEnter,
			onTransitionExited,
			open,
			slotProps,
			slots,
			transformOrigin,
			ownerState,
			// biome-ignore-end lint/correctness/noUnusedVariables: Unused props of `Dialog`
			...rest
		} = props;

		const { container } = React.useContext(PortalContext) ?? {};

		const store = AkPopover.usePopoverStore();
		const contentElement = useStoreState(store, "contentElement");

		const placement = originToPlacement(anchorOrigin, transformOrigin);
		return (
			<AkPortalContext.Provider value={container ?? null}>
				<AkPopover.PopoverProvider
					open={open}
					placement={placement ?? "bottom-start"}
					store={store}
				>
					<AkPopover.Popover
						unmountOnHide={!keepMounted}
						portal
						modal={false}
						onClose={(e) => {
							onClose?.(e, "escapeKeyDown");
						}}
						{...rest}
						className={cx("🥝MuiPopoverRootSlot", props.className)}
						ref={forwardedRef}
					>
						{/* Not setting unstable_getContainer; contentElement is defined when children are first rendered. */}
						<PortalProvider container={contentElement ?? null}>
							{props.children}
						</PortalProvider>
					</AkPopover.Popover>
				</AkPopover.PopoverProvider>
			</AkPortalContext.Provider>
		);
	},
);
DEV: MuiPopoverRootSlot.displayName = "MuiPopoverRootSlot";

// ----------------------------------------------------------------------------

/** Returns a callback ref that sets a fallback value for `ariaLabelledByElements` using `ownerState.anchorEl`. */
export function useFallbackLabel(
	props: Pick<MuiPopoverPaperSlotProps, "aria-label" | "aria-labelledby"> & {
		ownerState?: Pick<PopoverOwnerState, "anchorEl">;
	},
) {
	const {
		"aria-label": ariaLabel,
		"aria-labelledby": ariaLabelledBy,
		ownerState = {},
	} = props;

	return React.useCallback(
		(element?: HTMLElement) => {
			if (!element) return;
			const anchorEl =
				typeof ownerState.anchorEl === "function"
					? ownerState.anchorEl()
					: ownerState.anchorEl;
			if (!(anchorEl instanceof HTMLElement)) return;
			if (
				ariaLabel ||
				ariaLabelledBy ||
				element.ariaLabel ||
				element.ariaLabelledByElements?.length
			) {
				return;
			}

			// Use the trigger button as the fallback accessible name for the popover.
			element.ariaLabelledByElements = [anchorEl];
		},
		[ownerState.anchorEl, ariaLabel, ariaLabelledBy],
	);
}

// ----------------------------------------------------------------------------

interface MuiPopoverPaperSlotProps extends BaseProps {
	ownerState?: PopoverOwnerState;
}

/**
 * Overrides `PopoverPaper`.
 */
const MuiPopoverPaperSlot = forwardRef<"div", MuiPopoverPaperSlotProps>(
	(props, forwardedRef) => {
		const { style } = props;
		const {
			// Ignore `opacity: 0`
			opacity: _opacity,
			...restStyle
		} = style ?? {};

		return (
			<PopoverPaper
				{...props}
				className={cx("🥝MuiPopoverPaperSlot", props.className)}
				style={restStyle}
				ref={useMergedRefs(forwardedRef, useFallbackLabel(props))}
			/>
		);
	},
);
DEV: MuiPopoverPaperSlot.displayName = "MuiPopoverPaperSlot";

// ----------------------------------------------------------------------------

/**
 * Overrides `Grow`.
 * Fixes: TypeError: Cannot read properties of null (reading 'scrollTop') in Transition w/ unmountOnHide
 */
const MuiPopoverTransition = forwardRef<"div", BaseProps>(
	(props, _forwardedRef) => {
		return <>{props.children}</>;
	},
);

// ----------------------------------------------------------------------------

// TODO: map to placement. There are fewer placement options.
function originToPlacement(
	anchorOrigin: PopoverOrigin | undefined,
	transformOrigin: PopoverOrigin | undefined,
): AkPopover.PopoverProviderProps["placement"] {
	if (!anchorOrigin || !transformOrigin) return undefined;

	if (typeof anchorOrigin.vertical === "number") return undefined;
	if (typeof anchorOrigin.horizontal === "number") return undefined;
	if (typeof transformOrigin.vertical === "number") return undefined;
	if (typeof transformOrigin.horizontal === "number") return undefined;

	if (
		anchorOrigin.vertical === "bottom" &&
		anchorOrigin.horizontal === "right" &&
		transformOrigin.vertical === "top" &&
		transformOrigin.horizontal === "right"
	)
		return "bottom-end";

	if (
		anchorOrigin.vertical === "bottom" &&
		anchorOrigin.horizontal === "left" &&
		transformOrigin.vertical === "top" &&
		transformOrigin.horizontal === "left"
	)
		return "bottom-start";
	return undefined;
}

// ----------------------------------------------------------------------------

export { MuiPopoverPaperSlot, MuiPopoverRootSlot, MuiPopoverTransition };
