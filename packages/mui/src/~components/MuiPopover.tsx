/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { FocusTrapRegion } from "@ariakit/react/focus-trap";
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
			// biome-ignore-start lint/correctness/noUnusedVariables: Unused props of `Popover`
			anchorOrigin: _anchorOrigin,
			classes: _classes,
			closeAfterTransition: _closeAfterTransition,
			container: _container,
			component: _component,
			disableAutoFocus: _disableAutoFocus,
			disableEnforceFocus: _disableEnforceFocus,
			disablePortal: _disablePortal,
			disableRestoreFocus: _disableRestoreFocus,
			disableScrollLock: _disableScrollLock,
			hideBackdrop: _hideBackdrop,
			keepMounted: _keepMounted,
			onClose: _onClose,
			onTransitionEnter: _onTransitionEnter,
			onTransitionExited: _onTransitionExited,
			open: _open,
			slotProps: _slotProps,
			slots: _slots,
			transformOrigin: _transformOrigin,
			// biome-ignore-end lint/correctness/noUnusedVariables: Unused props of `Popover`
			ownerState,
			...rest
		} = props;
		const {
			open,
			onClose,
			disablePortal = false,
			keepMounted = false,
			anchorOrigin,
			transformOrigin,
		} = ownerState ?? {};

		const { container } = React.useContext(PortalContext) ?? {};

		const store = AkPopover.usePopoverStore();
		const contentElement = useStoreState(store, "contentElement");

		const placement = toPlacement(anchorOrigin, transformOrigin);
		return (
			<AkPortalContext.Provider value={container ?? null}>
				<AkPopover.PopoverProvider
					open={open}
					placement={placement ?? "bottom-start"}
					store={store}
				>
					<AkPopover.Popover
						unmountOnHide={!keepMounted}
						portal={!disablePortal}
						modal={false}
						{...rest}
						onClose={(e) => {
							onClose?.(e, "escapeKeyDown");
						}}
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
		const { ownerState } = props;
		const { disableEnforceFocus = true } = ownerState ?? {};

		return (
			<PopoverPaper
				{...props}
				render={
					<FocusTrapRegion
						enabled={!disableEnforceFocus}
						render={props.render}
					/>
				}
				className={cx("🥝MuiPopoverPaperSlot", props.className)}
				style={{
					...props.style,
					opacity: undefined, // Ignore `opacity: 0`
				}}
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

function toPlacement(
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
		anchorOrigin.horizontal === "center" &&
		transformOrigin.vertical === "top" &&
		transformOrigin.horizontal === "center"
	)
		return "bottom";

	if (
		anchorOrigin.vertical === "bottom" &&
		anchorOrigin.horizontal === "left" &&
		transformOrigin.vertical === "top" &&
		transformOrigin.horizontal === "left"
	)
		return "bottom-start";

	if (
		anchorOrigin.vertical === "bottom" &&
		anchorOrigin.horizontal === "right" &&
		transformOrigin.vertical === "top" &&
		transformOrigin.horizontal === "right"
	)
		return "bottom-end";

	if (
		anchorOrigin.vertical === "center" &&
		anchorOrigin.horizontal === "left" &&
		transformOrigin.vertical === "center" &&
		transformOrigin.horizontal === "right"
	)
		return "left";

	if (
		anchorOrigin.vertical === "top" &&
		anchorOrigin.horizontal === "left" &&
		transformOrigin.vertical === "top" &&
		transformOrigin.horizontal === "right"
	)
		return "left-start";

	if (
		anchorOrigin.vertical === "bottom" &&
		anchorOrigin.horizontal === "left" &&
		transformOrigin.vertical === "bottom" &&
		transformOrigin.horizontal === "right"
	)
		return "left-end";

	if (
		anchorOrigin.vertical === "center" &&
		anchorOrigin.horizontal === "right" &&
		transformOrigin.vertical === "center" &&
		transformOrigin.horizontal === "left"
	)
		return "right";

	if (
		anchorOrigin.vertical === "top" &&
		anchorOrigin.horizontal === "right" &&
		transformOrigin.vertical === "top" &&
		transformOrigin.horizontal === "left"
	)
		return "right-start";

	if (
		anchorOrigin.vertical === "bottom" &&
		anchorOrigin.horizontal === "right" &&
		transformOrigin.vertical === "bottom" &&
		transformOrigin.horizontal === "left"
	)
		return "right-end";

	if (
		anchorOrigin.vertical === "top" &&
		anchorOrigin.horizontal === "center" &&
		transformOrigin.vertical === "bottom" &&
		transformOrigin.horizontal === "center"
	)
		return "top";

	if (
		anchorOrigin.vertical === "top" &&
		anchorOrigin.horizontal === "left" &&
		transformOrigin.vertical === "bottom" &&
		transformOrigin.horizontal === "left"
	)
		return "top-start";

	if (
		anchorOrigin.vertical === "top" &&
		anchorOrigin.horizontal === "right" &&
		transformOrigin.vertical === "bottom" &&
		transformOrigin.horizontal === "right"
	)
		return "top-end";

	return undefined;
}

// ----------------------------------------------------------------------------

export { MuiPopoverPaperSlot, MuiPopoverRootSlot, MuiPopoverTransition };
