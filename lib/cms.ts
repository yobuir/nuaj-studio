/**
 * CMS loader — reads projects edited in Keystatic.
 * Server-only (it reads files). Page texts are still plain JSON imports
 * from /content, which Keystatic edits in place.
 *
 *   const projects = await getProjects();     // sorted by "order", drafts filtered
 */
import "server-only";
import { cache } from "react";
import { createReader } from "@keystatic/core/reader";
import config from "@/keystatic.config";
import site from "@/content/site.json";

const reader = createReader(process.cwd(), config);
const showPlaceholders = () => site.showPlaceholders;

export type Project = Awaited<ReturnType<typeof reader.collections.projects.readOrThrow>> & { slug: string };

/** All projects, ordered. Placeholders only while "Show placeholders" is on. */
export const getProjects = cache(async (opts: { includePlaceholders?: boolean } = {}) => {
  const all = await reader.collections.projects.all();
  const include = opts.includePlaceholders ?? showPlaceholders();
  return all
    .map(({ slug, entry }) => ({ ...entry, slug }))
    .filter((p) => include || !p.placeholder)
    .sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.title.localeCompare(b.title)) as Project[];
});
