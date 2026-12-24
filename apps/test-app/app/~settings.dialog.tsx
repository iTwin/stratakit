/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/
import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import NativeSelect from "@mui/material/NativeSelect";
import Switch from "@mui/material/Switch";
import { svgDismiss } from "@stratakit/icons/dismiss";
import { Icon } from "@stratakit/mui";
import { useSettingsStore } from "./~settings.tsx";

import type { ColorSchemeSetting } from "internal/color-scheme-storage.ts";
import type { AccentColor } from "./~settings.tsx";

import styles from "./~settings.module.css";

// ----------------------------------------------------------------------------

export interface SettingsDialogProps {
	open: boolean;
	onClose: () => void;
}

export default function SettingsDialog(props: SettingsDialogProps) {
	const { open, onClose } = props;
	const id = React.useId();

	const colorScheme = useSettingsStore((state) => state.colorScheme);
	const setColorScheme = useSettingsStore((state) => state.setColorScheme);

	const accentColor = useSettingsStore((state) => state.accentColor);
	const setAccentColor = useSettingsStore((state) => state.setAccentColor);

	const debugMode = useSettingsStore((state) => state.debugMode);
	const setDebugMode = useSettingsStore((state) => state.setDebugMode);

	return (
		<Dialog open={open} onClose={onClose}>
			<DialogTitle
				actions={[
					<IconButton key="dismiss" label="Dismiss" onClick={onClose}>
						<Icon href={svgDismiss} />
					</IconButton>,
				]}
			>
				Settings
			</DialogTitle>
			<form
				action={(data) => {
					const newColorScheme = data.get("color-scheme") as ColorSchemeSetting;
					const newAccentColor = data.get("accent-color") as AccentColor;
					const newDebugMode = data.get("debug-mode") === "on";

					setColorScheme(newColorScheme);
					setAccentColor(newAccentColor);
					setDebugMode(newDebugMode);
					onClose();
				}}
			>
				<DialogContent className={styles.dialogContent}>
					<FormControl className={styles.formControl} size="small">
						<InputLabel className={styles.label} htmlFor={`${id}-color-scheme`}>
							Color scheme
						</InputLabel>
						<NativeSelect
							defaultValue={colorScheme}
							inputProps={{
								name: "color-scheme",
								id: `${id}-color-scheme`,
							}}
						>
							<option value="auto">Auto</option>
							<option value="light">Light</option>
							<option value="dark">Dark</option>
						</NativeSelect>
					</FormControl>
					<FormControl className={styles.formControl} size="small">
						<InputLabel className={styles.label} htmlFor={`${id}-accent-color`}>
							Accent color
						</InputLabel>
						<NativeSelect
							defaultValue={accentColor}
							inputProps={{
								name: "accent-color",
								id: `${id}-accent-color`,
							}}
						>
							<option value="aurora">Aurora</option>
							<option value="cobalt">Cobalt</option>
						</NativeSelect>
					</FormControl>
					<FormControl className={styles.formControl} size="small">
						<InputLabel className={styles.label} htmlFor={`${id}-debug-mode`}>
							Debug mode
						</InputLabel>
						<Switch
							defaultChecked={debugMode}
							name="debug-mode"
							id={`${id}-debug-mode`}
							size="small"
						/>
					</FormControl>
				</DialogContent>
				<DialogActions>
					<Button size="small" onClick={() => onClose()}>
						Discard
					</Button>
					<Button color="primary" size="small" type="submit">
						Apply
					</Button>
				</DialogActions>
			</form>
		</Dialog>
	);
}
