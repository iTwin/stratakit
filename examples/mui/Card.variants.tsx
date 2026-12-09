/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import styles from "./Card.variants.module.css";

export default () => {
	return (
		<Stack spacing={2} direction="row" sx={{ flexWrap: "wrap" }}>
			<Card variant="outlined" className={styles.card}>
				<CardHeader
					title={
						<CardActionArea render={<a href="#" />} nativeButton={false}>
							Outlined
						</CardActionArea>
					}
				/>
				<CardContent>
					<Typography gutterBottom>
						An outlined card relies on a border instead of a shadow for
						separation.
					</Typography>
				</CardContent>
			</Card>

			<Card variant="elevation" className={styles.card}>
				<CardHeader
					title={
						<CardActionArea render={<a href="#" />} nativeButton={false}>
							Elevation
						</CardActionArea>
					}
				/>
				<CardContent>
					<Typography gutterBottom>
						An elevated card is raised from the page with a shadow.
					</Typography>
				</CardContent>
			</Card>
		</Stack>
	);
};
