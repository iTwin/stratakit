/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { FocusTrapRegion } from "@ariakit/react/focus-trap";
import * as AkPopover from "@ariakit/react/popover";
import { PortalContext as AkPortalContext } from "@ariakit/react/portal";
import { useStoreState } from "@ariakit/react/store";
import Box from "@mui/material/Box";
import { PopoverPaper } from "@mui/material/Popover";
import { PortalContext } from "@stratakit/foundations";
import { useMergedRefs } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";
import { PortalProvider } from "../PortalProvider.js";

import type { ModalProps } from "@mui/material/Modal";
import type { PopoverOrigin, PopoverOwnerState } from "@mui/material/Popover";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

interface MuiPopoverRootSlotProps extends ModalProps {
	ownerState?: PopoverOwnerState;
}

/**
 * Overrides `PopoverRoot` -> `Modal` component.
 */
const MuiPopoverRootSlot = forwardRef<"div", MuiPopoverRootSlotProps>(
	(props, forwardedRef) => {
		const {
			// biome-ignore-start lint/correctness/noUnusedVariables: Unused props
			classes,
			component,
			closeAfterTransition,
			disableAutoFocus,
			disableEnforceFocus,
			disableRestoreFocus,
			disableScrollLock,
			onTransitionEnter,
			onTransitionExited,
			slots,
			slotProps,
			// biome-ignore-end lint/correctness/noUnusedVariables: Unused props
			container: containerProp,
			disablePortal = false,
			hideBackdrop,
			keepMounted = false,
			onClose,
			open,
			ownerState,
			...rest
		} = props;

		const {
			anchorEl: anchorElOrFn,
			anchorOrigin,
			transformOrigin,
		} = ownerState ?? {};

		const { container: containerCtx } = React.useContext(PortalContext) ?? {};

		const closeReason = React.useRef<"backdropClick" | "escapeKeyDown">(
			"backdropClick",
		);

		const store = AkPopover.usePopoverStore();
		const contentElement = useStoreState(store, "contentElement");

		React.useEffect(() => {
			const anchorElement = (() => {
				const anchorEl =
					typeof anchorElOrFn === "function" ? anchorElOrFn() : anchorElOrFn;
				if (anchorEl instanceof HTMLElement) return anchorEl;
				return null;
			})();
			store.setAnchorElement(anchorElement);
		}, [store, anchorElOrFn]);

		const containerEl = (() => {
			if (!containerProp) return undefined;

			const containerEl =
				typeof containerProp === "function" ? containerProp() : containerProp;
			return containerEl instanceof HTMLElement ? containerEl : null;
		})();
		const container = containerEl === undefined ? containerCtx : containerEl;
		const placement = toPlacement(anchorOrigin, transformOrigin);
		return (
			<AkPortalContext.Provider value={container ?? null}>
				<AkPopover.PopoverProvider
					open={open}
					placement={placement ?? "bottom-start"}
					store={store}
				>
					<Box
						component={AkPopover.Popover}
						unmountOnHide={!keepMounted}
						portal={!disablePortal}
						modal={false}
						backdrop={hideBackdrop === undefined ? undefined : !hideBackdrop}
						gutter={4}
						hideOnEscape={() => {
							closeReason.current = "escapeKeyDown";
							return true;
						}}
						hideOnInteractOutside={() => {
							if (hideBackdrop) return false;

							closeReason.current = "backdropClick";
							return true;
						}}
						onClose={(e) => {
							onClose?.(e, closeReason.current);
						}}
						{...rest}
						className={cx("🥝MuiPopoverRootSlot", props.className)}
						style={{
							zIndex: "var(--stratakit-mui-zIndex-modal)",
							...props.style,
						}}
						ref={forwardedRef}
					>
						{/* Not setting unstable_getContainer; contentElement is defined when children are first rendered. */}
						<PortalProvider container={contentElement ?? null}>
							{props.children}
						</PortalProvider>
					</Box>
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
