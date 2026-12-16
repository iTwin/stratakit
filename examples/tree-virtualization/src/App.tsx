import * as React from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Tree } from "@stratakit/structures";
import {
	defaultRangeExtractor,
	type Range,
	useVirtualizer,
} from "@tanstack/react-virtual";
import { getChildrenNodes, type TreeNode } from "./TreeGenerator.ts";

import styles from "./App.module.css";

export default function App() {
	const ref = React.useRef(null);
	const [expanded, setExpanded] = React.useState<Set<TreeNode["id"]>>(
		new Set(),
	);
	const flattendNodes = React.useMemo(
		() => flattenTree(getChildrenNodes, expanded),
		[expanded],
	);
	const rangeExtractor = React.useCallback(
		(range: Range) => getRangeWithParents(range, flattendNodes),
		[flattendNodes],
	);

	const rowVirtualizer = useVirtualizer({
		count: flattendNodes.length,
		getScrollElement: () => ref.current,
		estimateSize: () => 28,
		rangeExtractor,
	});
	const count = rowVirtualizer.getVirtualIndexes().length;

	return (
		<main className={styles.main}>
			<Typography variant="headline-md" render={<h1 />}>
				Tree Virutalization
			</Typography>
			<dl className={styles.stats}>
				<dt>Total Items</dt>
				<dd>{flattendNodes.length}</dd>
				<dt>Rendered</dt>
				<dd>{count}</dd>
			</dl>
			<Paper className={styles.container} variant="elevation" elevation={4}>
				<div className={styles.scrollport} ref={ref}>
					<Tree.Root
						className={styles.tree}
						style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
					>
						<VirtualTreeItems
							nodes={flattendNodes}
							virtualizer={rowVirtualizer}
							setExpanded={setExpanded}
						/>
					</Tree.Root>
				</div>
			</Paper>
		</main>
	);
}

interface VirtualTreeItemProps {
	virtualizer: ReturnType<typeof useVirtualizer>;
	setExpanded: React.Dispatch<React.SetStateAction<Set<TreeNode["id"]>>>;
	nodes: UITreeNode[];
}

function VirtualTreeItems({
	virtualizer,
	setExpanded,
	nodes,
}: VirtualTreeItemProps) {
	return virtualizer.getVirtualItems().map((virtualItem) => {
		const node = nodes[virtualItem.index];
		return (
			<Tree.Item
				className={styles.item}
				key={node.id}
				aria-level={node.level + 1}
				aria-posinset={node.index + 1}
				aria-setsize={node.setSize}
				expanded={node.expanded}
				style={{
					height: `${virtualItem.size}px`,
					transform: `translateY(${virtualItem.start}px`,
				}}
				onExpandedChange={() =>
					setExpanded((existing) => {
						const updated = new Set(existing);
						if (existing?.has(node.id)) {
							updated.delete(node.id);
						} else {
							updated.add(node.id);
						}
						return updated;
					})
				}
				label={`${node.name} ${node.level}  ${node.index}/${node.setSize}`}
			/>
		);
	});
}

interface UITreeNode {
	id: TreeNode["id"];
	name: string;
	level: number;
	index: number;
	expanded: boolean | undefined;
	setSize: number;
	parentIndex: number | undefined;
}

function getRangeWithParents(range: Range, nodes: UITreeNode[]) {
	const indexes = defaultRangeExtractor(range);
	const included = new Set(indexes);
	for (const index of indexes) {
		const parentIndex = nodes[index].parentIndex;
		if (parentIndex !== undefined) {
			included.add(parentIndex);
		}
	}
	return Array.from(included).sort((a, b) => a - b);
}

function flattenTree(
	getChildren: typeof getChildrenNodes,
	expandedIds: Set<TreeNode["id"]>,
) {
	const rows: UITreeNode[] = [];

	function visit(
		parent: TreeNode,
		visitData: {
			level: number;
			index: number;
			setSize: number;
			parentIndex: number | undefined;
		},
	) {
		const children = getChildren(parent);
		const expanded =
			children.length > 0 ? expandedIds.has(parent.id) : undefined;
		const rowIndex = rows.length;
		rows.push({
			id: parent.id,
			name: parent.name,
			expanded,
			...visitData,
		});

		if (expanded) {
			children.forEach((child, index) => {
				visit(child, {
					level: visitData.level + 1,
					index,
					setSize: children.length,
					parentIndex: rowIndex,
				});
			});
		}
	}

	const rootNodes = getChildren(null);
	rootNodes.forEach((root, index) => {
		visit(root, {
			level: 0,
			index,
			setSize: rootNodes.length,
			parentIndex: undefined,
		});
	});
	return rows;
}
