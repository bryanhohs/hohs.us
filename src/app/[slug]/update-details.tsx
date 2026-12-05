import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getUpdates } from "@/content/updates";

export async function UpdateDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const update = (await getUpdates()).find((item) => item.slug === slug);

  if (!update) {
    notFound();
  }

  return (
    <article>
      <h1 className="prose underline font-[600] text-zinc-600 dark:text-zinc-400">
        {update.title}
      </h1>
      {update.date && (
        <time dateTime={update.date}>
          <span className="prose mt-1 block font-medium text-sm text-zinc-500 dark:text-zinc-300">
            {formatDate(update.date)}
          </span>
        </time>
      )}
      <div className="not-prose markdown mt-6">
        <Markdown remarkPlugins={[remarkGfm]}>{update.content}</Markdown>
      </div>
    </article>
  );
}