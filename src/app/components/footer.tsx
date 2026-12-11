import Link from "next/link";

export default function Footer() {
	return (
		<footer className="mt-auto pt-16">
			<p>
				<Link
					href="/"
					className="prose no-underline text-sm font-medium leading-6 text-zinc-600 dark:text-zinc-400"
				>
					&copy; 2026 Bryan C. Hohs
				</Link>
			</p>
		</footer>
	);
}
