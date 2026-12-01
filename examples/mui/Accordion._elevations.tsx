/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default () => {
	return (
		<Stack spacing={2} direction="column" sx={{ alignSelf: "stretch" }}>
			{/* One elevation per shadow/surface token range: xs, sm, md, lg, xl */}
			{[0, 1, 4, 8, 16, 24].map((elevation) => (
				<div key={elevation}>
					<Accordion elevation={elevation}>
						<AccordionSummary>
							<Typography render={<code />}>
								{`elevation={${elevation}}`}
							</Typography>
						</AccordionSummary>
						<AccordionDetails>
							This accordion uses elevation {elevation}.
						</AccordionDetails>
					</Accordion>
				</div>
			))}
		</Stack>
	);
};
