/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import * as React from "react";
import { type MetaFunction, useHref, useLocation } from "react-router";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { svgScript } from "@stratakit/icons/script";
import { svgWindowPopout } from "@stratakit/icons/window-popout";
import { Icon } from "@stratakit/mui";
import {
	ExamplesShowcase,
	KnobControlEntrypoint,
	KnobsProvider,
	useKnobs,
} from "~/~examples.tsx";
import { SkipLinkContext } from "~/~navigation.tsx";
import { useIsWideScreen } from "~/~utils.tsx";

import type { Knob } from "~/~utils.tsx";

import styles from "./mui.module.css";

// ----------------------------------------------------------------------------

export const handle = { density: "loose" } as const;

export const meta: MetaFunction = () => {
	return [{ title: "MUI components – StrataKit" }];
};

const repoBaseUrl = "https://github.com/iTwin/stratakit";

// ----------------------------------------------------------------------------

const components = {
	Accordion: processExamples(() => import("./Accordion.showcase.tsx")),
	Alert: processExamples(() => import("./Alert.showcase.tsx")),
	AppBar: processExamples(() => import("./AppBar.showcase.tsx")),
	Autocomplete: processExamples(() => import("./Autocomplete.showcase.tsx")),
	Avatar: processExamples(() => import("./Avatar.showcase.tsx")),
	AvatarGroup: processExamples(() => import("./AvatarGroup.showcase.tsx")),
	Backdrop: processExamples(() => import("./Backdrop.showcase.tsx")),
	Badge: processExamples(() => import("./Badge.showcase.tsx")),
	BottomNavigation: processExamples(
		() => import("./BottomNavigation.showcase.tsx"),
	),
	Breadcrumbs: processExamples(() => import("./Breadcrumbs.showcase.tsx")),
	Button: processExamples(() => import("./Button.showcase.tsx")),
	ButtonGroup: processExamples(() => import("./ButtonGroup.showcase.tsx")),
	Card: processExamples(() => import("./Card.showcase.tsx")),
	Checkbox: processExamples(() => import("./Checkbox.showcase.tsx")),
	Chip: processExamples(() => import("./Chip.showcase.tsx")),
	CircularProgress: processExamples(
		() => import("./CircularProgress.showcase.tsx"),
	),
	DataGrid: processExamples(() => import("./DataGrid.showcase.tsx")),
	DatePicker: processExamples(() => import("./DatePicker.showcase.tsx")),
	Dialog: processExamples(() => import("./Dialog.showcase.tsx")),
	Divider: processExamples(() => import("./Divider.showcase.tsx")),
	Drawer: processExamples(() => import("./Drawer.showcase.tsx")),
	Fab: processExamples(() => import("./Fab.showcase.tsx")),
	IconButton: processExamples(() => import("./IconButton.showcase.tsx")),
	LinearProgress: processExamples(
		() => import("./LinearProgress.showcase.tsx"),
	),
	Link: processExamples(() => import("./Link.showcase.tsx")),
	List: processExamples(() => import("./List.showcase.tsx")),
	Menu: processExamples(() => import("./Menu.showcase.tsx")),
	MobileStepper: processExamples(() => import("./MobileStepper.showcase.tsx")),
	NativeSelect: processExamples(() => import("./NativeSelect.showcase.tsx")),
	Pagination: processExamples(() => import("./Pagination.showcase.tsx")),
	Paper: processExamples(() => import("./Paper.showcase.tsx")),
	Popover: processExamples(() => import("./Popover.showcase.tsx")),
	RadioGroup: processExamples(() => import("./RadioGroup.showcase.tsx")),
	Rating: processExamples(() => import("./Rating.showcase.tsx")),
	Select: processExamples(() => import("./Select.showcase.tsx")),
	Skeleton: processExamples(() => import("./Skeleton.showcase.tsx")),
	Slider: processExamples(() => import("./Slider.showcase.tsx")),
	Snackbar: processExamples(() => import("./Snackbar.showcase.tsx")),
	SpeedDial: processExamples(() => import("./SpeedDial.showcase.tsx")),
	Stepper: processExamples(() => import("./Stepper.showcase.tsx")),
	SwipeableDrawer: processExamples(
		() => import("./SwipeableDrawer.showcase.tsx"),
	),
	Switch: processExamples(() => import("./Switch.showcase.tsx")),
	Table: processExamples(() => import("./Table.showcase.tsx")),
	Tabs: processExamples(() => import("./Tabs.showcase.tsx")),
	TextField: processExamples(() => import("./TextField.showcase.tsx")),
	ToggleButton: processExamples(() => import("./ToggleButton.showcase.tsx")),
	Tooltip: processExamples(() => import("./Tooltip.showcase.tsx")),
	Typography: processExamples(() => import("./Typography.showcase.tsx")),
};

// ----------------------------------------------------------------------------

export default function Page() {
	const location = useLocation();
	const isWideScreen = useIsWideScreen();

	const navigationItems = Object.keys(components).map((name) => {
		const id = name.toLowerCase().replace(" ", "-");
		return (
			<ListItem key={id} disablePadding>
				<ListItemButton
					href={`#${id}`}
					nativeButton={false}
					selected={location.hash === `#${id}`}
				>
					<ListItemText primary={name} />
				</ListItemButton>
			</ListItem>
		);
	});

	return (
		<div className={styles.page}>
			{isWideScreen && (
				<aside className={styles.sidebar}>
					<List disablePadding dense>
						{navigationItems}
					</List>
				</aside>
			)}

			<Container maxWidth="md" render={<main />} className={styles.main}>
				<Typography
					variant="headline-lg"
					render={<h1 />}
					className={styles.h1}
					id={React.use(SkipLinkContext)?.id}
					tabIndex={-1}
				>
					MUI components
				</Typography>

				{Object.entries(components).map(
					([name, { default: Component, knobs }]) => (
						<React.Suspense key={name}>
							<KnobsProvider knobs={knobs}>
								<ComponentExamples name={name} component={Component} />
							</KnobsProvider>
						</React.Suspense>
					),
				)}
			</Container>
		</div>
	);
}

// ----------------------------------------------------------------------------

interface ComponentExamplesProps {
	name: string;
	component: React.ComponentType<Record<string, unknown>>;
}

function ComponentExamples(props: ComponentExamplesProps) {
	const { component: Component, name } = props;
	const id = name.toLowerCase().replace(" ", "-");

	const isTarget = useLocation().hash === `#${id}`;
	const sourceCodeUrl = `${repoBaseUrl}/blob/main/apps/test-app/app/mui/${name}.showcase.tsx`;

	// Scroll to heading on page load only.
	React.useEffect(
		function scrollToHash() {
			// Compute directly from window.location to avoid subscribing to useLocation changes.
			const isTarget = window.location.hash === `#${id}`;

			if (isTarget) {
				const element = document.getElementById(id);
				element?.scrollIntoView({ block: "start" });
			}
		},
		[id],
	);

	const { values } = useKnobs();

	const standaloneParams = new URLSearchParams({
		path: `mui/${name}.showcase`,
		props: JSON.stringify(values), // Knob values passed as serialized props into the `/standalone` route.
	});

	return (
		<ExamplesShowcase
			name={name}
			id={id}
			highlight={isTarget}
			tools={
				<>
					<IconButton
						render={<a />}
						href={sourceCodeUrl}
						label="View source"
						size="small"
					>
						<Icon href={svgScript} />
					</IconButton>
					<KnobControlEntrypoint />
					<IconButton
						render={<a />}
						href={useHref(`/standalone?${standaloneParams}`)}
						label="Standalone showcase"
						size="small"
					>
						<Icon href={svgWindowPopout} />
					</IconButton>
				</>
			}
		>
			<Component {...values} />
		</ExamplesShowcase>
	);
}

// ----------------------------------------------------------------------------

type Knobs = Record<string, Knob>;

interface ExamplesModule {
	default: React.FC<Record<string, unknown>>;
	knobs?: Knobs;
}

/** Wrapper over `React.lazy` that also extracts other imports from the file (e.g. `knobs`). */
function processExamples(importFunc: () => Promise<ExamplesModule>) {
	const modulePromise = importFunc();
	const LazyComponent = React.lazy(async () => {
		const { default: Component } = await modulePromise;
		return { default: Component };
	});

	return {
		default: LazyComponent,
		knobs: modulePromise.then((module) => module.knobs ?? {}),
	};
}
