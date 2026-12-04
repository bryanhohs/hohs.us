import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Update = {
  title: string;
  date: string;
  content: string;
};

function formatDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  return match ? `${match[2]}/${match[3]}/${match[1]}` : date;
}

async function getUpdates(): Promise<Update[]> {
  "use cache";
  cacheLife("hours");

  const updatesDirectory = path.join(process.cwd(), "src/content/updates");

  let filenames: string[];
  try {
    filenames = await fs.readdir(updatesDirectory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }

  const updates = await Promise.all(
    filenames
      .filter((filename) => filename.endsWith(".md"))
      .map(async (filename) => {
        const file = await fs.readFile(
          path.join(updatesDirectory, filename),
          "utf8",
        );
        const { data, content } = matter(file);

        return {
          title: typeof data.title === "string" ? data.title : filename,
          date: typeof data.date === "string" ? data.date : "",
          content,
        };
      }),
  );

  return updates.sort((a, b) => b.date.localeCompare(a.date));
}

export default async function Home() {
  const updates = await getUpdates();

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col px-6 py-16 sm:px-16 sm:py-32">
        <header className="flex flex-col gap-6">
          <h1 className="prose text-4xl font-[900] leading-6 text-zinc-600 dark:text-zinc-400">
            Bryan C. Hohs
          </h1>
        </header>

        {updates.length > 0 && (
          <section className="mt-12" aria-label="Updates">
            <div className="flex flex-col gap-10">
              {updates.map((update) => (
                <article
                  className="border-b border-zinc-200 pb-10 last:border-b-0 dark:border-zinc-800"
                  key={`${update.date}-${update.title}`}
                >
                  <h2 className="prose underline font-[600] text-zinc-600 dark:text-zinc-400">
                    {update.title}
                  </h2>
                  {update.date && (
                    <time dateTime={update.date}>
                      <h3 className="prose mt-1 block font-medium text-sm text-zinc-500 dark:text-zinc-300">
                        {formatDate(update.date)}
                      </h3>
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

        <footer className="mt-auto pt-16">
          <p className="prose text-sm font-medium leading-6 text-zinc-600 dark:text-zinc-400">
            &copy; 2026 Bryan C. Hohs
          </p>
        </footer>
      </main>
    </div>
  );
}
