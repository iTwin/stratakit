/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Stack from "@mui/material/Stack";
import ListAvatar from "examples/mui/List.avatar.tsx";
import ListDefault from "examples/mui/List.default.tsx";
import ListIndented from "examples/mui/List.indented.tsx";
import ListNested from "examples/mui/List.nested.tsx";
import ListSecondaryActionOnly from "examples/mui/List.secondary-action-only.tsx";
import ListSubheader from "examples/mui/List.subheader.tsx";
import { createKnob, DefaultPropsProvider } from "~/~utils.tsx";

import type { KnobProps } from "~/~utils.tsx";

export default function ListExamples({ disabled }: KnobProps<typeof knobs>) {
	return (
		<DefaultPropsProvider value={{ MuiListItemButton: { disabled } }}>
			<Stack spacing={2} sx={{ alignSelf: "stretch" }}>
        <ListDefault />
        <ListAvatar />
        <ListSubheader />
        <ListSecondaryActionOnly />
        <ListIndented />
        <ListNested />
			</Stack>
		</DefaultPropsProvider>
	);
}

export const knobs = {
	disabled: createKnob({ type: "boolean" }),
};
