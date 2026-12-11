/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { Composite, useCompositeStore } from "@ariakit/react/composite";
import { Role } from "@ariakit/react/role";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";
import { useInit } from "./~utils.useInit.js";
import { Action as TreeItemAction, Root as TreeItemRoot } from "./TreeItem.js";

import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

type TreeProps = BaseProps & {
	/** Size of the tree. Only `"small"` is supported currently. */
	size?: "small";
} & (
		| {
				/** Accessible name for the tree control. Exactally one of `aria-label` or `aria-labelled` by is required.*/
				"aria-label"?: undefined;
				/** Id of element containing the accessible name of the element. Exactally one of `aria-label` or `aria-labelled` by is required.*/
				"aria-labelledby": string;
		  }
		| { "aria-label": string; "aria-labelledby"?: undefined }
	);

/**
 * A tree is a hierarchical list of items that can be expanded or collapsed, or optionally selected.
 *
 * `Tree.Root` is the root component for a tree. `Tree.Item`s are rendered as a flat list in the `Tree.Root` component to create a hierarchical tree structure.
 *
 * Example:
 * ```tsx
 * <Tree.Root size="small" aria-label="Example Tree">
 *   <Tree.Item label="Parent 1" aria-level={1} aria-posinset={1} aria-setsize={2} />
 *   <Tree.Item label="Child 1.1" aria-level={2} aria-posinset={1} aria-setsize={2} />
 *   <Tree.Item label="Child 1.2" aria-level={2} aria-posinset={2} aria-setsize={2} />
 *   <Tree.Item label="Parent 2" aria-level={1} aria-posinset={2} aria-setsize={2} />
 *   <Tree.Item label="Child 2.1" aria-level={2} aria-posinset={1} aria-setsize={1} />
 * </Tree.Root>
 * ```
 */
const Tree = forwardRef<"div", TreeProps>((props, forwardedRef) => {
	useInit();

	const { size: _, ...rest } = props;

	const composite = useCompositeStore({ orientation: "vertical" });

	if (!!props["aria-label"] === !!props["aria-labelledby"]) {
		throw new Error(
			"Exactly one of aria-label or aria-labelledby must be passed to Tree.Root",
		);
	}

	return (
		<Role.div
			role="tree"
			{...rest}
			render={<Composite store={composite} />}
			className={cx("🥝Tree", props.className)}
			ref={forwardedRef}
		>
			{props.children}
		</Role.div>
	);
});
DEV: Tree.displayName = "Tree.Root";

// ----------------------------------------------------------------------------

export { Tree as Root, TreeItemAction as ItemAction, TreeItemRoot as Item };
