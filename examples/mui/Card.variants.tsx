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

const descriptions = {
	outlined:
		"An outlined card relies on a border instead of a shadow for separation.",
	elevation: "An elevated card is raised from the page with a shadow.",
} as const;

export default () => {
	return (
		<Stack spacing={2} direction="row" sx={{ flexWrap: "wrap" }}>
			{(["outlined", "elevation"] as const).map((variant) => (
				<Card key={variant} className={styles.card} variant={variant}>
					<CardHeader
						title={
							<CardActionArea render={<a href="#" />} nativeButton={false}>
								{variant.charAt(0).toUpperCase() + variant.slice(1)}
							</CardActionArea>
						}
					/>
					<CardContent>
						<Typography gutterBottom>{descriptions[variant]}</Typography>
					</CardContent>
				</Card>
			))}
		</Stack>
	);
};
