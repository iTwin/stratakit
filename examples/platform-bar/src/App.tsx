import * as React from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { svgChartLarge } from "@stratakit/icons/chart";
import { svgDrawLarge } from "@stratakit/icons/draw";
import { svgHomeLarge } from "@stratakit/icons/home";
import { svgModelCubeLarge } from "@stratakit/icons/model-cube";
import { PageSkeleton } from "./Page.tsx";
import { PlatformBar } from "./PlatformBar.tsx";

import type { Location } from "react-router";
import type { Destination } from "./PlatformBar.tsx";

import styles from "./App.module.css";

// ----------------------------------------------------------------------------

interface DestinationRoute extends Destination {
	/** Lazy-loaded page. */
	Component: React.ComponentType;
}

/** Routes for the primary platform bar destinations. */
const destinations: DestinationRoute[][] = [
	[
		{
			to: "/",
			label: "Home",
			icon: svgHomeLarge,
			Component: React.lazy(() => import("./pages/Home.tsx")),
		},
		{
			to: "/models",
			label: "Models",
			icon: svgModelCubeLarge,
			Component: React.lazy(() => import("./pages/Models.tsx")),
		},
	],
	[
		{
			to: "/design",
			label: "Design",
			icon: svgDrawLarge,
			Component: React.lazy(() => import("./pages/Design.tsx")),
		},
		{
			to: "/analysis",
			label: "Analysis",
			icon: svgChartLarge,
			Component: React.lazy(() => import("./pages/Analysis.tsx")),
		},
	],
];

const ModelPage = React.lazy(() => import("./pages/Model.tsx"));
const NotFoundPage = React.lazy(() => import("./pages/_404.tsx"));

// ----------------------------------------------------------------------------

export default function App() {
	return (
		// Turn off transitions, so that we can prioritize urgent updates like the platform bar.
		<BrowserRouter useTransitions={false}>
			<Layout />
		</BrowserRouter>
	);
}

// ----------------------------------------------------------------------------

function Layout() {
	const mainId = React.useId();

	// We manually deprioritize updates for the main content.
	const location = useLocation();
	const deferredLocation = React.useDeferredValue(location);

	// Move focus to the new page's `<h1>` after navigation.
	useAfterNavigate(deferredLocation, function moveFocus() {
		const h1 = document.querySelector<HTMLElement>("h1");
		if (!h1?.hasAttribute("tabindex")) h1?.setAttribute("tabindex", "-1");
		h1?.focus();
	});

	return (
		<div className={styles.layout}>
			<Button href={`#${mainId}`} className={styles.skipLink}>
				Skip to main content
			</Button>

			<PlatformBar destinations={destinations} className={styles.platformBar} />

			<div className={styles.content}>
				<header className={styles.header}>
					<Typography variant="body-lg" render={<span />}>
						Acme Plus
					</Typography>
				</header>

				<main id={mainId} className={styles.main}>
					<React.Suspense fallback={<PageSkeleton />}>
						<AppRoutes location={deferredLocation} />
					</React.Suspense>
				</main>
			</div>
		</div>
	);
}

// ----------------------------------------------------------------------------

/**
 * Runs the callback after each navigation to a new page, but not on the initial load/reload.
 *
 * Must be used in a component that stays mounted across navigations.
 */
function useAfterNavigate(location: Location, callback: () => void) {
	const [initialLocation] = React.useState(location);

	const afterNavigate = React.useEffectEvent(() => {
		if (location !== initialLocation) callback();
	});

	// biome-ignore lint/correctness/useExhaustiveDependencies: re-runs for each new page
	React.useEffect(() => {
		afterNavigate();
	}, [location.pathname]);
}

// ----------------------------------------------------------------------------

/**
 * Memoized, so the urgent location update doesn't re-render the routes unnecessarily.
 * See https://react.dev/reference/react/useDeferredValue#deferring-re-rendering-for-a-part-of-the-ui
 */
const AppRoutes = React.memo(({ location }: { location: Location }) => {
	return (
		<Routes location={location}>
			{destinations.flat().map(({ to, Component }) => (
				<Route key={to} path={to} element={<Component />} />
			))}
			<Route path="/models/:modelId" element={<ModelPage />} />
			<Route path="*" element={<NotFoundPage />} />
		</Routes>
	);
});
