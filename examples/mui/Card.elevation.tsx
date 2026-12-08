/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import styles from "./Card.elevation.module.css";

export default () => {
	return (
		<Stack spacing={2} direction="row" className={styles.stack}>
			{[1, 8, 24].map((elevation) => (
				<Card
					key={elevation}
					className={styles.card}
					variant="elevation"
					elevation={elevation}
				>
					<CardHeader title={`Elevation ${elevation}`} />
					<CardContent>
						<Typography gutterBottom>
							This card is raised using the elevation scale.
						</Typography>
					</CardContent>
				</Card>
			))}
		</Stack>
	);
};
