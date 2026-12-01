/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import * as AkPopover from "@ariakit/react/popover";
import {
	PortalContext as AkPortalContext,
	Portal,
} from "@ariakit/react/portal";
import Grow from "@mui/material/Grow";
import Paper from "@mui/material/Paper";
import { PopoverPaper, PopoverRoot } from "@mui/material/Popover";
import { PortalContext } from "@stratakit/foundations";
import { useMergedRefs, useSafeContext } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";
import { PortalProvider } from "../PortalProvider.js";

import type { GrowProps } from "@mui/material/Grow";
import type {
	PopoverOrigin,
	PopoverOwnerState,
	PopoverProps,
	PopoverRootProps,
} from "@mui/material/Popover";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const MuiPopoverContext = React.createContext<
	| {
			nonModal: PopoverProps["nonModal"];
			open: PopoverProps["open"];
			onClose: PopoverProps["onClose"];
	  }
	| undefined
>(undefined);

// ----------------------------------------------------------------------------

interface MuiPopoverRootSlotProps extends PopoverProps {}

const MuiPopoverRootSlot = forwardRef<"div", MuiPopoverRootSlotProps>(
	(props, forwardedRef) => {
		const { nonModal, ...rest } = props;
		const { open, onClose } = props;

		// Similar to Dialog: Ariakit impl. is opt-in to reduce consumer-side risk.
		// This introduces behavioral differences for the end-user.
		return (
			<MuiPopoverContext.Provider value={{ nonModal, open, onClose }}>
				{nonModal ? (
					<MuiPopoverNonModalRoot {...rest} ref={forwardedRef} />
				) : (
					<PopoverRoot
						{...(rest as unknown as PopoverRootProps)}
						ref={forwardedRef}
					/>
				)}
			</MuiPopoverContext.Provider>
		);
	},
);
DEV: MuiPopoverRootSlot.displayName = "MuiPopoverRootSlot";

// ----------------------------------------------------------------------------

interface MuiPopoverNonModalRootProps extends PopoverProps {
	ownerState?: PopoverOwnerState;
}

const MuiPopoverNonModalRoot = forwardRef<"div", MuiPopoverNonModalRootProps>(
	(props, forwardedRef) => {
		const {
			// biome-ignore-start lint/correctness/noUnusedVariables: Unused props of `Dialog`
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
			ownerState,
			// biome-ignore-end lint/correctness/noUnusedVariables: Unused props of `Dialog`
			...rest
		} = props;

		const { container } = React.useContext(PortalContext) ?? {};

		return (
			<AkPortalContext.Provider value={container ?? null}>
				<Portal
					{...rest}
					className={cx("MuiPopoverNonModalRoot", rest.className)}
					ref={forwardedRef}
				/>
			</AkPortalContext.Provider>
		);
	},
);
DEV: MuiPopoverNonModalRoot.displayName = "MuiPopoverNonModalRoot";

// ----------------------------------------------------------------------------

/** Returns a callback ref that sets a fallback value for `ariaLabelledByElements` using `ownerState.anchorEl`. */
export function useFallbackLabel(
	props: Pick<
		MuiPopoverPaperSlotProps,
		"aria-label" | "aria-labelledby" | "ownerState"
	>,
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
	ownerState?: Pick<PopoverOwnerState, "anchorEl">;
}

const MuiPopoverPaperSlot = forwardRef<"div", MuiPopoverPaperSlotProps>(
	(props, forwardedRef) => {
		const { nonModal } = useSafeContext(MuiPopoverContext);

		const containerRef = React.useRef<HTMLDivElement | null>(null);
		const [container, setContainer] = React.useState<HTMLElement | null>(null);

		const getContainer = React.useCallback(() => containerRef.current, []);

		const Component = nonModal ? MuiPopoverNonModalPaper : PopoverPaper;
		return (
			<Component
				{...(props as unknown as BaseProps)}
				ref={useMergedRefs(forwardedRef, useFallbackLabel(props))}
			>
				<PortalProvider
					container={container}
					unstable_getContainer={getContainer}
				>
					{props.children}
				</PortalProvider>
				<div ref={useMergedRefs(containerRef, setContainer)} />
			</Component>
		);
	},
);
DEV: MuiPopoverPaperSlot.displayName = "MuiPopoverPaperSlot";

// ----------------------------------------------------------------------------

interface MuiPopoverNonModalPaperProps extends BaseProps {
	ownerState?: PopoverOwnerState;
}

const MuiPopoverNonModalPaper = forwardRef<"div", MuiPopoverNonModalPaperProps>(
	(props, forwardedRef) => {
		const { "aria-modal": _ariaModal, ownerState, ...rest } = props;
		const {
			keepMounted = false,
			anchorOrigin,
			transformOrigin,
		} = ownerState ?? {};

		const { open, onClose } = useSafeContext(MuiPopoverContext);

		const placement = originToPlacement(anchorOrigin, transformOrigin);
		return (
			<AkPopover.PopoverProvider
				open={open}
				placement={placement ?? "bottom-start"}
			>
				<AkPopover.Popover
					unmountOnHide={!keepMounted}
					portal={false}
					autoFocusOnShow={true}
					modal={false}
					onClose={(e) => {
						onClose?.(e, "escapeKeyDown");
					}}
					{...rest}
					style={{
						...props.style,
						opacity: undefined,
					}}
					ref={forwardedRef}
					render={<Paper />}
				/>
			</AkPopover.PopoverProvider>
		);
	},
);
DEV: MuiPopoverNonModalPaper.displayName = "MuiPopoverNonModalPaper";

// ----------------------------------------------------------------------------

const MuiPopoverTransition = forwardRef<"div", BaseProps>(
	(props, forwardedRef) => {
		const { nonModal } = useSafeContext(MuiPopoverContext);

		// TypeError: Cannot read properties of null (reading 'scrollTop') in Transition w/ unmountOnHide
		if (nonModal) return <>{props.children}</>;

		return <Grow {...(props as unknown as GrowProps)} ref={forwardedRef} />;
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
