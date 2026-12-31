/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { useIsClient } from "@stratakit/internal-utils/hooks";

import type { Root } from "./Root.js";

// ----------------------------------------------------------------------------

type RootProps = React.ComponentProps<typeof Root>;

// ----------------------------------------------------------------------------

/** @private */
export const RootContext = React.createContext<RootContextValue | undefined>(
	undefined,
);
DEV: RootContext.displayName = "RootContext";

interface RootContextValue {
	/** A map of all StrataKit packages and their versions. */
	versions?: Map<string, string>;

	/** Value of the `rootNode` prop passed to the `Root`. */
	rootNode?: Document | ShadowRoot;

	/** Function to load styles into the rootNode. */
	loadStyles?: (
		rootNode: Document | ShadowRoot,
		options: { css: string; key: string },
	) => { cleanup: () => void };

	/** Element to customize the portal provider. */
	portalProvider?: React.ReactElement | undefined;

	/** Elements to customize the default props providers. */
	defaultPropsProviders?: RootProps["unstable_defaultPropsProviders"];
}

// ----------------------------------------------------------------------------

export const RootNodeContext = React.createContext<
	Document | ShadowRoot | undefined
>(undefined);

/** Returns the closest [rootNode](https://developer.mozilla.org/en-US/docs/Web/API/Node/getRootNode). */
export function useRootNode() {
	const maybeRootNode = React.useContext(RootNodeContext);
	const isClient = useIsClient();

	if (!isClient) return undefined;
	return maybeRootNode;
}

// ----------------------------------------------------------------------------

export const spriteSheetId = "🥝-inline-sprites";

// ----------------------------------------------------------------------------
