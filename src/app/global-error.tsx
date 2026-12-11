"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
	error,
	retry,
}: {
	error: unknown;
	retry: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	const message =
		error instanceof Error ? error.message : "An unexpected error occurred.";

	return (
		<html lang="en">
			<body>
				<div className="flex flex-col items-center w-full h-full z-10 my-75">
					<div className="flex text-center">
						<p className="prose text-4xl font-[900] text-zinc-600 dark:text-zinc-400">
							Something went wrong
						</p>
					</div>
					<div className="flex text-center mt-3">
						<p className="prose text-lg font-medium text-zinc-600 dark:text-zinc-400">
							{message}
						</p>
					</div>
					<div className="flex text-center mt-6">
						<button
							type="button"
							onClick={retry}
							className="rounded border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
						>
							Try again
						</button>
					</div>
				</div>
			</body>
		</html>
	);
}
