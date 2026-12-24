/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import type * as React from "react";

type KeyableValue = string | boolean | number | { id: string };

export type ValueRange<T> = [T | undefined, T | undefined];

interface OperatorType<T> {
	equals: T;
	"any-of": T[];
	range: ValueRange<T>;
}

type Operator = keyof OperatorType<unknown>;

export function defaultKeyFunction(value: KeyableValue) {
	if (typeof value === "string") {
		return value;
	}
	if (typeof value === "number" || typeof value === "boolean") {
		return String(value);
	}
	if (typeof value.id !== "string") {
		throw new Error();
	}
	return value.id;
}

export interface PropertyValuePickerProps<T> {
	label: string;
	value: T | undefined;
	onValueChange: (value: T | undefined) => void;
	valueLabelComponent?: React.ComponentType<{ value: T }>;
}

type BaseProperty<T> = {
	label: React.ReactNode;
	valueLabelComponent?: React.ComponentType<{ value: T }>;
	operator?: keyof OperatorType<T>;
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

export interface CustomProperty<T> extends BaseProperty<T> {
	type: "custom";
	pickerComponent: React.ComponentType<PropertyValuePickerProps<T>>;
}

export interface TextProperty extends BaseProperty<string> {
	type: "text";
}

export interface OrderedProperty<T>
	extends BaseProperty<T>,
		RangeMinimumMaximum<T> {
	operator?: "range";
}

export interface DateProperty extends OrderedProperty<Date> {
	type: "date";
}

export interface NumberProperty extends OrderedProperty<number> {
	type: "number";
}

type KeyAccessor<T> = [T] extends [KeyableValue]
	? {
			getKeyFunction?: (value: T) => string;
		}
	: { getKeyFunction: (value: T) => string };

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

type PropertyOperator<P> = P extends unknown
	? "operator" extends keyof P
		? DefaultOperator<P["operator" & keyof P]>
		: "equals"
	: never;

type PropertyType<P> = P extends Property<infer T> ? T : never;

export type PropertyName<D> = keyof D & string;

export type PropertyFilterValue<P> =
	P extends Property<infer T> ? OperatorType<T>[PropertyOperator<P>] : never;

type PropertyFilterType<Property> = Property extends unknown
	? {
			[O in PropertyOperator<Property>]: OperatorType<
				PropertyType<Property>
			>[O];
		}
	: never;

export type Properties<D> = {
	[K in keyof D]: D[K] extends Property<infer _T> ? D[K] : never;
};

type PropertiesFilterType<P> = {
	[Name in keyof P]: PropertyFilterType<P[Name]>;
};

type FilterForOperators<
	Name extends PropertyKey,
	Operators,
> = Operators extends unknown
	? {
			[O in keyof Operators & string]: {
				id: string;
				property: Name;
				operator: O;
				value: Operators[O];
			};
		}[keyof Operators & string]
	: never;

export type Filter<FT, Name extends keyof FT = keyof FT> = {
	[K in Name]: FilterForOperators<K, FT[K]>;
}[Name];

export type FilterArrayForProperties<P> = Filter<PropertiesFilterType<P>>[];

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

export function isShortListProperty<T>(
	value: unknown,
): value is ShortListProperty<T> {
	const typed = value as ShortListProperty<T>;
	return (
		typeof value === "object" &&
		typed.type === "short-list" &&
		Array.isArray(typed.values)
	);
}

export function isLongListProperty<T>(
	value: unknown,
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
