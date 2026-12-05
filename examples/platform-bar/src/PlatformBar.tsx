import * as React from "react";
import { Link, useMatch } from "react-router";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import visuallyHidden from "@mui/utils/visuallyHidden";
import { svgAIChatLarge } from "@stratakit/icons/ai-chat";
import { svgHelpLarge } from "@stratakit/icons/help";
import { svgNotificationsLarge } from "@stratakit/icons/notifications";
import { svgSettingsLarge } from "@stratakit/icons/settings";
import { svgWindowPopout } from "@stratakit/icons/window-popout";
import { Icon } from "@stratakit/mui";
import * as NavigationRail from "@stratakit/structures/unstable_NavigationRail";
import { BentleyLogo } from "./BentleyLogo.tsx";

import styles from "./PlatformBar.module.css";

// ----------------------------------------------------------------------------

interface PlatformBarProps extends React.ComponentProps<"nav"> {
	/** Nested lists of destinations. A presentational divider will separate each list. */
	destinations: Destination[][];
}

export function PlatformBar({ destinations, ...rest }: PlatformBarProps) {
	const [expanded, setExpanded] = useExpanded();

	return (
		<NavigationRail.Root
			aria-label="Platform"
			expanded={expanded}
			setExpanded={setExpanded}
			{...rest}
		>
			<NavigationRail.Header>
				<IconButton
					label="Bentley home"
					render={<Link to="/" />}
					nativeButton={false}
					className={styles.logoLink}
					edge="start"
				>
					<Icon size="large" render={<BentleyLogo />} className={styles.logo} />
				</IconButton>
				<NavigationRail.ToggleButton label="Show labels" />
			</NavigationRail.Header>

			<NavigationRail.Content>
				{destinations.map((group, index) => (
					<React.Fragment key={group.map(({ to }) => to).join()}>
						{index > 0 && <Divider role="presentation" margin />}
						<NavigationRail.List>
							{group.map((destination) => (
								<NavigationRail.ListItem key={destination.to}>
									<DestinationLink {...destination} />
								</NavigationRail.ListItem>
							))}
						</NavigationRail.List>
					</React.Fragment>
				))}
			</NavigationRail.Content>

			<NavigationRail.Footer>
				<NavigationRail.List>
					<NavigationRail.ListItem>
						<NavigationRail.Button
							icon={svgAIChatLarge}
							label="Bentley Copilot"
						/>
					</NavigationRail.ListItem>
					<NavigationRail.ListItem>
						<HelpButton />
					</NavigationRail.ListItem>
					<NavigationRail.ListItem>
						<NotificationsButton expanded={expanded} />
					</NavigationRail.ListItem>
					<NavigationRail.ListItem>
						<NavigationRail.Button icon={svgSettingsLarge} label="Settings" />
					</NavigationRail.ListItem>
				</NavigationRail.List>
				<Divider role="presentation" margin />
				<AccountButton />
			</NavigationRail.Footer>
		</NavigationRail.Root>
	);
}

// ----------------------------------------------------------------------------

export interface Destination {
	to: string;
	label: string;
	icon: string;
}

/** Navigates with React Router. */
function DestinationLink({ to, label, icon }: Destination) {
	// active on its own path and also on sub-paths
	const active = useMatch({ path: to, end: to === "/" }) !== null;

	return (
		<NavigationRail.Link
			label={label}
			icon={icon}
			active={active}
			render={<Link to={to} />}
		/>
	);
}

// ----------------------------------------------------------------------------

function NotificationsButton({ expanded }: { expanded: boolean }) {
	const unreadCount = 3;

	return (
		<NavigationRail.Button
			icon={
				// The dot badge is shown when the rail is collapsed
				<Badge variant="dot" color="error" invisible={expanded}>
					<Icon href={svgNotificationsLarge} size="large" />
				</Badge>
			}
			label="Notifications"
			suffix={
				<>
					{expanded && (
						// The inline count badge is shown when the rail is expanded
						<Badge
							badgeContent={unreadCount}
							variant="inline"
							color="error"
							size="small"
							aria-hidden="true"
						/>
					)}
					{/* Displays "(3)" in the collapsed tooltip, and adds "(3 unread)" to the accessible name */}
					<span style={expanded ? visuallyHidden : undefined}>
						({unreadCount}
						<span style={visuallyHidden}> unread</span>)
					</span>
				</>
			}
		/>
	);
}

// ----------------------------------------------------------------------------

function HelpButton() {
	const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
	const close = () => setAnchorEl(null);

	return (
		<>
			<NavigationRail.Button
				icon={svgHelpLarge}
				label="Help"
				aria-haspopup="menu"
				aria-expanded={Boolean(anchorEl)}
				onClick={(event) => setAnchorEl(event.currentTarget)}
			/>
			<Menu
				anchorEl={anchorEl}
				open={Boolean(anchorEl)}
				onClose={close}
				anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
				transformOrigin={{ vertical: "bottom", horizontal: "left" }}
				slotProps={{ list: { render: <div /> } }} // TODO: remove
			>
				<MenuItem
					render={<a href="https://example.com/help" target="_blank" />}
					onClick={close}
				>
					Help portal
					<Icon
						href={svgWindowPopout}
						alt="(opens in a new tab)"
						className={styles.externalIcon}
					/>
				</MenuItem>
				<MenuItem onClick={close} render={<button />} nativeButton>
					Report issue
				</MenuItem>
			</Menu>
		</>
	);
}

// ----------------------------------------------------------------------------

const userName = "Sarah Chen";

function AccountButton() {
	const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
	const close = () => setAnchorEl(null);

	return (
		<>
			<NavigationRail.Button
				icon={
					<span>
						<Avatar className={styles.avatar}>{userName[0]}</Avatar>
					</span>
				}
				label={userName}
				aria-haspopup="menu"
				aria-expanded={Boolean(anchorEl)}
				onClick={(event) => setAnchorEl(event.currentTarget)}
			/>
			<Menu
				anchorEl={anchorEl}
				open={Boolean(anchorEl)}
				onClose={close}
				anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
				transformOrigin={{ vertical: "bottom", horizontal: "left" }}
			>
				<MenuItem onClick={close}>View profile</MenuItem>
				<MenuItem onClick={close}>Sign out</MenuItem>
			</Menu>
		</>
	);
}

// ----------------------------------------------------------------------------

const narrowBreakpoint = "900px";

/**
 * The expanded state of the platform bar.
 * When the window becomes narrow, the platform bar collapses. (The user can still expand it.)
 */
function useExpanded() {
	const [storedExpanded, setStoredExpanded] = useStoredExpanded();
	const [narrowExpanded, setNarrowExpanded] = React.useState(false);
	const isNarrow = useMediaQuery(`(width < ${narrowBreakpoint})`);

	// Tracking previous state: https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
	const [wasNarrow, setWasNarrow] = React.useState(isNarrow);
	if (isNarrow !== wasNarrow) {
		setWasNarrow(isNarrow);
		setNarrowExpanded(false); // force collapse when the window becomes narrow
	}

	return isNarrow
		? ([narrowExpanded, setNarrowExpanded] as const)
		: ([storedExpanded, setStoredExpanded] as const);
}

function useMediaQuery(query: string) {
	return React.useSyncExternalStore(
		React.useCallback(
			(notify) => {
				const mediaQueryList = matchMedia(query);
				mediaQueryList.addEventListener("change", notify);
				return () => mediaQueryList.removeEventListener("change", notify);
			},
			[query],
		),
		() => matchMedia(query).matches,
		() => false,
	);
}

// ----------------------------------------------------------------------------

const expandedStorageKey = "platform-bar:expanded";

/** Sync the expanded state with localStorage. */
function useStoredExpanded() {
	const [listeners] = React.useState(() => new Set<() => void>());

	const expanded = React.useSyncExternalStore(
		React.useCallback(
			(notify) => {
				listeners.add(notify);
				window.addEventListener("storage", notify);
				return () => {
					listeners.delete(notify);
					window.removeEventListener("storage", notify);
				};
			},
			[listeners],
		),
		() => {
			try {
				if (!localStorage) return false;
				return localStorage.getItem(expandedStorageKey) === "true";
			} catch {
				return false;
			}
		},
		() => false,
	);

	const setExpanded = React.useCallback(
		(expanded: boolean) => {
			try {
				localStorage.setItem(expandedStorageKey, String(expanded));
			} catch {}
			for (const listener of listeners) listener();
		},
		[listeners],
	);

	return [expanded, setExpanded] as const;
}
