/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";

// ----------------------------------------------------------------------------

/** @private */
export const DividerContext = React.createContext<
	| {
			orientation: "horizontal" | "vertical";
	  }
	| undefined
>(undefined);
DEV: DividerContext.displayName = "DividerContext";

// ----------------------------------------------------------------------------

/** @private */
export const TooltipContext = React.createContext<
	| {
			placement: "right" | "top";
	  }
	| undefined
>(undefined);
DEV: TooltipContext.displayName = "TooltipContext";

// ----------------------------------------------------------------------------

/** @private */
export const IconButtonContext = React.createContext<
	| {
			iconSize: "regular" | "large";
	  }
	| undefined
>(undefined);
DEV: IconButtonContext.displayName = "IconButtonContext";

// ----------------------------------------------------------------------------
