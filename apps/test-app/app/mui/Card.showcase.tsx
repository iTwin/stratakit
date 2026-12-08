/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import Stack from "@mui/material/Stack";
import CardActions from "examples/mui/Card.actions.tsx";
import CardDefault from "examples/mui/Card.default.tsx";
import CardElevation from "examples/mui/Card.elevation.tsx";
import CardHeader from "examples/mui/Card.menu.tsx";

export default function CardExamples() {
	return (
		<Stack spacing={4} sx={{ alignItems: "start" }}>
			<CardDefault />
			<CardActions />
			<CardHeader />
			<CardElevation />
		</Stack>
	);
}
