/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import type * as React from "react";

type KeyableValue = string | boolean | number | { id: string };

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
	value: T | undefined;
	onValueChange: (value: T | undefined) => void;
	valueLabelComponent?: React.ComponentType<{ value: T }>;
}

type BaseProperty<T> = {
	label: React.ReactNode;
	valueLabelComponent?: React.ComponentType<{ value: T }>;
};

type MultipleValue<T> = {
	multiple: true;
	multipleValueLabelComponent?: React.ComponentType<{ values: T[] }>;
};

export function isMultipleValue<T>(value: unknown): value is MultipleValue<T> {
	const typed = value as MultipleValue<T>;
	return typed?.multiple === true;
}

type SingleOrMultiple<T> = { multiple?: false } | MultipleValue<T>;

export interface CustomProperty<T> extends BaseProperty<T> {
	type: "custom";
	pickerComponent: React.ComponentType<PropertyValuePickerProps<T>>;
}

export interface TextProperty extends BaseProperty<string> {
	type: "text";
}

type KeyAccessor<T> = T extends KeyableValue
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

export type PropertyDefinition<T> =
	| CustomProperty<T>
	| LongListProperty<T>
	| ShortListProperty<T>
	| TextProperty;

export type FilterValueFromProperty<D> = D extends TextProperty
	? string
	: D extends ShortListProperty<infer T>
		? D extends { multiple: true }
			? T[]
			: T
		: D extends LongListProperty<infer T>
			? D extends { multiple: true }
				? T[]
				: T
			: D extends CustomProperty<infer T>
				? T
				: unknown;

export type PropertyName<D> = keyof D;

export type Properties<D> = {
	[K in keyof D]: D[K] extends PropertyDefinition<infer _T> ? D[K] : never;
};

export type Filter<V, Name extends keyof V = keyof V> = {
	[K in Name]: {
		id: string;
		property: K;
		value: V[K];
	};
}[Name];

export type FilterTypesForProperties<P> = {
	[Name in keyof P]: FilterValueFromProperty<P[Name]>;
};

export type FilterArrayForProperties<P> = Filter<FilterTypesForProperties<P>>[];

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
