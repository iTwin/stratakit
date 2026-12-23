/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { CompositeItem, useCompositeContext } from "@ariakit/react/composite";
import { Role } from "@ariakit/react/role";
import { Toolbar, ToolbarItem } from "@ariakit/react/toolbar";
import { IconButton } from "@stratakit/bricks";
import {
	GhostAligner,
	IconButtonPresentation,
} from "@stratakit/bricks/secret-internals";
import { Icon } from "@stratakit/foundations";
import { useEventHandlers } from "@stratakit/internal-utils/hooks";
import { forwardRef } from "@stratakit/internal-utils/react";
import cx from "classnames";
import { ChevronDown, MoreHorizontal, StatusIcon } from "./~utils.icons.js";
import * as ListItem from "./~utils.ListItem.js";
import * as DropdownMenu from "./DropdownMenu.js";

import type { CompositeStore } from "@ariakit/react/composite";
import type { BaseProps } from "@stratakit/internal-utils/props";

// ----------------------------------------------------------------------------

const TreeItemErrorContext =
	React.createContext<TreeItemProps["error"]>(undefined);
const TreeItemInlineActionsContext =
	React.createContext<TreeItemProps["inlineActions"]>(undefined);
const TreeItemActionsContext =
	React.createContext<TreeItemProps["actions"]>(undefined);
const TreeItemDecorationsContext =
	React.createContext<TreeItemProps["unstable_decorations"]>(undefined);
const TreeItemIconContext =
	React.createContext<TreeItemProps["icon"]>(undefined);
const TreeItemDecorationIdContext = React.createContext<string | undefined>(
	undefined,
);
const TreeItemLabelContext =
	React.createContext<TreeItemProps["label"]>(undefined);
const TreeItemLabelIdContext = React.createContext<string | undefined>(
	undefined,
);
const TreeItemDescriptionContext =
	React.createContext<TreeItemProps["description"]>(undefined);
const TreeItemDescriptionIdContext = React.createContext<string | undefined>(
	undefined,
);

// ----------------------------------------------------------------------------

interface TreeItemProps extends Omit<BaseProps, "content" | "children"> {
	/** Specifies the nesting level of the tree item. Nesting levels start at 1. */
	"aria-level": number;
	/** Defines tree item position in the current level of tree items. Integer greater than or equal to 1. */
	"aria-posinset": number;
	/** Defines tree item set size of the current level. */
	"aria-setsize": number;
	/**
	 * Specifies if the tree item is selected.
	 *
	 * If `undefined`, the tree item is not selectable.
	 *
	 * @default undefined
	 */
	selected?: boolean;
	/**
	 * Callback fired when the tree item is selected.
	 *
	 * Should be used with the `selected` prop.
	 */
	onSelectedChange?: (selected: boolean) => void;
	/**
	 * Specifies if the tree item is expanded.
	 *
	 * Used to determine if a tree item is a parent node. If `undefined`, it is a leaf node (i.e. not expandable).
	 *
	 * @default undefined
	 */
	expanded?: boolean;
	/**
	 * Callback fired when the tree item is expanded.
	 *
	 * Should be used with the `expanded` prop.
	 */
	onExpandedChange?: (expanded: boolean) => void;
	/**
	 * Icon to be displayed inside the tree item.
	 *
	 * Can be a URL of an SVG from the `@stratakit/icons` package, or a JSX element.
	 *
	 * For multiple icons/decorations, use the `unstable_decorations` prop.
	 */
	icon?: string | React.JSX.Element;
	/**
	 * Decoration(s) to be displayed inside the tree item.
	 *
	 * This is an alternative to the `icon` prop, and can be used to
	 * display multiple icons or other decorations before the label.
	 *
	 * Note: This should _not_ be used together with the `icon` prop.
	 *
	 * @experimental
	 */
	unstable_decorations?: React.ReactNode;
	/**
	 * The primary label that identifies the tree item and is displayed inside it.
	 */
	label?: React.ReactNode;
	/** Secondary line of text to display additional information about the tree item. */
	description?: React.ReactNode;
	/**
	 * The secondary actions available for the tree item displayed as icon buttons in a toolbar. Must be a list of `Tree.ItemAction` components.
	 *
	 * Example:
	 * ```tsx
	 * inlineActions={
	 *   error
	 *     ? [
	 *         <Tree.ItemAction key={…} icon={…} label={…} />
	 *       ]
	 *     : [
	 *         <Tree.ItemAction key={…} icon={…} label={…} />,
	 *         <Tree.ItemAction key={…} icon={…} label={…} />,
	 *       ]
	 * }
	 * ```
	 *
	 * Inline actions should only be used for frequently used and quickly accessible actions.
	 * At most two inline actions are displayed. A single action should be specified when tree item has an error.
	 *
	 * The inline actions are normally hidden until the treeitem is hovered or focused.
	 * When the `error` prop is set, the actions will be made visible by default. The first
	 * action slot should usually be used to display an error-related action.
	 *
	 * @experimental
	 */
	inlineActions?: React.ReactNode[];
	/**
	 * The secondary actions available for the tree item displayed in a dropdown menu. Must be a list of `Tree.ItemAction` components.
	 *
	 * ```tsx
	 * actions={[
	 *   <Tree.ItemAction key={…} icon={…} label={…} />,
	 *   <Tree.ItemAction key={…} icon={…} label={…} />,
	 * ]}
	 * ```
	 *
	 * @experimental
	 */
	actions?: React.ReactNode[];
	/**
	 * Specifies if the tree item is in an error state.
	 * The id for an associated error message (e.g. `<ErrorRegion.Item>`) can be passed as a string.
	 *
	 * Can be combined with the `actions` prop to display an error-related action (e.g. "Retry").
	 * The first action will be made visible by default.
	 *
	 * @default false
	 */
	error?: boolean | string;
}

/**
 * A treeitem is a node in a tree structure that may be expanded or collapsed to reveal or hide its descendants.
 *
 * `Tree.Item`s can be rendered inside a `Tree.Root`. Additional properties are specified to the `Tree.Item`s to create a hierarchical tree structure.
 *
 * Example:
 * ```tsx
 * <Tree.Root size="small">
 *   <Tree.Item label="Parent" aria-level={1} aria-posinset={1} aria-setsize={1} />
 *   <Tree.Item label="Child 1" aria-level={2} aria-posinset={1} aria-setsize={2} />
 *   <Tree.Item label="Child 2" aria-level={2} aria-posinset={2} aria-setsize={2}  />
 * </Tree.Root>
 * ```
 *
 * The `label` and `icon` props can be used to specify the treeitem's own content.
 *
 * The `aria-level` prop is used to specify the nesting level of the treeitem. Nesting levels start at 1.
 *
 * The `aria-posinset` and `aria-setsize` props are used to define the treeitem's position in the current level of tree items.
 *
 * The `expanded` and `onExpandedChange` props can be used to control the expansion state of a treeitem.
 *
 * The `selected` and `onSelectedChange` props can be used to control the selection state of a treeitem.
 *
 * Secondary actions can be passed into the `actions` prop.
 */
const TreeItem = React.memo(
	forwardRef<"div", TreeItemProps>((props, forwardedRef) => {
		const {
			selected,
			onSelectedChange,
			expanded,
			onExpandedChange,
			icon: _icon,
			unstable_decorations: _unstable_decorations,
			label: _label,
			description: _description,
			inlineActions: _inlineActions,
			actions: _actions,
			error: _error,
			onClick: onClickProp,
			onKeyDown: onKeyDownProp,
			...rest
		} = props;

		const treeItemStore = useTreeItemStore();

		const onExpanderClick = useEventHandlers(() => {
			if (expanded === undefined) return;
			onExpandedChange?.(!expanded);
		});

		const handleClick = (event: React.MouseEvent) => {
			if (selected !== undefined) {
				event.stopPropagation(); // Avoid selecting parent treeitem
				onSelectedChange?.(!selected);
				return;
			}

			// Expand on click if not selectable
			if (expanded === undefined) return;
			event.stopPropagation(); // Avoid expanding parent treeitem
			onExpandedChange?.(!expanded);
		};

		const handleKeyDown = (event: React.KeyboardEvent) => {
			if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
				return;
			}

			if (event.key === "ArrowRight") {
				event.preventDefault(); // Prevent scrolling
				if (expanded === false) {
					onExpandedChange?.(true);
				} else if (expanded === true) {
					try {
						moveToFirstChild(treeItemStore);
					} catch {
						console.error("Failed to move focus", event.currentTarget);
					}
				}
				// Arrow right does nothing for leaf items
			}

			if (event.key === "ArrowLeft") {
				event.preventDefault(); // Prevent scrolling
				if (expanded === true) {
					onExpandedChange?.(false);
				} else {
					// leaf and internal nodes have same behavior
					try {
						moveToParent(treeItemStore);
					} catch {
						console.error("Failed to move focus", event.currentTarget);
					}
				}
			}
		};

		return (
			<TreeItemRootProvider {...props}>
				<TreeItemRoot
					{...rest}
					expanded={expanded}
					selected={selected}
					onClick={useEventHandlers(onClickProp, handleClick)}
					onKeyDown={useEventHandlers(onKeyDownProp, handleKeyDown)}
					ref={forwardedRef}
				>
					{React.useMemo(
						() => (
							<TreeItemNode
								onExpanderClick={onExpanderClick}
								expanded={expanded}
								selected={selected}
							/>
						),
						[onExpanderClick, expanded, selected],
					)}
				</TreeItemRoot>
			</TreeItemRootProvider>
		);
	}),
);
DEV: TreeItem.displayName = "Tree.Item";

// ----------------------------------------------------------------------------

type CompositeItemLookup = NonNullable<
	NonNullable<ReturnType<typeof useCompositeContext>>["item"]
>;
type CompositeStoreItem = NonNullable<ReturnType<CompositeItemLookup>>;
interface TreeItemCompositeStoreItem extends CompositeStoreItem {
	level: number;
}

function useTreeItemStore() {
	const context = useCompositeContext();
	if (!context) {
		let message: string;
		DEV: message = "Missing context, Tree.Item should be inside of Tree.Root";
		throw new Error(message);
	}
	return context as CompositeStore<TreeItemCompositeStoreItem>;
}

function getItems(context: CompositeStore<TreeItemCompositeStoreItem>) {
	if (!context) {
		let message: string;
		DEV: message = "Missing context:  Tree.Item cannot be outside of Tree.Root";
		throw new Error(message);
	}

	const state = context.getState();
	const activeId = state.activeId;
	if (!activeId) {
		let message: string;
		DEV: message =
			"Tree does not have an activeId, but Tree.Item got an key event";
		throw new Error(message);
	}
	const renderedItems = context.getState().renderedItems;
	const activeIndex = renderedItems.findIndex((item) => item.id === activeId);
	if (activeIndex === -1) {
		let message: string;
		DEV: message = `Cannot find id ${activeId} in TreeItems`;
		throw new Error(message);
	}

	return {
		activeItem: renderedItems[activeIndex],
		activeIndex,
		renderedItems,
	};
}

function moveToFirstChild(context: CompositeStore<TreeItemCompositeStoreItem>) {
	const { activeItem, activeIndex, renderedItems } = getItems(context);
	const firstChild = renderedItems.at(activeIndex + 1);
	if (!firstChild || activeItem.level + 1 !== firstChild.level) {
		let message: string;
		DEV: message = `Child for expanded tree item was not found in the DOM.`;
		throw new Error(message);
	}

	context?.move(firstChild.id);
}

function moveToParent(context: CompositeStore<TreeItemCompositeStoreItem>) {
	const { activeIndex, activeItem, renderedItems } = getItems(context);

	if (activeItem.level === 1) {
		return;
	}

	// Walk backwards past any siblings of this item to find the item that should be the parent
	let parentIndex = activeIndex;
	while (
		parentIndex >= 0 &&
		renderedItems[parentIndex].level >= activeItem.level
	) {
		parentIndex--;
	}

	const possibleParent =
		parentIndex >= 0 ? renderedItems[parentIndex] : undefined;
	if (!possibleParent || possibleParent.level !== activeItem.level - 1) {
		let message: string;
		DEV: message = `Parent for tree item was not found in the DOM.`;
		throw new Error(message);
	}
	context?.move(possibleParent.id);
}

// ----------------------------------------------------------------------------

interface TreeItemRootProviderProps extends TreeItemProps {
	children?: React.ReactNode;
}

/**
 * Providers of the tree item.
 * @private
 */
function TreeItemRootProvider(props: TreeItemRootProviderProps) {
	const {
		inlineActions,
		actions,
		label,
		description,
		icon: iconProp,
		unstable_decorations: decorations,
		error,
	} = props;

	const labelId = React.useId();
	const descriptionId = React.useId();
	const decorationId = React.useId();

	const icon = error ? <StatusIcon tone="attention" /> : iconProp;
	const hasDecoration = icon || decorations;
	return (
		<TreeItemErrorContext.Provider value={error}>
			<TreeItemInlineActionsContext.Provider value={inlineActions}>
				<TreeItemActionsContext.Provider value={actions}>
					<TreeItemDisplayActionsMenuContext.Provider
						value={actions ? actions.length > 0 : false}
					>
						<TreeItemDecorationIdContext.Provider
							value={hasDecoration ? decorationId : undefined}
						>
							<TreeItemDecorationsContext.Provider value={decorations}>
								<TreeItemIconContext.Provider value={icon}>
									<TreeItemLabelIdContext.Provider value={labelId}>
										<TreeItemLabelContext.Provider value={label}>
											<TreeItemDescriptionContext.Provider value={description}>
												<TreeItemDescriptionIdContext.Provider
													value={description ? descriptionId : undefined}
												>
													{props.children}
												</TreeItemDescriptionIdContext.Provider>
											</TreeItemDescriptionContext.Provider>
										</TreeItemLabelContext.Provider>
									</TreeItemLabelIdContext.Provider>
								</TreeItemIconContext.Provider>
							</TreeItemDecorationsContext.Provider>
						</TreeItemDecorationIdContext.Provider>
					</TreeItemDisplayActionsMenuContext.Provider>
				</TreeItemActionsContext.Provider>
			</TreeItemInlineActionsContext.Provider>
		</TreeItemErrorContext.Provider>
	);
}
DEV: TreeItemRootProvider.displayName = "TreeItemRootProvider";

// ----------------------------------------------------------------------------

interface TreeItemRootProps
	extends Omit<BaseProps, "aria-level">,
		Pick<TreeItemProps, "aria-level" | "selected" | "expanded"> {
	children?: React.ReactNode;
}

const TreeItemRoot = React.memo(
	forwardRef<"div", TreeItemRootProps>((props, forwardedRef) => {
		const {
			style: styleProp,
			"aria-level": level,
			selected,
			expanded,
			...rest
		} = props;

		const labelId = React.useContext(TreeItemLabelIdContext);
		const decorationId = React.useContext(TreeItemDecorationIdContext);
		const descriptionId = React.useContext(TreeItemDescriptionIdContext);
		const error = React.useContext(TreeItemErrorContext);

		const errorId = typeof error === "string" ? error : undefined;
		const describedBy = React.useMemo(() => {
			const ids = [];
			if (descriptionId) ids.push(descriptionId);
			if (decorationId) ids.push(decorationId);
			if (errorId) ids.push(errorId);
			return ids.length > 0 ? ids.join(" ") : undefined;
		}, [decorationId, descriptionId, errorId]);

		const style = React.useMemo(
			() =>
				({
					...styleProp,
					"--🥝TreeItem-level": level,
				}) as React.CSSProperties,
			[styleProp, level],
		);

		const getItem = React.useCallback(
			(item: {
				id: string;
				element?: HTMLElement | null;
			}): TreeItemCompositeStoreItem => ({
				...item,
				level,
			}),
			[level],
		);

		return (
			<CompositeItem
				render={
					<Role
						{...rest}
						role="treeitem"
						aria-expanded={expanded}
						aria-selected={selected}
						aria-labelledby={labelId}
						aria-describedby={describedBy}
						aria-level={level}
						className={cx("🥝TreeItem", props.className)}
						style={style}
						ref={forwardedRef}
					/>
				}
				getItem={getItem}
			>
				{props.children}
			</CompositeItem>
		);
	}),
);
DEV: TreeItemRoot.displayName = "TreeItemRoot";

// ----------------------------------------------------------------------------

/** Optimizes performance by delaying the rendering of actions until the tree item becomes visible. */
function useRenderActions() {
	const ref = React.useRef<HTMLElement>(null);
	const [renderActions, setRenderActions] = React.useState(false);
	React.useEffect(() => {
		const el = ref.current;
		if (!el || renderActions) return;
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				React.startTransition(() => {
					setRenderActions(true);
				});
			}
		});
		observer.observe(el);
		return () => {
			observer.disconnect();
		};
	}, [renderActions]);
	return [ref, renderActions] as const;
}

// ----------------------------------------------------------------------------

interface TreeItemNodeProps
	extends Pick<TreeItemProps, "expanded" | "selected">,
		Pick<TreeItemDecorationsProps, "onExpanderClick"> {}

/**
 * Displays the styled tree item node.
 * @private
 */
const TreeItemNode = React.memo((props: TreeItemNodeProps) => {
	const { expanded, selected, onExpanderClick } = props;
	const error = React.useContext(TreeItemErrorContext);

	const [ref, renderActions] = useRenderActions();
	return (
		<ListItem.Root
			data-_sk-expanded={expanded}
			data-_sk-selected={selected}
			data-_sk-error={error ? true : undefined}
			className="🥝TreeItemNode"
			role={undefined}
			ref={ref}
		>
			<TreeItemDecorations onExpanderClick={onExpanderClick} />

			<TreeItemContent />
			<TreeItemDescription />

			{renderActions && <TreeItemActions />}
		</ListItem.Root>
	);
});
DEV: TreeItemNode.displayName = "TreeItemNode";

// ----------------------------------------------------------------------------

interface TreeItemDecorationsProps {
	onExpanderClick: TreeItemExpanderProps["onClick"];
}

/**
 * Container for tree item expander and icon or other decorations.
 * @private
 */
const TreeItemDecorations = React.memo((props: TreeItemDecorationsProps) => {
	return (
		<ListItem.Decoration>
			<TreeItemExpander onClick={props.onExpanderClick} />
			<TreeItemDecoration />
		</ListItem.Decoration>
	);
});
DEV: TreeItemDecorations.displayName = "TreeItemDecorations";

// ----------------------------------------------------------------------------

/**
 * Displays an icon or multiple decorations of a `<Tree.Item>`.
 * @private
 */
function TreeItemDecoration() {
	const decorationId = React.useContext(TreeItemDecorationIdContext);
	const decorations = React.useContext(TreeItemDecorationsContext);
	const icon = React.useContext(TreeItemIconContext);
	return icon || decorations ? (
		<Role
			className="🥝TreeItemDecoration"
			id={decorationId}
			render={
				React.isValidElement(icon) ? (
					icon
				) : typeof icon === "string" ? (
					<Icon href={icon} />
				) : undefined
			}
		>
			{!icon ? decorations : null}
		</Role>
	) : null;
}
DEV: TreeItemDecoration.displayName = "TreeItemDecoration";

// ----------------------------------------------------------------------------

/**
 * Displays the label of a `<Tree.Item>`.
 * @private
 */
const TreeItemContent = React.memo(() => {
	const labelId = React.useContext(TreeItemLabelIdContext);
	const label = React.useContext(TreeItemLabelContext);
	return (
		<ListItem.Content id={labelId} className="🥝TreeItemContent">
			{label}
		</ListItem.Content>
	);
});
DEV: TreeItemContent.displayName = "TreeItemContent";

// ----------------------------------------------------------------------------

/**
 * Displays the description of a `<Tree.Item>`.
 * @private
 */
const TreeItemDescription = React.memo(() => {
	const description = React.useContext(TreeItemDescriptionContext);
	const descriptionId = React.useContext(TreeItemDescriptionIdContext);
	return description ? (
		<ListItem.Content id={descriptionId} className="🥝TreeItemDescription">
			{description}
		</ListItem.Content>
	) : undefined;
});
DEV: TreeItemDescription.displayName = "TreeItemDescription";

// ----------------------------------------------------------------------------

/**
 * Container for secondary actions for a `<Tree.Item>`. Typically displayed on the right end.
 *
 * Semantically, this is a "toolbar". It enables arrow-key navigation and manage focus for its children.
 *
 * Excess actions will get collapsed in an overflow menu.
 */
const TreeItemActions = React.memo(
	forwardRef<"div", Omit<BaseProps, "children">>((props, forwardedRef) => {
		return (
			<ListItem.Decoration
				{...props}
				onClick={useEventHandlers(props.onClick, (e) => e.stopPropagation())}
				onKeyDown={useEventHandlers(props.onKeyDown, (e) => {
					if (e.key === "Escape") return; // let Esc propagate so that tooltips can be dismissed
					e.stopPropagation(); // prevent firing keyboard handlers on parent tree when interacting with actions
				})}
				className={cx("🥝TreeItemActionsContainer", props.className)}
				ref={forwardedRef}
				render={<Toolbar focusLoop={false} />}
			>
				<TreeItemInlineActionsRenderer />
				<TreeItemActionMenu />
			</ListItem.Decoration>
		);
	}),
);
DEV: TreeItemActions.displayName = "TreeItemActions";

// ----------------------------------------------------------------------------

function TreeItemInlineActionsRenderer() {
	const actions = React.useContext(TreeItemInlineActionsContext) ?? [];
	const actionsToDisplay = actions.slice(0, 2);
	return actionsToDisplay;
}
DEV: TreeItemInlineActionsRenderer.displayName =
	"TreeItemInlineActionsRenderer";

// ----------------------------------------------------------------------------

const arrowKeys = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"];

const TreeItemActionsMenuContext = React.createContext(false);
const TreeItemDisplayActionsMenuContext = React.createContext(false);

interface TreeItemActionMenuProps
	extends Omit<BaseProps<"button">, "children"> {}

const TreeItemActionMenu = React.memo(
	forwardRef<"button", TreeItemActionMenuProps>((props, forwardedRef) => {
		const [open, _setOpen] = React.useState(false);
		const isArrowKeyPressed = React.useRef(false);
		const displayMenu = React.useContext(TreeItemDisplayActionsMenuContext);

		const setOpen = React.useCallback((value: boolean) => {
			// Do not open the menu using arrow keys because it conflicts with the toolbar's arrow key navigation
			if (value && !isArrowKeyPressed.current) {
				_setOpen(true);
			} else {
				_setOpen(false);
			}
		}, []);

		if (!displayMenu) return null;
		return (
			<DropdownMenu.Provider
				open={open}
				setOpen={setOpen}
				placement="right-start"
			>
				<DropdownMenu.Button
					{...props}
					onKeyDown={(e) => {
						if (arrowKeys.includes(e.key)) {
							isArrowKeyPressed.current = true;
						}
						queueMicrotask(() => {
							isArrowKeyPressed.current = false;
						});
					}}
					render={
						<TreeItemInlineAction label="More" icon={<MoreHorizontal />} />
					}
					ref={forwardedRef}
				/>
				<TreeItemMenuActionsContent />
			</DropdownMenu.Provider>
		);
	}),
);
DEV: TreeItemActionMenu.displayName = "TreeItemActionMenu";

// ----------------------------------------------------------------------------

function TreeItemMenuActionsContent() {
	return (
		<TreeItemActionsMenuContext.Provider value={true}>
			<DropdownMenu.Content>
				<TreeItemActionsRenderer />
			</DropdownMenu.Content>
		</TreeItemActionsMenuContext.Provider>
	);
}
DEV: TreeItemMenuActionsContent.displayName = "TreeItemMenuActionsContent";

// ----------------------------------------------------------------------------

function TreeItemActionsRenderer() {
	const actions = React.useContext(TreeItemActionsContext) ?? [];
	return actions;
}
DEV: TreeItemActionsRenderer.displayName = "TreeItemActionsRenderer";

// ----------------------------------------------------------------------------

interface TreeItemActionProps extends Omit<BaseProps<"button">, "children"> {
	/**
	 * Label for the action.
	 *
	 * Will be displayed as a tooltip when the action is an icon-button,
	 * otherwise will be displayed as a label inside the menu-item.
	 */
	label: string;

	/**
	 * Icon for the action.
	 *
	 * Can be a URL of an SVG from the `@stratakit/icons` package, or a JSX element.
	 *
	 * Required when the action is displayed as an icon-button (i.e. not overflowing).
	 */
	icon?: string | React.JSX.Element;

	/**
	 * Controls the visibility of the action (only when the action is displayed as icon-button).
	 *
	 * If `true`, the action is always visible.
	 * If `false`, the action is hidden and becomes inaccessible, but still occupies space.
	 *
	 * By default, the action is shown only when the treeitem receives hover/focus. When the
	 * treeitem has an `error`, the action will become always visible (i.e. it will default
	 * to `true` when `error` is set).
	 */
	visible?: boolean;

	/**
	 * A small dot displayed in the corner of the action.
	 *
	 * The value of this prop gets used as the button's "accessible description".
	 *
	 * Example:
	 * ```tsx
	 * <Tree.ItemAction
	 *   label="Filter"
	 *   dot="Some filters applied"
	 *   icon={…}
	 * />
	 * ```
	 */
	dot?: string;
}

/**
 * A secondary action for `<Tree.Item>`, to be passed into the `actions` prop. The action is typically
 * displayed as an icon-button or a menu-item (e.g. when overflowing).
 *
 * By default, the action appears only when the treeitem has hover/focus or an error. This behavior can
 * be overridden using the `visible` prop.
 */
const TreeItemAction = React.memo(
	forwardRef<"button", TreeItemActionProps>((props, forwardedRef) => {
		const { label, icon, dot, ...rest } = props;

		const actionsMenuContext = React.useContext(TreeItemActionsMenuContext);

		// return a MenuItem if inside a Menu
		if (actionsMenuContext) {
			return (
				<DropdownMenu.Item
					{...rest}
					label={label}
					icon={icon}
					unstable_dot={dot}
					ref={forwardedRef}
				/>
			);
		}

		return <TreeItemInlineAction {...props} ref={forwardedRef} />;
	}),
);
DEV: TreeItemAction.displayName = "Tree.ItemAction";

// ----------------------------------------------------------------------------

const TreeItemInlineAction = React.memo(
	forwardRef<"button", TreeItemActionProps>((props, forwardedRef) => {
		const error = React.useContext(TreeItemErrorContext);

		const generatedId = React.useId();
		const {
			id = generatedId,
			visible = error ? true : undefined, // visible by default during error state
			label,
			icon,
			dot,
			...rest
		} = props;

		DEV: {
			if (!icon)
				throw new Error(
					"`icon` prop is required when the action is displayed as a button",
				);
		}

		return (
			<IconButton
				id={id}
				label={label}
				icon={icon}
				// @ts-expect-error: Using string value as a workaround for React 18
				inert={visible === false ? "true" : undefined}
				{...rest}
				render={
					<ToolbarItem
						render={props.render}
						shouldRegisterItem={visible !== false}
					/>
				}
				dot={dot}
				variant="ghost"
				className={cx("🥝TreeItemAction", props.className)}
				data-_sk-visible={visible}
				ref={forwardedRef}
			/>
		);
	}),
);
DEV: TreeItemInlineAction.displayName = "TreeItemInlineAction";

// ----------------------------------------------------------------------------

interface TreeItemExpanderProps extends Omit<BaseProps<"span">, "children"> {}

const TreeItemExpander = forwardRef<"button", TreeItemExpanderProps>(
	(props, forwardedRef) => {
		const descriptionId = React.useContext(TreeItemDescriptionIdContext);
		return (
			<GhostAligner align={descriptionId ? "block" : undefined}>
				<IconButtonPresentation
					aria-hidden="true"
					{...props}
					onClick={useEventHandlers(props.onClick, (e) => e.stopPropagation())}
					className={cx("🥝TreeItemExpander", props.className)}
					variant="ghost"
					ref={forwardedRef}
				>
					<ChevronDown />
				</IconButtonPresentation>
			</GhostAligner>
		);
	},
);
DEV: TreeItemExpander.displayName = "TreeItemExpander";

// ----------------------------------------------------------------------------

export { TreeItem as Root, TreeItemAction as Action };
