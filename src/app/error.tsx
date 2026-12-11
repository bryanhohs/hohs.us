"use client";

import { useEffect } from "react";

export default function ErrorPage({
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
		<main className="flex min-h-full flex-1 flex-col items-center justify-center px-6 py-16 text-center">
			<h1 className="prose text-4xl font-[900] text-zinc-600 dark:text-zinc-400">
				Something went wrong
			</h1>
			<p className="prose mt-3 max-w-xl text-lg font-medium text-zinc-600 dark:text-zinc-400">
				{message}
			</p>
			<button
				type="button"
				onClick={retry}
				className="mt-6 rounded border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
			>
				Try again
			</button>
		</main>
	);
}
