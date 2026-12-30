/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Tooltip from "@mui/material/Tooltip";
import {
	IconButtonContext,
	IconContext,
} from "@stratakit/foundations/secret-internals";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";
import { MuiButtonBase } from "./MuiButtonBase.js";

import type { IconButtonOwnProps } from "@mui/material/IconButton";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

interface MuiIconButtonProps
	extends BaseProps<"button">,
		Pick<IconButtonOwnProps, "label" | "labelPlacement" | "variant"> {}

const MuiIconButton = forwardRef<"button", MuiIconButtonProps>(
	(props, forwardedRef) => {
		const {
			title,
			label = title,
			labelPlacement,
			variant,
			className,
			...rest
		} = props;
		const forceSecondaryColor = !className?.includes("MuiIconButton-color");

		const ctx = React.useContext(IconButtonContext);

		return (
			<Tooltip
				title={label ?? ""}
				describeChild={false}
				placement={labelPlacement}
			>
				<MuiButtonBase
					{...rest}
					className={cx(className, {
						"MuiIconButton-colorSecondary": forceSecondaryColor,
					})}
					data-_sk-variant={variant}
					ref={forwardedRef}
				>
					<IconContext.Provider
						value={
							ctx
								? {
										size: ctx.iconSize,
									}
								: undefined
						}
					>
						{props.children}
					</IconContext.Provider>
				</MuiButtonBase>
			</Tooltip>
		);
	},
);
DEV: MuiIconButton.displayName = "MuiIconButton";

// ----------------------------------------------------------------------------

export { MuiIconButton };
