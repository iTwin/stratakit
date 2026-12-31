/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import type * as React from "react";

type KeyableValue = string | boolean | number | Date | { id: string };

export type BasicValue = string | boolean | number | Date | undefined;
type CompiledValue = string | number;

type GuessCompiledValue<T> = [T] extends [number | boolean | Date]
	? number
	: string;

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

	if (value instanceof Date) {
		return value.toISOString();
	}

	throw new Error(`Cannot derive a key from this value "${value}"`);
}

export interface PropertyValuePickerProps<T> {
	label: React.ReactNode;
	value: T | undefined;
	onValueChange: (value: T | undefined) => void;
	valueLabelComponent?: React.ComponentType<{ value: T }>;
}

type KeyFunction<T> = { keyFunction?: (value: T) => string };
type KeyAccessor<T> = [T] extends [KeyableValue]
	? KeyFunction<T>
	: Required<KeyFunction<T>>;

type ConverterFunction<T, CT> = {
	convertFunction?: (value: T) => CT;
};
type ConverterAccessor<T, CT> = [T] extends [BasicValue]
	? ConverterFunction<T, CT>
	:
			| Required<ConverterFunction<T, CT>>
			| (Required<KeyFunction<T>> & ConverterFunction<T, CT>);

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
	CompiledType extends CompiledValue = GuessCompiledValue<T>,
	DefaultOperator extends Operator = "equals",
> = ConverterAccessor<T, CompiledType> &
	WithOperator<T, Operator, DefaultOperator> &
	KeyFunction<T> & {
		label: React.ReactNode;
		valueLabelComponent?: React.ComponentType<{ value: T }>;
		multipleValueLabelComponent?: React.ComponentType<{
			values: T[];
		}>;
	};

type RangeMinimumMaximum<T> = { minimum?: T; maximum?: T };

export type CustomProperty<
	T,
	CompareType extends CompiledValue = GuessCompiledValue<T>,
> = BaseProperty<T, CompareType> &
	RangeMinimumMaximum<T> & {
		type: "custom";
	} & Required<Pick<WithOperator<T, Operator, "equals">, "pickerComponent">>;

export type TextProperty = BaseProperty<string, string> & {
	type: "text";
};

export type DateProperty = BaseProperty<Date> &
	RangeMinimumMaximum<Date> & {
		type: "date";
	};

export type NumberProperty = BaseProperty<number> &
	RangeMinimumMaximum<number> & {
		type: "number";
	};

export type ShortListProperty<T> = BaseProperty<T, string> &
	KeyAccessor<T> & {
		type: "list";
		values: T[];
	};

export type LongListProperty<T> = BaseProperty<T, string> &
	KeyAccessor<T> & {
		type: "list";
		values: (search: string) => T[] | Promise<T[]>;
		toString?: (value: T) => string;
	};
export type ListProperty<T> = LongListProperty<T> | ShortListProperty<T>;

export type BooleanProperty = BaseProperty<boolean> & {
	type: "boolean";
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
	| BooleanProperty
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

export type PropertyType<P> = P extends Property<infer T> ? T : never;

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

export function isProperty(value: unknown): value is Property<unknown> {
	return (
		typeof value === "object" &&
		value !== null &&
		"type" in value &&
		typeof value.type === "string"
	);
}

function isPropertyOfType<T>(
	value: unknown,
	type: T,
): value is { property: T } {
	return (
		typeof value === "object" &&
		value !== null &&
		"type" in value &&
		value.type === type
	);
}

export function isShortListProperty<T>(
	value: Property<T>,
): value is ShortListProperty<T> & { values: T[] } {
	const typed = value as ShortListProperty<T>;
	return isPropertyOfType(value, "list") && Array.isArray(typed.values);
}

export function isLongListProperty<T>(
	value: Property<T>,
): value is LongListProperty<T> & {
	values: (search: string) => T[] | Promise<T[]>;
} {
	return (
		isPropertyOfType(value, "list") &&
		"values" in value &&
		typeof value.values === "function"
	);
}

export function isNumberProperty(
	value: Property<unknown>,
): value is NumberProperty {
	return isPropertyOfType(value, "number");
}

export function isDateProperty(
	value: Property<unknown>,
): value is NumberProperty {
	return isPropertyOfType(value, "date");
}

export function isBooleanProperty(value: unknown): value is BooleanProperty {
	return isPropertyOfType(value, "boolean");
}

function isFilter(
	value: unknown,
): value is { property: string; operator: string; value: unknown } {
	return (
		typeof value === "object" &&
		value !== null &&
		"property" in value &&
		typeof value.property === "string" &&
		"operator" in value &&
		typeof value.operator === "string"
	);
}

export function isMultipleListFilter<T>(
	filter: unknown,
): filter is { operator: "any-of"; value: T[] } {
	return (
		isFilter(filter) &&
		filter.operator === "any-of" &&
		Array.isArray(filter.value)
	);
}

export function isRangeFilter<T>(
	filter: unknown,
): filter is { operator: "range"; value: RangeValue<T> } {
	return (
		isFilter(filter) &&
		filter.operator === "range" &&
		Array.isArray(filter.value) &&
		filter.value.length === 2
	);
}
