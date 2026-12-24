/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import { svgBrandBentleySystemsFilledLarge } from "@stratakit/icons/brand-bentley-systems";
import { useMediaQuery } from "~/~utils.tsx";

/** The Bentley "B" logo, styled with StrataKit's brand logo tokens. */
export function SvgBentleyLogo(props: React.ComponentProps<"svg">) {
	const maskId = React.useId();
	const gradientId = React.useId();
	const forcedColors = useMediaQuery("(forced-colors: active)");

	return (
		<svg width={24} height={24} viewBox="0 0 24 24" {...props}>
			{(() => {
				if (forcedColors) {
					return <use href={svgBrandBentleySystemsFilledLarge} />;
				}

				return (
					<>
						<defs>
							<mask id={maskId}>
								<use href={svgBrandBentleySystemsFilledLarge} color="white" />
							</mask>
							<linearGradient id={gradientId} x2="0" y2="1">
								<stop offset="0" stopOpacity="0" />
								<stop offset="1" stopOpacity="0.24" />
							</linearGradient>
						</defs>

						<g mask={`url(#${maskId})`}>
							<use
								href={svgBrandBentleySystemsFilledLarge}
								color="var(--stratakit-color-brand-logo-fill)"
								stroke="var(--stratakit-color-brand-logo-stroke)"
								strokeWidth={1}
							/>
							<rect width={24} height={24} fill={`url(#${gradientId})`} />
						</g>
					</>
				);
			})()}
		</svg>
	);
}
