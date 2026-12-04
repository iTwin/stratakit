import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { visuallyHidden } from "@mui/utils";

import type * as React from "react";

interface PageProps {
	title: string;
	children: React.ReactNode;
}

/** An example screen. It sets the `<title>` and the `<h1>`. */
export function Page({ title, children }: PageProps) {
	return (
		<>
			<title>{`${title} – Acme Plus`}</title>
			<Typography variant="headline-lg" render={<h1 />} tabIndex={-1}>
				{title}
			</Typography>
			{children}
		</>
	);
}

/** A skeleton that mirrors the shape of a page. */
export function PageSkeleton() {
	return (
		<>
			<Typography variant="headline-lg" render={<div />}>
				<Skeleton width="12ch" />
			</Typography>
			<Typography render={<div />}>
				<Skeleton />
				<Skeleton />
				<Skeleton width="60%" />
			</Typography>
			<p style={visuallyHidden}>Loading…</p>
		</>
	);
}
