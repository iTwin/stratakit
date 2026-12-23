import { useParams } from "react-router";
import Typography from "@mui/material/Typography";
import { Page } from "../Page.tsx";

export default function Model() {
	const { modelId } = useParams();

	return (
		<Page title={`Model ${modelId}`}>
			<Typography>
				Models stays active in the platform bar, because this page is under it.
			</Typography>
		</Page>
	);
}
