/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Container from "@mui/material/Container";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Text } from "@stratakit/bricks";
import { parseTokens } from "internal/lightningcss.tokens.js";
import { useColorScheme } from "~/~utils.tsx";
import { SkipLinkContext } from "./~navigation.tsx";

import type { MetaFunction } from "react-router";

import rawDarkTokens from "internal/theme-dark.json";
import rawLightTokens from "internal/theme-light.json";
import styles from "./tokens.module.css";

// ----------------------------------------------------------------------------

const lightColorTokens = parseTokens(rawLightTokens.color);
const darkColorTokens = parseTokens(rawDarkTokens.color);

const shadowTokens = [
	"surface-xs",
	"surface-sm",
	"surface-md",
	"surface-lg",
	"surface-xl",
	"brand-logo-base",
];

const typographyVariants = [
	"display-lg",
	"display-md",
	"display-sm",
	"headline-lg",
	"headline-md",
	"headline-sm",
	"body-lg",
	"body-md",
	"body-sm",
	"caption-lg",
	"caption-md",
	"caption-sm",
	// "mono-lg", // not currently supported by `Text`
	// "mono-md", // not currently supported by `Text`
	"mono-sm",
] as const;

const categories = {
	bg: "Background",
	border: "Border",
	text: "Text",
	icon: "Icon",
	misc: "Miscellaneous",
} as const;

export const meta: MetaFunction = () => {
	return [{ title: "Tokens – StrataKit" }];
};

// ----------------------------------------------------------------------------

export default function Page() {
	const colorScheme = useColorScheme();

	const colorTokens =
		colorScheme === "dark" ? darkColorTokens : lightColorTokens;

	return (
		<Container maxWidth="md" render={<main />} className={styles.main}>
			<Text
				variant="headline-md"
				render={<h1 />}
				className={styles.h1}
				tabIndex={-1}
				id={React.use(SkipLinkContext)?.id}
			>
				Tokens
			</Text>

			<Text variant="body-lg" render={<h2 />} className={styles.h2}>
				Colors
			</Text>

			{Object.entries(categories).map(([key, value]) => {
				const relevantTokens = [...colorTokens.keys()].filter((token) => {
					const shouldExclude = token.includes("🫥") || token.includes("%");
					if (shouldExclude) return false;

					const [prefix] = token.split("-");
					const isMiscToken = !Object.keys(categories).includes(prefix);

					return prefix === key || (key === "misc" && isMiscToken);
				});

				return (
					<Accordion key={key} defaultExpanded>
						<AccordionSummary markerPlacement="start">{value}</AccordionSummary>
						<AccordionDetails>
							<Tokens tokens={relevantTokens} kind="color" />
						</AccordionDetails>
					</Accordion>
				);
			})}

			<Text variant="body-lg" render={<h2 />} className={styles.h2}>
				Shadows
			</Text>

			<Accordion defaultExpanded>
				<AccordionSummary markerPlacement="start">All shadows</AccordionSummary>
				<AccordionDetails>
					<Tokens tokens={shadowTokens} kind="shadow" />
				</AccordionDetails>
			</Accordion>

			<Text variant="body-lg" render={<h2 />} className={styles.h2}>
				Typography
			</Text>

			<Accordion defaultExpanded>
				<AccordionSummary markerPlacement="start">
					All typography variants
				</AccordionSummary>
				<AccordionDetails>
					<TypographyVariants variants={typographyVariants} />
				</AccordionDetails>
			</Accordion>
		</Container>
	);
}

function Tokens({
	tokens,
	kind,
}: {
	tokens: string[];
	kind: "color" | "shadow";
}) {
	return (
		<Table>
			<TableHead>
				<TableRow>
					<TableCell>Variable</TableCell>
					<TableCell>Preview</TableCell>
				</TableRow>
			</TableHead>

			<TableBody>
				{tokens.map((token) => {
					const variableName = `--stratakit-${kind}-${token}`;
					return (
						<TableRow key={token}>
							<TableCell>
								<code>{variableName}</code>
							</TableCell>
							<TableCell>
								<Swatch variable={variableName} kind={kind} />
							</TableCell>
						</TableRow>
					);
				})}
			</TableBody>
		</Table>
	);
}

function TypographyVariants({ variants }: { variants: readonly string[] }) {
	return (
		<Table>
			<TableHead>
				<TableRow>
					<TableCell>Variant</TableCell>
					<TableCell>Preview</TableCell>
				</TableRow>
			</TableHead>

			<TableBody>
				{variants.map((variant) => {
					return (
						<TableRow key={variant}>
							<TableCell>
								<code>{variant}</code>
							</TableCell>
							<TableCell>
								<Text variant={variant as (typeof typographyVariants)[number]}>
									The quick brown fox jumped over the lazy dog
								</Text>
							</TableCell>
						</TableRow>
					);
				})}
			</TableBody>
		</Table>
	);
}

function Swatch({
	variable,
	kind = "color",
}: {
	variable: string;
	kind: "color" | "shadow";
}) {
	// --stratakit-shadow-brand-logo uses filter instead of box-shadow
	const isFilter = kind === "shadow" && variable.includes("brand-logo");
	const isBoxShadow = kind === "shadow" && !isFilter;

	const style = {
		...(kind === "color" && { "--_swatch-color": `var(${variable})` }),
		...(isBoxShadow && { "--_swatch-shadow": `var(${variable})` }),
		...(isFilter && {
			"--_swatch-filter": `var(${variable})`,
			"--_swatch-shadow": "none",
		}),
	};

	return <div className={styles.swatch} style={style as React.CSSProperties} />;
}
