/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import styles from "./Card.variants.module.css";

export default () => {
	return (
		<Stack spacing={2} direction="row" sx={{ flexWrap: "wrap" }}>
			{(["outlined", "elevation"] as const).map((variant) => (
				<Card key={variant} className={styles.card} variant={variant}>
					<CardMedia
						className={styles.media}
						render={
							<img
								height="140"
								alt=""
								src="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9"
							/>
						}
					/>

					<CardHeader
						title={
							<CardActionArea render={<a href="#" />} nativeButton={false}>
								{variant.charAt(0).toUpperCase() + variant.slice(1)}
							</CardActionArea>
						}
					/>
					<CardContent>
						<Typography gutterBottom>
							Stadium is a place for outdoor sports, concerts, or other events
							and activities.
						</Typography>
					</CardContent>
				</Card>
			))}
		</Stack>
	);
};
