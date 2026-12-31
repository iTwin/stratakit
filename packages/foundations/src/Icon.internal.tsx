/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";

import type { Icon } from "./Icon.js";

// ----------------------------------------------------------------------------

type IconProps = React.ComponentProps<typeof Icon>;

// ----------------------------------------------------------------------------

/** @private */
export const IconContext = React.createContext<
	| {
			size: Required<IconProps>["size"];
	  }
	| undefined
>(undefined);
DEV: IconContext.displayName = "IconContext";

// ----------------------------------------------------------------------------
