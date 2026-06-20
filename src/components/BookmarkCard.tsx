import { removeBookmark } from "@/app/actions/bookmarks";
import type { Bookmark } from "@/lib/db";

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BookmarkCard({ bookmark }: { bookmark: Bookmark }) {
  const deleteWithId = removeBookmark.bind(null, bookmark.id);

  return (
    <li className="fade-in bg-(--color-card) border border-(--color-rule) rounded-sm overflow-hidden">
      <div className="card-edge" aria-hidden="true" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif text-xl leading-snug hover:text-(--color-sage) transition-colors"
            >
              {bookmark.title}
            </a>
            <p className="font-mono text-xs text-(--color-sage) mt-1 truncate">
              {hostnameOf(bookmark.url)}
            </p>
          </div>

          <form action={deleteWithId}>
            <button
              type="submit"
              aria-label={`Delete ${bookmark.title}`}
              className="font-mono text-xs text-(--color-terracotta)/70 hover:text-(--color-terracotta) shrink-0 px-2 py-1"
            >
              remove
            </button>
          </form>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-(--color-rule)">
          <div className="flex flex-wrap gap-1.5">
            {bookmark.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-2 py-0.5 rounded-sm border border-(--color-rule) text-(--color-ink)/80"
              >
                #{tag}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-(--color-ink)/50 shrink-0">
            {formatDate(bookmark.createdAt)}
          </span>
        </div>
      </div>
    </li>
  );
}
