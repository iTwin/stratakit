/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import type * as React from "react";

type KeyableValue = string | boolean | number | { id: string };

export type ComparableValue = string | boolean | number | Date | undefined;

export type RangeValue<T> = [T | undefined, T | undefined];

interface OperatorType<T> {
	equals: T;
	"any-of": T[];
	range: RangeValue<T>;
}

export type Operator = keyof OperatorType<unknown> & string;

export function defaultKeyFunction(value: unknown) {
	if (typeof value === "string") {
		return value;
	}
	if (typeof value === "number" || typeof value === "boolean") {
		return String(value);
	}

	if (
		typeof value === "object" &&
		value &&
		"id" in value &&
		typeof value.id === "string"
	) {
		return value.id;
	}
	throw new Error(`Cannot derive a key from this value "${value}"`);
}

export interface PropertyValuePickerProps<T> {
	label: React.ReactNode;
	value: T | undefined;
	onValueChange: (value: T | undefined) => void;
	valueLabelComponent?: React.ComponentType<{ value: T }>;
}

type RequiredKeyFunction<T> = { keyFunction: (value: T) => string };
type KeyAccessor<T> = [T] extends [KeyableValue]
	? Partial<RequiredKeyFunction<T>>
	: RequiredKeyFunction<T>;

type RequiredConverterFunction<T> = {
	convertFunction: (value: T) => string | number;
};
type ConverterAccessor<T, CT> = [T] extends [ComparableValue & CT]
	? Partial<RequiredConverterFunction<T>>
	:
			| RequiredConverterFunction<T>
			| (RequiredKeyFunction<T> & Partial<RequiredConverterFunction<T>>);

type WithOperator<T, O extends Operator, Default extends O> = {
	[K in O]: K extends Default
		? {
				operator?: K;
				filterLabelComponent?: React.ComponentType<{
					filter: { value: OperatorType<T>[K]; operator: K };
				}>;
				pickerComponent?: React.ComponentType<
					PropertyValuePickerProps<OperatorType<T>[K]>
				>;
			}
		: {
				operator: K;
				filterLabelComponent?: React.ComponentType<{
					filter: { value: OperatorType<T>[K]; operator: K };
				}>;
				pickerComponent?: React.ComponentType<
					PropertyValuePickerProps<OperatorType<T>[K]>
				>;
			};
}[O];

type BaseProperty<
	T,
	CompareType = T,
	DefaultOperator extends Operator = "equals",
> = ConverterAccessor<T, CompareType> &
	WithOperator<T, Operator, DefaultOperator> & {
		label: React.ReactNode;
		valueLabelComponent?: React.ComponentType<{ value: T }>;
	};

type MultipleValue<T> = {
	operator: "any-of";
	multipleValueLabelComponent?: React.ComponentType<{ values: T[] }>;
};

export function isMultipleValue<T>(value: unknown): value is MultipleValue<T> {
	const typed = value as MultipleValue<T>;
	return typed?.operator === "any-of";
}

type SingleOrMultiple<T> = { operator?: "equals" } | MultipleValue<T>;

type RangeMinimumMaximum<T> = { minimum?: T; maximum?: T };

export type CustomProperty<T> = BaseProperty<T> & {
	type: "custom";
} & Required<Pick<WithOperator<T, Operator, "equals">, "pickerComponent">>;

export type TextProperty = BaseProperty<string> & {
	type: "text";
};

export type OrderedProperty<T> = BaseProperty<T, T, "range"> &
	RangeMinimumMaximum<T> & {
		operator?: "range";
	};

export type DateProperty = OrderedProperty<Date> & {
	type: "date";
};

export type NumberProperty = OrderedProperty<number> & {
	type: "number";
};

export type LongListProperty<T> = BaseProperty<T> &
	KeyAccessor<T> &
	SingleOrMultiple<T> & {
		type: "long-list";
		/** Returns a limited set of suggestions for the search text. */
		values: (search: string) => Promise<T[]>;
		/** Returns the text shown in the input; defaults to String(value). */
		toString?: (value: T) => string;
	};

export type ShortListProperty<T> = BaseProperty<T> &
	KeyAccessor<T> &
	SingleOrMultiple<T> & {
		type: "short-list";
		values: T[];
	};

export function operatorForProperty<T>(property: Property<T>) {
	return (
		property.operator ??
		(property.type === "date" || property.type === "number"
			? "range"
			: "equals")
	);
}

export type Property<T> =
	| CustomProperty<T>
	| LongListProperty<T>
	| ShortListProperty<T>
	| DateProperty
	| NumberProperty
	| TextProperty;

type DefaultOperator<O> = O extends undefined ? "equals" : Extract<O, Operator>;

type PropertyOperator<P> = P extends DateProperty | NumberProperty
	? "range"
	: P extends unknown
		? "operator" extends keyof P
			? DefaultOperator<P["operator" & keyof P]>
			: "equals"
		: never;

type PropertyType<P> = P extends TextProperty
	? string
	: P extends DateProperty
		? Date
		: P extends NumberProperty
			? number
			: P extends Property<infer T>
				? T
				: never;

export type PropertyName<D> = keyof D & string;

export type PropertyFilterValue<P> = P extends unknown
	? OperatorType<PropertyType<P>>[PropertyOperator<P>]
	: never;

type PropertyFilterType<Property> = Property extends unknown
	? {
			[O in PropertyOperator<Property>]: OperatorType<
				PropertyType<Property>
			>[O];
		}
	: never;

export type Properties<D> = {
	[K in keyof D]: K extends string
		? D[K] extends Property<infer _T>
			? D[K]
			: never
		: never;
};

export type BaseOperatorTypeMap<O extends string> = Record<O, unknown>;
export type BaseFilterPropertyOperatorTypeMap<
	P extends string = string,
	O extends string = string,
> = Record<P, BaseOperatorTypeMap<O>>;

export type PropertiesFilterTypeMap<P> = {
	[Name in keyof P]: PropertyFilterType<P[Name]>;
};

export type FilterOperatorValueOnly<
	OperatorTypeMap extends Record<string, unknown>,
> = OperatorTypeMap extends unknown
	? {
			[O in keyof OperatorTypeMap]: {
				operator: O;
				value: OperatorTypeMap[O];
			};
		}[keyof OperatorTypeMap]
	: never;

export type FiltersForOperators<
	PropertyName extends string,
	OperandTypeMap extends Record<string, unknown>,
> = OperandTypeMap extends unknown
	? {
			[O in keyof OperandTypeMap & string]: {
				id: string;
				property: PropertyName;
				operator: O;
				value: OperandTypeMap[O];
			};
		}[keyof OperandTypeMap & string]
	: never;

export type Filter<
	FT extends Record<string, Record<string, unknown>>,
	Name extends keyof FT & string = keyof FT & string,
> = {
	[K in Name]: FiltersForOperators<K, FT[K]>;
}[Name];

export type FilterArrayForProperties<P> = Filter<PropertiesFilterTypeMap<P>>[];

export function isCustomProperty<T>(
	value: unknown,
): value is CustomProperty<T> {
	const typed = value as CustomProperty<T>;
	return (
		typeof value === "object" &&
		typed.type === "custom" &&
		typeof typed.pickerComponent === "function"
	);
}

export type FilterValueAndOperator<
	T,
	Ops extends keyof OperatorType<T> = keyof OperatorType<T>,
> = {
	[O in Ops]: { operator: O; value: OperatorType<T>[O] };
}[Ops];

export function isFilterValueArray<T>(filter: {
	operator: Operator;
	value: T | T[];
}): filter is { operator: Operator; value: T[] } {
	return filter.operator === "any-of" || filter.operator === "range";
}

export function isShortListProperty<T>(
	value: Property<T>,
): value is ShortListProperty<T> {
	const typed = value as ShortListProperty<T>;
	return (
		typeof value === "object" &&
		typed.type === "short-list" &&
		Array.isArray(typed.values)
	);
}

export function isLongListProperty<T>(
	value: Property<T>,
): value is LongListProperty<T> {
	const typed = value as LongListProperty<T>;
	return (
		typeof value === "object" &&
		typed.type === "long-list" &&
		typeof typed.values === "function"
	);
}

export function isOrderedProperty<T>(
	value: unknown,
): value is OrderedProperty<T> {
	const typed = value as Property<T>;
	return typed.type === "number" || typed.type === "date";
}

export function isRangeFilter<T>(filter: {
	operator: string;
	value: unknown;
}): filter is { operator: "range"; value: RangeValue<T> } {
	return (
		filter.operator === "range" &&
		Array.isArray(filter.value) &&
		filter.value.length === 2
	);
}
