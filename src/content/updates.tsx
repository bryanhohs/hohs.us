import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";

export type Update = {
  slug: string;
  title: string;
  date: string;
  content: string;
};

export function formatDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  return match ? `${match[2]}/${match[3]}/${match[1]}` : date;
}

export async function getUpdates(): Promise<Update[]> {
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
          slug: filename.slice(0, -".md".length),
          title: typeof data.title === "string" ? data.title : filename,
          date: typeof data.date === "string" ? data.date : "",
          content,
        };
      }),
  );

  return updates.sort((a, b) => b.date.localeCompare(a.date));
}