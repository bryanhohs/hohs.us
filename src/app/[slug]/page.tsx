import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getUpdates } from "@/content/updates";
import { UpdateDetails } from "./update-details";
import Footer from "../components/footer";
import Header from "../components/header";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const update = (await getUpdates()).find((item) => item.slug === slug);

	return {
		title: update?.title,
	};
}

export async function generateStaticParams() {
	const updates = await getUpdates();
	return updates.map(({ slug }) => ({ slug }));
}

export default function UpdatePage({ params }: PageProps<"/[slug]">) {
	return (
		<div className="flex min-h-full flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex w-full max-w-3xl flex-1 flex-col px-6 py-16 sm:px-16 sm:py-32">
				<Header />
				<section className="mt-12">
					<Suspense fallback={<UpdateFallback />}>
						<UpdateDetails params={params} />
					</Suspense>
				</section>
				<Footer />
			</main>
		</div>
	);
}

function UpdateFallback() {
	return (
		<article aria-busy="true">
			<p className="sr-only">Loading update</p>
			<div className="h-9 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
			<div className="mt-4 h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
			<div className="mt-8 space-y-3">
				<div className="h-4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
				<div className="h-4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
				<div className="h-4 w-4/5 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
			</div>
		</article>
	);
}
