/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import {
	type BaseFilterPropertyOperatorTypeMap,
	type ComparableValue,
	defaultKeyFunction,
	type Filter,
	type FilterArrayForProperties,
	isLongListProperty,
	isShortListProperty,
	type Properties,
	type PropertiesFilterTypeMap,
	type Property,
	type PropertyName,
} from "./core.ts";

type MissingItemKeys<F, Item> = Exclude<keyof F & string, keyof Item & string>;

type MatcherAccessors<F, Item> = Partial<
	Record<keyof F & string, (item: Item) => unknown>
> &
	Record<MissingItemKeys<F, Item>, (item: Item) => unknown>;

type KeysOfUnion<T> = T extends unknown ? keyof T : never;

type OperatorNames<F extends BaseFilterPropertyOperatorTypeMap> = KeysOfUnion<
	F[keyof F]
> &
	string;

type CustomOperatorNames<F extends BaseFilterPropertyOperatorTypeMap> = Exclude<
	OperatorNames<F>,
	keyof typeof defaultOperators
>;

type OperatorOptions<
	F extends BaseFilterPropertyOperatorTypeMap,
	Item extends object,
> = [CustomOperatorNames<F>] extends [never]
	? { operators?: Partial<OperatorCompilers<F, Item>> }
	: {
			operators: Partial<OperatorCompilers<F, Item>> &
				Pick<OperatorCompilers<F, Item>, CustomOperatorNames<F>>;
		};

type Compiler<Item extends object, T = unknown> = (
	args: CompileFilterArgs<Item, T>,
) => (item: Item) => boolean;
type OperatorCompilers<
	F extends BaseFilterPropertyOperatorTypeMap,
	Item extends object,
> = Record<OperatorNames<F>, Compiler<Item>>;

type AccessorOption<
	F extends BaseFilterPropertyOperatorTypeMap,
	Item extends object,
> = [MissingItemKeys<F, Item>] extends [never]
	? {
			accessors?: MatcherAccessors<F, Item>;
		}
	: { accessors: MatcherAccessors<F, Item> };

type Converters<F extends BaseFilterPropertyOperatorTypeMap> = {
	[P in keyof F]?: (value: unknown) => string | number | undefined;
};

type BuildMatcherOptions<
	F extends BaseFilterPropertyOperatorTypeMap,
	Item extends object,
> = {
	converters?: Converters<F>;
} & AccessorOption<F, Item> &
	OperatorOptions<F, Item>;

type CompileFilterArgs<Item, T> = {
	accessor: (item: Item) => T;
	converter: (value: T) => string | number | undefined;
	filter: { property: string; operator: string; value: unknown };
};

function isComparableValue(value: unknown): value is ComparableValue {
	return (
		typeof value === "string" ||
		typeof value === "number" ||
		typeof value === "boolean" ||
		typeof value === "undefined" ||
		value instanceof Date
	);
}

function defaultConverter(value: unknown) {
	if (value instanceof Date) {
		const time = value.getTime();
		if (Number.isNaN(time)) {
			throw new Error("Cannot match an invalid date");
		}
		return time;
	}
	if (typeof value === "boolean") {
		return value ? 1 : 0;
	}
	if (
		typeof value === "string" ||
		typeof value === "number" ||
		typeof value === "undefined"
	) {
		return value;
	}

	throw new Error(`Not able to get primitive from ${value}`);
}

function compileEquals<Item, T>({
	filter,
	accessor,
	converter,
}: CompileFilterArgs<Item, T>) {
	const expected = converter ? converter(filter.value as T) : filter.value;
	return (item: Item) => {
		const value = accessor(item);
		const actual = converter ? converter(value) : value;
		return actual === expected;
	};
}

function compileAnyOf<Item, T>({
	filter,
	accessor,
	converter,
}: CompileFilterArgs<Item, T>) {
	if (!Array.isArray(filter.value)) {
		throw new Error(`any-of expects a filter value to be an array`);
	}
	const filterArray = filter.value as T[];
	const primitiveArray = filterArray.map(converter);
	const valid = new Set(primitiveArray);

	return (item: Item) => {
		const value = converter(accessor(item));
		return valid.has(value);
	};
}

function compileRange<Item, T>({
	filter,
	accessor,
	converter,
}: CompileFilterArgs<Item, T>) {
	const range = filter.value;
	if (!Array.isArray(range) || range.length !== 2) {
		throw new Error("Expected range filter value to be [start, end]");
	}

	const [start, end] = range;
	const endPrimitive = end !== undefined ? converter(end) : undefined;
	const startPrimitive = start !== undefined ? converter(start) : undefined;

	return (item: Item) => {
		const actual = converter(accessor(item));
		return (
			actual !== undefined &&
			(startPrimitive === undefined || actual >= startPrimitive) &&
			(endPrimitive === undefined || actual <= endPrimitive)
		);
	};
}

function buildDefaultAccessor<Item>(name: string & keyof Item) {
	return (item: Item) => {
		const value = item[name];
		if (isComparableValue(value)) {
			return value;
		}
		throw new Error(
			`Expected property "${name}" to be number|string|boolean|Date`,
		);
	};
}

function isDefaultOperator(
	operator: string,
): operator is keyof typeof defaultOperators {
	return Object.hasOwn(defaultOperators, operator);
}

function compilerForOperator<
	F extends BaseFilterPropertyOperatorTypeMap,
	Item extends object,
>(
	operatorCompilers:
		| Partial<Record<OperatorNames<F>, Compiler<Item>>>
		| undefined,
	operator: OperatorNames<F>,
) {
	const providedCompiler = operatorCompilers?.[operator];
	if (providedCompiler) {
		return providedCompiler;
	}

	if (isDefaultOperator(operator)) {
		return defaultOperators[operator];
	}

	throw new Error(`Missing compiler for operator "${operator}"`);
}

export const defaultOperators = Object.freeze({
	equals: compileEquals,
	range: compileRange,
	"any-of": compileAnyOf,
});

export function buildMatcher<
	F extends BaseFilterPropertyOperatorTypeMap,
	Item extends object,
>(
	filters: Filter<F>[],
	{ operators, accessors, converters }: BuildMatcherOptions<F, Item>,
) {
	const matchers = filters.map((filter) => {
		const property = filter.property as keyof F & string;
		const accessor =
			accessors?.[property] ??
			buildDefaultAccessor<Item>(property as unknown as keyof Item & string);
		const converter = converters?.[property] ?? defaultConverter;
		const compiler = compilerForOperator(
			operators,
			filter.operator as OperatorNames<F>,
		);
		const matcher = compiler({ filter, accessor, converter });
		return matcher;
	});

	return (item: Item) => matchers.every((matcher) => matcher(item));
}

function converterForProperty<P extends Properties<P>>(property: Property<P>) {
	if (property.convertFunction) {
		return property.convertFunction;
	}

	if (isShortListProperty(property) || isLongListProperty(property)) {
		return property.keyFunction ?? defaultKeyFunction;
	}

	return defaultConverter;
}

function accessorForProperty<Item, P extends Properties<P>>(
	name: PropertyName<P>,
) {
	return (item: Item) => {
		const value = item[name as unknown as keyof Item];
		return value;
	};
}

export function buildMatcherForProperties<
	P extends Properties<P> & Record<keyof P, object>,
	Item extends object,
>(filters: FilterArrayForProperties<P>, properties: P) {
	const accessors = {} as MatcherAccessors<PropertiesFilterTypeMap<P>, Item>;
	const converters = {} as Converters<PropertiesFilterTypeMap<P>>;

	for (const [name, propertyDefinition] of Object.entries(properties) as [
		PropertyName<P>,
		Property<P>,
	][]) {
		accessors[name] = accessorForProperty(name, propertyDefinition);
		converters[name] = converterForProperty(propertyDefinition) as Converters<
			PropertiesFilterTypeMap<P>
		>[typeof name];
	}

	return buildMatcher<PropertiesFilterTypeMap<P>, Item>(filters, {
		accessors,
		converters,
	});
}
