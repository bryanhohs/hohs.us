import Link from "next/link";

export default function Header() {
	return (
		<header className="flex flex-col gap-6">
			<h1>
				<Link
					href="/"
					className="prose no-underline text-4xl font-[900] leading-6 text-zinc-600 dark:text-zinc-400"
				>
					Bryan C. Hohs
				</Link>
			</h1>
		</header>
	);
}
