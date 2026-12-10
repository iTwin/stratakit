/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { Icon } from "@stratakit/foundations";
import { svgArrowDown } from "@stratakit/icons/arrow-down";
import { svgCalendar } from "@stratakit/icons/calendar";
import { svgCaretsUpDown } from "@stratakit/icons/carets-up-down";
import { svgCheckmark } from "@stratakit/icons/checkmark";
import { svgChevronDown } from "@stratakit/icons/chevron-down";
import { svgChevronLeft } from "@stratakit/icons/chevron-left";
import { svgChevronLeftDouble } from "@stratakit/icons/chevron-left-double";
import { svgChevronRight } from "@stratakit/icons/chevron-right";
import { svgChevronRightDouble } from "@stratakit/icons/chevron-right-double";
import { svgClock } from "@stratakit/icons/clock";
import { svgColumnManage } from "@stratakit/icons/column-manage";
import { svgDelete } from "@stratakit/icons/delete";
import { svgDismiss } from "@stratakit/icons/dismiss";
import { svgDismissCircle } from "@stratakit/icons/dismiss-circle";
import { svgError } from "@stratakit/icons/error";
import { svgExport } from "@stratakit/icons/export";
import { svgFilter } from "@stratakit/icons/filter";
import { svgInfo } from "@stratakit/icons/info";
import { svgMoreVertical } from "@stratakit/icons/more-vertical";
import { svgSearch } from "@stratakit/icons/search";
import { svgSortingAscending } from "@stratakit/icons/sorting-ascending";
import { svgSortingDescending } from "@stratakit/icons/sorting-descending";
import { svgStatusSuccess } from "@stratakit/icons/status-success";
import { svgVisibilityHide } from "@stratakit/icons/visibility-hide";
import { svgWarning } from "@stratakit/icons/warning";
import { forwardRef } from "@stratakit/internal-utils/react";

import type SvgIcon from "@mui/material/SvgIcon";
import type * as React from "react";

// ----------------------------------------------------------------------------

interface SvgProps
	extends React.SVGProps<SVGSVGElement>,
		Pick<React.ComponentProps<typeof SvgIcon>, "titleAccess"> {}

function createIconComponent(href: string) {
	return forwardRef<"svg", SvgProps>(
		// biome-ignore lint/correctness/noComponentHookFactories: This gets called once in the module, not per render.
		function IconComponent(props, forwardedRef) {
			const {
				titleAccess,
				//@ts-expect-error Not explicitly typed but DatePicker passes ownerState to openPickerIcon slot and it should be filtered out
				ownerState: _ownerState,
				fontSize: _fontSize,
				...rest
			} = props;
			return (
				<Icon alt={titleAccess} {...rest} href={href} ref={forwardedRef} />
			);
		},
	);
}

// ----------------------------------------------------------------------------

const ArrowDownIcon = createIconComponent(svgArrowDown);

const CalendarIcon = createIconComponent(svgCalendar);
const ClockIcon = createIconComponent(svgClock);

const CheckmarkIcon = createIconComponent(svgCheckmark);

const CaretsUpDownIcon = createIconComponent(svgCaretsUpDown);

const ChevronDownIcon = createIconComponent(svgChevronDown);
const ChevronLeftIcon = createIconComponent(svgChevronLeft);
const ChevronLeftDoubleIcon = createIconComponent(svgChevronLeftDouble);
const ChevronRightIcon = createIconComponent(svgChevronRight);
const ChevronRightDoubleIcon = createIconComponent(svgChevronRightDouble);

const DeleteIcon = createIconComponent(svgDelete);
const DismissIcon = createIconComponent(svgDismiss);
const DismissCircleIcon = createIconComponent(svgDismissCircle);

const ErrorIcon = createIconComponent(svgError);
const InfoIcon = createIconComponent(svgInfo);
const SuccessIcon = createIconComponent(svgStatusSuccess);
const WarningIcon = createIconComponent(svgWarning);

const SortingAscendingIcon = createIconComponent(svgSortingAscending);
const SortingDescendingIcon = createIconComponent(svgSortingDescending);

const FilterIcon = createIconComponent(svgFilter);
const MoreVerticalIcon = createIconComponent(svgMoreVertical);
const ColumnManageIcon = createIconComponent(svgColumnManage);
const VisibilityHideIcon = createIconComponent(svgVisibilityHide);
const SearchIcon = createIconComponent(svgSearch);
const ExportIcon = createIconComponent(svgExport);

// ----------------------------------------------------------------------------

export {
	ArrowDownIcon,
	CalendarIcon,
	CaretsUpDownIcon,
	CheckmarkIcon,
	ChevronDownIcon,
	ChevronLeftDoubleIcon,
	ChevronLeftIcon,
	ChevronRightDoubleIcon,
	ChevronRightIcon,
	ClockIcon,
	ColumnManageIcon,
	DeleteIcon,
	DismissCircleIcon,
	DismissIcon,
	ErrorIcon,
	ExportIcon,
	FilterIcon,
	Icon,
	InfoIcon,
	MoreVerticalIcon,
	SearchIcon,
	SortingAscendingIcon,
	SortingDescendingIcon,
	SuccessIcon,
	VisibilityHideIcon,
	WarningIcon,
};
