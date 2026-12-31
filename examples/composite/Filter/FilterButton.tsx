/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Badge from "@mui/material/Badge";
import Button from "@mui/material/Button";
import { Icon } from "@stratakit/foundations";
import { svgFilterFilled, svgFilterLarge } from "@stratakit/icons/filter";

import type { FocusableProps } from "@stratakit/internal-utils/props";

import styles from "./FilterButton.module.css";

function FilterIcon({ active }: { active: boolean }) {
	return (
		<span className={styles.filterIcon}>
			<Icon
				className={`${styles.icon} ${active ? styles.hidden : styles.visible}`}
				href={svgFilterLarge}
			/>
			<Icon
				className={`${styles.icon} ${active ? styles.visible : styles.hidden}`}
				href={svgFilterFilled}
			/>
		</span>
	);
}

export const FilterButton = React.forwardRef(function FilterButton(
	{
		count,
		...rest
	}: { count: number } & Omit<FocusableProps<"button">, "color">,
	ref: React.Ref<HTMLButtonElement>,
) {
	const descriptionId = React.useId();

	return (
		<Badge badgeContent={count} slotProps={{ badge: { "aria-hidden": true } }}>
			<Button
				aria-describedby={descriptionId}
				startIcon={<FilterIcon active={count > 0} />}
				{...rest}
				ref={ref}
			>
				Filter
				<span id={descriptionId} hidden>
					{count} active filters
				</span>
			</Button>
		</Badge>
	);
});
