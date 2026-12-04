import { Link as RouterLink } from "react-router";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { Page } from "../Page.tsx";

export default function Models() {
	return (
		<Page title="Models">
			<Typography>
				Open <Link render={<RouterLink to="/models/1" />}>Model 1</Link> or{" "}
				<Link render={<RouterLink to="/models/2" />}>Model 2</Link>.
			</Typography>
		</Page>
	);
}
