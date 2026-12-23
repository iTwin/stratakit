import * as React from "react";

export function useMediaQuery(query: string) {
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
