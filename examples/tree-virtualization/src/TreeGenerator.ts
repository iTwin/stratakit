export class TreeNode {
	readonly id: string;
	readonly name: string;
	#children: readonly TreeNode[] | null;

	constructor() {
		this.id = crypto.randomUUID();
		this.name = this.id;
		this.#children = null;
	}

	getChildren() {
		if (this.#children === null) {
			this.#children = generateRandomChildren();
		}
		return this.#children;
	}
}

const NO_CHILDREN = Object.freeze([] as TreeNode[]);

function generateRandomChildren() {
	if (Math.random() < 0.5) {
		return NO_CHILDREN;
	}
	const length = Math.random() * 50 + 3;
	return generateRandomNodes(length);
}

export function generateRandomNodes(count: number) {
	return Array.from({ length: count }, () => new TreeNode());
}

const rootNodes = generateRandomNodes(50);

export function getChildrenNodes(parent: TreeNode | null) {
	if (parent === null) {
		return rootNodes;
	}
	return parent.getChildren();
}
