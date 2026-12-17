import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getUpdates } from "@/content/updates";
import Footer from "./components/footer";
import Header from "./components/header";

export default async function Home() {
	const updates = await getUpdates();

	return (
		<div className="flex min-h-full flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex w-full max-w-3xl flex-1 flex-col px-6 py-16 sm:px-16 sm:py-32">
				<Header />

				{updates.length > 0 && (
					<section className="mt-12" aria-label="Updates">
						<div className="flex flex-col gap-10">
							{updates.map((update) => (
								<article
									className="border-b border-zinc-200 pb-10 last:border-b-0 dark:border-zinc-800"
									key={`${update.date}-${update.title}`}
								>
									<h1 className="prose text-2xl font-bold text-zinc-900 dark:text-white">
										<Link
											className="prose underline font-[600] text-zinc-600 dark:text-zinc-400"
											href={`/${update.slug}`}
										>
											{update.title}
										</Link>
									</h1>
									{update.date && (
										<time dateTime={update.date}>
											<h2 className="prose mt-1 block font-medium text-sm text-zinc-500 dark:text-zinc-300">
												{formatDate(update.date)}
											</h2>
										</time>
									)}
									<div className="not-prose markdown mt-4">
										<Markdown remarkPlugins={[remarkGfm]}>
											{update.content}
										</Markdown>
									</div>
								</article>
							))}
						</div>
					</section>
				)}

				<Footer />
			</main>
		</div>
	);
}
